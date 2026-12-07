import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BagDrawer from "@/components/BagDrawer";

export default function StoreLayout({ children }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-ink focus:px-4 focus:py-2 focus:text-ivory">
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="min-h-[60vh]">{children}</main>
      <Footer />
      <BagDrawer />
    </>
  );
}
