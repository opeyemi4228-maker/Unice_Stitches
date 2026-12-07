"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth, useUser } from "@clerk/nextjs";
import axios from "axios";
import toast from "react-hot-toast";
import { cartKey, parseCartKey } from "@/lib/format";

const AppContext = createContext(null);
export const useAppContext = () => useContext(AppContext);

const STORAGE_KEY = "us_bag_v1";
const MAX_QTY = 20;

function readLocalCart() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function mergeCarts(a, b) {
  const merged = { ...a };
  for (const [key, qty] of Object.entries(b)) {
    merged[key] = Math.min((merged[key] || 0) + qty, MAX_QTY);
  }
  return merged;
}

export function AppContextProvider({ children }) {
  const router = useRouter();
  const { user, isLoaded } = useUser();
  const { getToken } = useAuth();

  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [cartItems, setCartItems] = useState({});
  const [cartReady, setCartReady] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const syncTimer = useRef(null);
  const syncedUser = useRef(null);

  const isSeller = user?.publicMetadata?.role === "seller";

  const authHeaders = useCallback(async () => {
    const token = await getToken();
    return token ? { headers: { Authorization: `Bearer ${token}` } } : {};
  }, [getToken]);

  const fetchProducts = useCallback(async () => {
    try {
      const { data } = await axios.get("/api/product/list");
      if (data.success) setProducts(data.products);
    } catch {
      toast.error("We couldn't load the collection. Please refresh.");
    } finally {
      setProductsLoading(false);
    }
  }, []);

  useEffect(() => {
    axios
      .get("/api/product/list")
      .then(({ data }) => data.success && setProducts(data.products))
      .catch(() => toast.error("We couldn't load the collection. Please refresh."))
      .finally(() => setProductsLoading(false));
  }, []);

  // Load the bag: from this device for guests, merged with the account once signed in.
  useEffect(() => {
    if (!isLoaded) return;
    if (user && syncedUser.current === user.id) return;
    syncedUser.current = user ? user.id : null;

    const local = readLocalCart();
    const loadBag = async () => {
      if (!user) return local;
      try {
        const { data } = await axios.get("/api/user/data", await authHeaders());
        const merged = mergeCarts(data.success ? data.user.cartItems || {} : {}, local);
        localStorage.removeItem(STORAGE_KEY);
        if (Object.keys(local).length) {
          await axios.post("/api/cart", { cartItems: merged }, await authHeaders());
        }
        return merged;
      } catch {
        return local;
      }
    };

    loadBag().then((bag) => {
      setCartItems(bag);
      setCartReady(true);
    });
  }, [isLoaded, user, authHeaders]);

  const persistCart = useCallback(
    (next) => {
      if (!user) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        return;
      }
      clearTimeout(syncTimer.current);
      syncTimer.current = setTimeout(async () => {
        try {
          await axios.post("/api/cart", { cartItems: next }, await authHeaders());
        } catch {
          toast.error("Your bag couldn't be saved to your account.");
        }
      }, 400);
    },
    [user, authHeaders]
  );

  const updateCart = useCallback(
    (updater) => {
      setCartItems((prev) => {
        const next = updater({ ...prev });
        persistCart(next);
        return next;
      });
    },
    [persistCart]
  );

  const addToCart = useCallback(
    (productId, size = "", quantity = 1) => {
      const key = cartKey(productId, size);
      updateCart((cart) => {
        cart[key] = Math.min((cart[key] || 0) + quantity, MAX_QTY);
        return cart;
      });
    },
    [updateCart]
  );

  const updateCartQuantity = useCallback(
    (key, quantity) => {
      updateCart((cart) => {
        const n = Math.floor(Number(quantity));
        if (!n || n <= 0) delete cart[key];
        else cart[key] = Math.min(n, MAX_QTY);
        return cart;
      });
    },
    [updateCart]
  );

  const clearCart = useCallback(() => {
    clearTimeout(syncTimer.current);
    setCartItems({});
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  // Bag lines joined with product data; lines for products that no longer exist are skipped.
  const cartLines = useMemo(() => {
    const byId = new Map(products.map((p) => [p._id, p]));
    return Object.entries(cartItems)
      .map(([key, quantity]) => {
        const { productId, size } = parseCartKey(key);
        const product = byId.get(productId);
        return product && quantity > 0 ? { key, product, size, quantity } : null;
      })
      .filter(Boolean);
  }, [cartItems, products]);

  const cartCount = cartLines.reduce((sum, l) => sum + l.quantity, 0);
  const cartAmount =
    Math.round(cartLines.reduce((sum, l) => sum + l.product.offerPrice * l.quantity, 0) * 100) / 100;

  const value = {
    router,
    user,
    isSeller,
    getToken,
    authHeaders,
    products,
    productsLoading,
    fetchProducts,
    cartItems,
    cartReady,
    cartLines,
    cartCount,
    cartAmount,
    addToCart,
    updateCartQuantity,
    clearCart,
    bagOpen,
    setBagOpen,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
