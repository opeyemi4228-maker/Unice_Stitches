// Brand details used across the storefront.
// Leave a value empty ("") and it is simply not shown on the site.
export const site = {
  name: "Unice Stitches",
  tagline: "Tailored African fashion for women, men and children.",
  description:
    "Unice Stitches designs and tailors aso-oke, lace, ankara and occasion wear for women, men and children. Shop ready-to-wear or order made to measure.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  contact: {
    email: "support@unicestitches.com",
    phone: "", // e.g. "+234 800 000 0000"
    whatsapp: "", // digits only with country code, e.g. "2348000000000"
    address: "", // studio / showroom address
    hours: "Monday to Saturday, 9am to 6pm",
  },

  social: {
    instagram: "", // full URL, e.g. "https://instagram.com/unicestitches"
    facebook: "",
    tiktok: "",
    x: "",
  },

  announcements: [
    "Free delivery on every order",
    "Every piece can be made to your measurements",
  ],

  shippingFee: 0,
};

export const CATEGORIES = [
  { slug: "women", label: "Women" },
  { slug: "men", label: "Men" },
  { slug: "kids", label: "Kids" },
];

export const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
export const KIDS_SIZES = ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y"];

export const ORDER_STATUSES = [
  "Order Placed",
  "Confirmed",
  "In Production",
  "Shipped",
  "Delivered",
  "Cancelled",
];

export const GARMENT_TYPES = [
  "Agbada",
  "Kaftan",
  "Senator",
  "Buba and Sokoto",
  "Iro and Buba",
  "Gown",
  "Two-piece set",
  "Shirt",
  "Skirt",
  "Children's outfit",
  "Other",
];
