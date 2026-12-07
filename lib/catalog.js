// The house collection. It is written to MongoDB the first time the store
// starts with an empty products collection, and is also served if the
// database cannot be reached so the storefront never goes blank.
// Edit prices and stock afterwards from the Studio (/seller/product-list).

const P = (file) => `/images/products/${file}.jpg`;
const ADULT = ["XS", "S", "M", "L", "XL", "XXL"];

export const catalog = [
  {
    _id: "67a1fa4b3f34a77b6dde9166",
    name: "Indigo Iro and Buba",
    description:
      "A navy aso-oke iro and buba finished with hand-applied gold embroidery along the sleeves and wrapper. Styled with a matching gele and ipele, it is made for weddings, thanksgivings and every occasion that calls for presence.",
    details: "Hand-woven aso-oke with embroidered trim. Gele and ipele included. Dry clean only.",
    category: "Women",
    price: 420,
    offerPrice: 420,
    image: [P("woman1")],
    sizes: ADULT,
  },
  {
    _id: "67a1f85e3f34a77b6dde915e",
    name: "Urban Explorer Set",
    description:
      "A two-piece set for little ones: a bold-print shirt over relaxed khaki shorts. Soft enough for all-day play, sharp enough for family photos.",
    details: "Cotton blend. Machine wash cold, inside out.",
    category: "Kids",
    price: 120,
    offerPrice: 120,
    image: [P("child1")],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y"],
  },
  {
    _id: "67a1f8363f34a77b6dde915c",
    name: "Scarlet Radiance Dress",
    description:
      "Red satin cut close to the body, with ruched sides and feather trim at the sleeves. An evening dress that does the talking.",
    details: "Satin with feather trim. Concealed back zip. Dry clean only.",
    category: "Women",
    price: 240,
    offerPrice: 240,
    image: [P("display1")],
    sizes: ADULT,
  },
  {
    _id: "67a1f7c93f34a77b6dde915a",
    name: "Midnight Bloom Mini",
    description:
      "A black mini dress with an off-shoulder neckline and a powder-blue petal overlay. Built for cocktail hours, dinners and late evenings.",
    details: "Crepe body with organza overlay. Dry clean only.",
    category: "Women",
    price: 260,
    offerPrice: 260,
    image: [P("fash1")],
    sizes: ADULT,
  },
  {
    _id: "67a1f70c3f34a77b6dde9156",
    name: "Embroidered Couple's Set",
    description:
      "A coordinated look for two in deep indigo. His: a tailored kaftan with fila. Hers: a lace iro and buba with a matching gele. Quiet colour, deliberate embroidery.",
    details: "Priced per outfit. Order once for each person and choose their size. Dry clean only.",
    category: "Men",
    price: 340,
    offerPrice: 340,
    image: [P("photo1")],
    sizes: ADULT,
  },
  {
    _id: "67a1f5ef3f34a77b6dde9150",
    name: "Modern Omoluabi Agbada",
    description:
      "Royal blue aso-oke trimmed with red, with powder-blue embroidery across the chest and sleeves. Finished with a matching fila. A modern take on the dress of a gentleman.",
    details: "Hand-woven aso-oke. Three pieces: agbada, buba and sokoto, plus fila. Dry clean only.",
    category: "Men",
    price: 450,
    offerPrice: 450,
    image: [P("asoofi1"), P("asoofi2"), P("asoofi3")],
    sizes: ADULT,
  },
  {
    _id: "67a1f5993f34a77b6dde914e",
    name: "Royal Azure Aso-Oke",
    description:
      "Beaded lace paired with a satin wrapper and sash in royal blue, with sheer sleeves and a sculpted gele. Made for the front row of every celebration.",
    details: "Beaded lace and satin. Gele included. Dry clean only.",
    category: "Women",
    price: 333,
    offerPrice: 333,
    image: [P("high1"), P("high2"), P("high3")],
    sizes: ADULT,
  },
  {
    _id: "67a1f5663f34a77b6dde914c",
    name: "Emerald Ember Gown",
    description:
      "A fitted green lace bodice with long embroidered sleeves, flowing into a burnt-orange mermaid train. Tradition and couture in a single line.",
    details: "Embroidered lace bodice with taffeta train. Concealed back zip. Dry clean only.",
    category: "Women",
    price: 333,
    offerPrice: 333,
    image: [P("green1"), P("green2"), P("green3")],
    sizes: ADULT,
  },
  {
    _id: "67a1f52e3f34a77b6dde914a",
    name: "Celestial Bloom Boubou",
    description:
      "Floral lace with metallic accents, cut into a flowing boubou with soft puff sleeves. Comfortable from the ceremony to the last dance.",
    details: "Metallic floral lace. Relaxed fit. Dry clean only.",
    category: "Women",
    price: 333,
    offerPrice: 333,
    image: [P("white1"), P("white2")],
    sizes: ADULT,
  },
  {
    _id: "67a1f4e43f34a77b6dde9144",
    name: "Striped Atiku Utility Co-Ord",
    description:
      "Striped atiku cut into a tailored button-up top and skirt with utility pockets. Traditional cloth with a modern edge.",
    details: "Atiku cotton. Two pieces. Hand wash cold or dry clean.",
    category: "Women",
    price: 333,
    offerPrice: 333,
    image: [P("blue1"), P("blue2"), P("blue3")],
    sizes: ADULT,
  },
];
