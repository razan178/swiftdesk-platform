/* ============================================================================
   WOLVES MARTIAL ARTS — SHOP DATA
   ============================================================================

   THIS IS THE ONLY FILE YOU NEED TO EDIT TO RUN THE SHOP.

   Everything the shop sells lives here — products, prices, sizes, colours,
   categories and delivery charges. Nothing about a product is written
   anywhere else, so you never have to hunt through the code.

   Full instructions in plain English: see SHOP-GUIDE.md in the main folder.

   ---------------------------------------------------------------------------
   THE THREE THINGS YOU'LL DO MOST
   ---------------------------------------------------------------------------
   Change a price ....... find the product below, edit the `price` line
   Add a photo .......... put the file in store/assets/img/ and add its
                          name to that product's `images` list
   Add a product ........ copy any existing block, paste it, change the
                          values. Give it a new `id` and a new `slug`.
   ============================================================================ */


/* ============================================================================
   1. MARKETS — country pricing
   ============================================================================
   Each country has its OWN price list. Prices are NOT converted using an
   exchange rate — you set the PKR price and the USD price separately, so
   you keep control of your margin in each country.

   The shop works out the visitor's country from their own browser settings
   (no tracking, no outside service that could be blocked or go down), and
   they can always change it themselves with the country button in the header.
   ============================================================================ */

const MARKETS = {

  PK: {
    code:      "PK",
    name:      "Pakistan",
    flag:      "🇵🇰",
    currency:  "PKR",
    symbol:    "PKR",          // shown before the number, e.g. PKR 8,500
    decimals:  0,              // whole rupees, no paisa
    locale:    "en-PK",

    cod: true,                 // Cash on Delivery offered here

    delivery: {
      flat:     200,           // delivery charge anywhere in Pakistan
      freeOver: 15000,         // free delivery above this amount
      estimate: "2–4 working days",
      note:     "Delivered nationwide by courier. Cash on delivery available."
    }
  },

  US: {
    code:      "US",
    name:      "United States",
    flag:      "🇺🇸",
    currency:  "USD",
    symbol:    "$",
    decimals:  2,
    locale:    "en-US",

    cod: false,                // no cash on delivery for US orders

    delivery: {
      // NOTHING IS SHIPPED FROM PAKISTAN TO AMERICA.
      // US orders are sourced locally in the States and handed over to the
      // buyer there, so there is no international postage to charge and no
      // "spend more for free delivery" to advertise. `quote: true` tells the
      // shop to show the line below instead of a number, and to leave the
      // total as the goods total.
      quote:    true,
      label:    "Arranged with you",
      flat:     0,
      freeOver: null,
      estimate: "Sourced locally in the US",
      note:     "We source US orders from within the States and hand them over locally — nothing is posted from Pakistan. We confirm timing and hand-over with you on WhatsApp before anything is charged."
    }
  }

};

/* Visitors outside Pakistan and the US see this price list.
   Change to "PK" if you would rather everyone else saw rupees. */
const DEFAULT_MARKET = "US";


/* ============================================================================
   2. CATEGORIES — the shop's menu structure
   ============================================================================
   To add a whole new category later (Kids, Sparring Gear, Nutrition…),
   add one block here. Its page, its menu link, its filter option and its
   web address all appear on their own. You do not create any new files.
   ============================================================================ */

const CATEGORIES = [
  {
    slug: "men",
    name: "Men",
    blurb: "Training kit built for the floor, not the shelf.",
    accent: "--hinomaru",
    children: [
      { slug: "t-shirts", name: "T-Shirts" },
      { slug: "hoodies",  name: "Hoodies"  },
      { slug: "trousers", name: "Trousers" }
    ]
  },
  {
    slug: "women",
    name: "Women",
    blurb: "Cut to move. Made to last past the first month.",
    accent: "--hinomaru",
    children: [
      { slug: "t-shirts", name: "T-Shirts" },
      { slug: "hoodies",  name: "Hoodies"  },
      { slug: "trousers", name: "Trousers" }
    ]
  },
  {
    slug: "kyokushin",
    name: "Kyokushin",
    blurb: "Gi, belts and equipment for the syllabus we actually teach.",
    accent: "--kohaku",
    children: [
      { slug: "gi",        name: "Gi"        },
      { slug: "belts",     name: "Belts"     },
      { slug: "equipment", name: "Equipment" }
    ]
  },
  {
    slug: "accessories",
    name: "Accessories",
    blurb: "Everything else that comes to the dojo with you.",
    accent: "--hinomaru",
    children: [
      { slug: "katana", name: "Katana" },
      { slug: "bags",   name: "Bags"   }
    ]
  }
];


/* ============================================================================
   3. SIZE SETS — reusable size lists
   ============================================================================ */

const SIZE_SETS = {
  apparel:  ["XS", "S", "M", "L", "XL", "XXL"],

  // Gi sizes in centimetres — roughly the wearer's height.
  gi:       ["100", "110", "120", "130", "140", "150", "160", "170", "180", "190"],
  giKids:   ["100", "110", "120", "130", "140"],
  giAdult:  ["150", "160", "170", "180", "190"],

  // Belt length in centimetres.
  belt:     ["240", "260", "280", "300", "320"],

  gear:     ["S", "M", "L"],
  oneSize:  ["One size"]
};


/* ============================================================================
   4. COLOURS — reusable colour swatches
   ============================================================================ */

const C = {
  black:    { name: "Black",       hex: "#14141A" },
  white:    { name: "White",       hex: "#F2F0EA" },
  red:      { name: "Club Red",    hex: "#D5121F" },
  charcoal: { name: "Charcoal",    hex: "#2A2B33" },
  greyMarl: { name: "Grey Marl",   hex: "#7C7F88" },
  sand:     { name: "Sand",        hex: "#C9BFA8" },
  navy:     { name: "Navy",        hex: "#1B2436" },

  beltWhite:  { name: "White",  hex: "#E8E4DC" },
  beltOrange: { name: "Orange", hex: "#D9762B" },
  beltBlue:   { name: "Blue",   hex: "#2C6FA8" },
  beltYellow: { name: "Yellow", hex: "#E0B93A" },
  beltGreen:  { name: "Green",  hex: "#3E8E5A" },
  beltBrown:  { name: "Brown",  hex: "#7A4A2B" },
  beltBlack:  { name: "Black",  hex: "#1A1A1E" }
};


/* ============================================================================
   5. PRODUCTS
   ============================================================================
   WHAT EACH LINE MEANS
   -------------------------------------------------------------------------
   id ............ never shown to anyone. Just has to be unique.
   sku ........... your own stock code. Shown on the product page.
   name .......... what customers see.
   slug .......... the web address. /store/p/THIS-BIT/
                   Lower case, dashes instead of spaces, never change it
                   once the product has been shared or indexed by Google.
   category ...... men | women | kyokushin | accessories
   subcategory ... must match a `children` slug in CATEGORIES above.
   gender ........ men | women | unisex | kids   (used by the filters)
   price ......... { PK: rupees, US: dollars } — two separate prices.
   salePrice ..... same shape. Use null for "not on sale".
   sizes ......... a SIZE_SETS name, or your own list like ["S","M"]
   colors ........ list of swatches from C above
   images ........ [] means "show the placeholder frame".
                   Once you have photos:  ["club-tee-men-1.jpg", "…-2.jpg"]
   stock ......... optional. Leave it out and everything shows in stock.
                   Set a size to 0 to show it crossed out and unbuyable.
   isNew ......... shows the NEW badge and puts it in New Arrivals
   isBestSeller .. puts it in Best Sellers
   rating ........ leave as null. Stars only appear once this is a real
                   number from real customers.
   ============================================================================ */

const PRODUCTS = [

  /* ---------------------------------------------------------------- MEN --- */

  {
    id: "m-tee-02",
    sku: "RMA-MT-KANJ",
    name: "Kyokushin Kanji Tee",
    slug: "kyokushin-kanji-tee-men",
    category: "men", subcategory: "t-shirts", gender: "men", type: "T-Shirt",
    collection: ["kyokushin-collection"],
    price:     { PK: 2700, US: 26 },
    salePrice: { PK: 2200, US: 21 },
    sizes: SIZE_SETS.apparel,
    colors: [C.black, C.white],
    images: [
      "kyokushin-kanji-tee-men-1.jpg",   // black, front
      "kyokushin-kanji-tee-men-2.jpg",   // black, three-quarter
      "kyokushin-kanji-tee-men-3.jpg",   // white, front
      "kyokushin-kanji-tee-men-4.jpg"    // white, three-quarter
    ],
    description: "The Kyokushin kanji on the left chest and nothing else. Relaxed through the body with a dropped shoulder, so it sits over a training top without pulling. Plain enough to wear anywhere, obvious enough to anyone who trains.",
    specs: {
      "Material": "200 gsm combed ring-spun cotton, single jersey",
      "Fit": "Relaxed, dropped shoulder",
      "Neck": "Ribbed crew with taped shoulder seams",
      "Print": "Screen printed Kyokushin kanji, left chest",
      "Colours": "Black with white print, white with black print",
      "Care": "Cold machine wash inside out, do not iron the print"
    },
    isNew: false, isBestSeller: true, isFeatured: true,
    rating: null, reviewCount: 0,
    tags: ["tee", "kanji", "kyokushin", "sale"]
  },

  {
    id: "m-hood-01",
    sku: "RMA-MH-OSU",
    name: "Osu Heavyweight Hoodie",
    slug: "osu-heavyweight-hoodie-men",
    category: "men", subcategory: "hoodies", gender: "men", type: "Hoodie",
    collection: ["everyday"],
    price:     { PK: 6500, US: 58 },
    salePrice: { PK: null, US: null },
    sizes: SIZE_SETS.apparel,
    colors: [C.black, C.white],
    images: [
      "osu-heavyweight-hoodie-men-1.jpg",   // black, front
      "osu-heavyweight-hoodie-men-2.jpg"    // white, front
    ],
    description: "Heavy brushed fleece that keeps its shape instead of going shapeless by February. Oversized through the body with a deep hood and a kangaroo pouch, and the Kyokushin kanji on the left chest. Built for the walk home after a winter session, not for a fashion shoot.",
    specs: {
      "Material": "380 gsm brushed fleece — 80% cotton, 20% polyester",
      "Fit": "Oversized, dropped shoulder",
      "Hood": "Double-layer, no drawcord",
      "Cuffs & hem": "Ribbed, elastane-blend so they hold",
      "Pockets": "Kangaroo pouch",
      "Print": "Kyokushin kanji, left chest",
      "Colours": "Black with white print, white with black print",
      "Care": "Cold machine wash, hang dry, do not tumble dry"
    },
    isNew: true, isBestSeller: true, isFeatured: true,
    rating: null, reviewCount: 0,
    tags: ["hoodie", "fleece", "winter", "osu"]
  },

  {
    id: "m-hood-02",
    sku: "RMA-MH-ZIP",
    name: "Dojo Zip Hoodie",
    slug: "dojo-zip-hoodie-men",
    category: "men", subcategory: "hoodies", gender: "men", type: "Hoodie",
    collection: ["everyday"],
    price:     { PK: 7200, US: 64 },
    salePrice: { PK: null, US: null },
    sizes: SIZE_SETS.apparel,
    colors: [C.black, C.white],
    images: [
      "dojo-zip-hoodie-men-1.jpg",   // black, front
      "dojo-zip-hoodie-men-2.jpg"    // white, front
    ],
    description: "Full-zip, so it comes off without dragging your gi with it. Oversized through the body with a deep hood, split front pouch and the Kyokushin kanji on the left chest. The one that lives in the kit bag from October to March.",
    specs: {
      "Material": "340 gsm brushed fleece — 80% cotton, 20% polyester",
      "Fit": "Oversized, dropped shoulder",
      "Zip": "Full length, metal tooth",
      "Hood": "Double-layer, no drawcord",
      "Pockets": "Split kangaroo pouch, one either side of the zip",
      "Cuffs & hem": "Ribbed",
      "Print": "Kyokushin kanji, left chest",
      "Colours": "Black with white print, white with black print",
      "Care": "Cold machine wash, hang dry, do not tumble dry"
    },
    isNew: false, isBestSeller: false, isFeatured: false,
    rating: null, reviewCount: 0,
    tags: ["hoodie", "zip", "jacket"]
  },

  {
    id: "m-trs-01",
    sku: "RMA-MB-JOG",
    name: "Training Joggers",
    slug: "training-joggers-men",
    category: "men", subcategory: "trousers", gender: "men", type: "Trousers",
    collection: ["everyday"],
    price:     { PK: 4800, US: 44 },
    salePrice: { PK: null, US: null },
    sizes: SIZE_SETS.apparel,
    colors: [C.black, C.white],
    images: [
      "training-joggers-men-1.jpg",   // black, front
      "training-joggers-men-2.jpg",   // black, three-quarter
      "training-joggers-men-3.jpg",   // white, front
      "training-joggers-men-4.jpg"    // white, side
    ],
    description: "Tapered, cuffed, and cut so they don't catch when you kick. Kyokushin kanji on the thigh, drawcord waist, deep enough pockets to actually use. The pair most of our students end up training in.",
    specs: {
      "Material": "300 gsm French terry — 80% cotton, 20% polyester",
      "Fit": "Tapered, ribbed cuffed ankle",
      "Waist": "Elasticated with flat drawcord",
      "Pockets": "Two side",
      "Print": "Kyokushin kanji, left thigh",
      "Colours": "Black with white print, white with black print",
      "Care": "Cold machine wash, hang dry"
    },
    isNew: false, isBestSeller: true, isFeatured: true,
    rating: null, reviewCount: 0,
    tags: ["joggers", "trousers", "bottoms", "training"]
  },


  /* -------------------------------------------------------------- WOMEN --- */

  {
    id: "w-tee-02",
    sku: "RMA-WT-CROP",
    name: "Kyokushin Crop Tee",
    slug: "kyokushin-crop-tee-women",
    category: "women", subcategory: "t-shirts", gender: "women", type: "T-Shirt",
    collection: ["kyokushin-collection"],
    price:     { PK: 2400, US: 23 },
    salePrice: { PK: null, US: null },
    sizes: SIZE_SETS.apparel,
    colors: [C.navy, C.black, C.white],
    images: ["kyokushin-crop-tee-women-1.jpg", "kyokushin-crop-tee-women-2.jpg"],
    description: "Cropped, boxy, and layered over a training top by most of the women's batch. Small kanji at the hem.",
    specs: {
      "Material": "190 gsm combed ring-spun cotton, single jersey",
      "Fit": "Cropped, boxy",
      "Neck": "Ribbed crew",
      "Print": "Screen print — hem kanji, small crest",
      "Care": "Cold machine wash inside out"
    },
    isNew: true, isBestSeller: false, isFeatured: false,
    rating: null, reviewCount: 0,
    tags: ["tee", "crop", "kanji"]
  },

  {
    id: "w-hood-01",
    sku: "RMA-WH-OSU",
    name: "Osu Heavyweight Hoodie",
    slug: "osu-heavyweight-hoodie-women",
    category: "women", subcategory: "hoodies", gender: "women", type: "Hoodie",
    collection: ["everyday"],
    price:     { PK: 6500, US: 58 },
    salePrice: { PK: null, US: null },
    sizes: SIZE_SETS.apparel,
    colors: [C.black, C.white],
    images: ["osu-heavyweight-hoodie-women-1.jpg"],
    description: "The same heavy fleece as the men's, cut for women and worn long — it sits past the hip so it layers over leggings without riding up. Kyokushin kanji on the left chest, kangaroo pouch, proper drawcord hood.",
    specs: {
      "Material": "380 gsm brushed fleece — 80% cotton, 20% polyester",
      "Fit": "Oversized, longline",
      "Hood": "Double-layer with flat woven drawcord",
      "Cuffs & hem": "Ribbed, elastane-blend so they hold",
      "Pockets": "Kangaroo pouch",
      "Print": "Kyokushin kanji, left chest",
      "Colours": "Black with white print, white with black print",
      "Care": "Cold machine wash, hang dry, do not tumble dry"
    },
    isNew: false, isBestSeller: true, isFeatured: true,
    rating: null, reviewCount: 0,
    tags: ["hoodie", "fleece", "winter"]
  },

  {
    id: "w-hood-02",
    sku: "RMA-WH-CROP",
    name: "Dojo Crop Hoodie",
    slug: "dojo-crop-hoodie-women",
    category: "women", subcategory: "hoodies", gender: "women", type: "Hoodie",
    collection: ["everyday"],
    price:     { PK: 5900, US: 54 },
    salePrice: { PK: null, US: null },
    sizes: SIZE_SETS.apparel,
    colors: [C.white, C.black, C.charcoal],
    images: ["dojo-crop-hoodie-women-1.jpg", "dojo-crop-hoodie-women-2.jpg"],
    description: "Cropped hoodie for warming up in. Light enough to keep on for the first ten minutes of class and take off without a fight.",
    specs: {
      "Material": "300 gsm brushed fleece — 80% cotton, 20% polyester",
      "Fit": "Cropped, relaxed",
      "Hood": "Single layer, no cord",
      "Cuffs & hem": "Ribbed",
      "Care": "Cold machine wash, hang dry, do not tumble dry"
    },
    isNew: true, isBestSeller: false, isFeatured: false,
    rating: null, reviewCount: 0,
    tags: ["hoodie", "crop", "warm-up"]
  },

  {
    id: "w-trs-01",
    sku: "RMA-WB-JOG",
    name: "Training Joggers",
    slug: "training-joggers-women",
    category: "women", subcategory: "trousers", gender: "women", type: "Trousers",
    collection: ["everyday"],
    price:     { PK: 4800, US: 44 },
    salePrice: { PK: null, US: null },
    sizes: SIZE_SETS.apparel,
    colors: [C.navy, C.black, C.charcoal],
    images: ["training-joggers-women-1.jpg", "training-joggers-women-2.jpg"],
    description: "High-rise, tapered and cuffed. Deep enough pockets to actually use.",
    specs: {
      "Material": "300 gsm French terry — 80% cotton, 20% polyester",
      "Fit": "High-rise tapered, cuffed ankle",
      "Waist": "Elasticated with flat drawcord",
      "Pockets": "Two side",
      "Gusset": "Diamond gusset for a full range of kicks",
      "Care": "Cold machine wash, hang dry"
    },
    isNew: false, isBestSeller: true, isFeatured: false,
    rating: null, reviewCount: 0,
    tags: ["joggers", "trousers", "bottoms"]
  },

  {
    id: "w-trs-02",
    sku: "RMA-WB-LEG",
    name: "High-Rise Training Leggings",
    slug: "high-rise-training-leggings-women",
    category: "women", subcategory: "trousers", gender: "women", type: "Trousers",
    collection: ["performance"],
    price:     { PK: 4500, US: 42 },
    salePrice: { PK: 3600, US: 34 },
    sizes: SIZE_SETS.apparel,
    colors: [C.navy, C.black],
    images: ["high-rise-training-leggings-women-1.jpg", "high-rise-training-leggings-women-2.jpg"],
    description: "Squat-proof, high-rise, and they stay where you put them through kicks and floor work. Made for the fitness and self-defence batches.",
    specs: {
      "Material": "260 gsm — 75% nylon, 25% elastane, 4-way stretch",
      "Fit": "High-rise, full length",
      "Feature": "Opaque under stretch, flatlock seams, side phone pocket",
      "Waist": "Wide bonded waistband, no dig-in",
      "Care": "Cold machine wash, no fabric softener, do not tumble dry"
    },
    isNew: false, isBestSeller: true, isFeatured: true,
    rating: null, reviewCount: 0,
    tags: ["leggings", "trousers", "performance", "sale"]
  },


  /* --------------------------------------------------- KYOKUSHIN — GI --- */

  {
    id: "k-gi-01",
    sku: "RMA-GI-STD",
    name: "Kyokushin Gi — Standard",
    slug: "kyokushin-gi-standard",
    category: "kyokushin", subcategory: "gi", gender: "unisex", type: "Gi",
    collection: ["kyokushin-collection"],
    price:     { PK: 8500, US: 78 },
    salePrice: { PK: null, US: null },
    sizes: SIZE_SETS.gi,
    colors: [C.white],
    images: ["kyokushin-gi-standard-1.jpg"],   // worn, full gi head to shoe
    description: "The gi we put beginners in. Traditional Kyokushin cut with the three-quarter sleeve and the kanji embroidered on the left chest — 10 oz canvas in natural unbleached cotton, light enough for our summers but strong at the seams where it matters. Jacket and trousers, belt sold separately.",
    specs: {
      "Material": "10 oz (≈290 gsm) 100% cotton canvas, natural unbleached",
      "Fit": "Traditional Kyokushin — three-quarter sleeve",
      "Weight": "Approx. 1.2 kg in size 170",
      "Jacket": "Reinforced lapel, double-stitched stress points",
      "Trousers": "Drawstring waist, reinforced knee panel",
      "Embroidery": "Kyokushin kanji, left chest, navy",
      "Includes": "Jacket and trousers — belt not included",
      "Care": "Cold wash, hang dry, do not tumble dry, do not bleach"
    },
    kyokushin: {
      rank: "All grades",
      giSize: "Choose by height in centimetres",
      trainingLevel: "Beginner to advanced",
      fit: "Cotton canvas shrinks about 3–5% on the first wash — if you are between sizes, take the larger one"
    },
    stock: { "100": 4, "110": 6, "120": 6, "130": 5, "140": 5,
             "150": 4, "160": 6, "170": 8, "180": 3, "190": 0 },
    isNew: false, isBestSeller: true, isFeatured: true,
    rating: null, reviewCount: 0,
    tags: ["gi", "uniform", "karate", "kyokushin", "beginner"]
  },

  {
    id: "k-gi-02",
    sku: "RMA-GI-HVY",
    name: "Kyokushin Gi — Heavyweight",
    slug: "kyokushin-gi-heavyweight",
    category: "kyokushin", subcategory: "gi", gender: "unisex", type: "Gi",
    collection: ["kyokushin-collection"],
    price:     { PK: 12000, US: 110 },
    salePrice: { PK: null, US: null },
    sizes: SIZE_SETS.giAdult,
    colors: [C.white],
    images: ["kyokushin-gi-heavyweight-1.jpg"],
    description: "Competition-weight 14 oz canvas with the snap you want in kata and the durability you need for knockdown kumite. What most of our brown and black belts train in.",
    specs: {
      "Material": "14 oz (≈410 gsm) 100% cotton brushed canvas, bleached white",
      "Fit": "Traditional Kyokushin, competition cut",
      "Weight": "Approx. 1.7 kg in size 170",
      "Jacket": "Heavy reinforced lapel, triple-stitched stress points",
      "Trousers": "Drawstring waist, double-layer knee",
      "Crest": "Club crest embroidered, left chest",
      "Care": "Cold wash, hang dry, do not tumble dry, do not bleach"
    },
    kyokushin: {
      rank: "Recommended from green belt upward",
      giSize: "Choose by height in centimetres",
      trainingLevel: "Intermediate to advanced, competition",
      fit: "Stiff when new and softens over the first few sessions. Shrinks about 3–5% on the first wash"
    },
    isNew: true, isBestSeller: false, isFeatured: true,
    rating: null, reviewCount: 0,
    tags: ["gi", "uniform", "heavyweight", "competition", "kyokushin"]
  },

  {
    id: "k-gi-03",
    sku: "RMA-GI-JKT",
    name: "Gi Jacket",
    slug: "gi-jacket",
    category: "kyokushin", subcategory: "gi", gender: "unisex", type: "Gi",
    collection: ["kyokushin-collection"],
    price:     { PK: 5500, US: 50 },
    salePrice: { PK: null, US: null },
    sizes: SIZE_SETS.gi,
    colors: [C.white],
    images: ["gi-jacket-1.jpg", "gi-jacket-2.jpg"],   // the jacket itself, then the same jacket worn
    description: "Jacket only — for replacing a worn top without buying a whole gi again, or for keeping a clean spare in the bag for gradings.",
    specs: {
      "Material": "10 oz (≈290 gsm) 100% cotton canvas, bleached white",
      "Fit": "Traditional Kyokushin — short sleeve, three-quarter",
      "Jacket": "Reinforced lapel, double-stitched stress points",
      "Crest": "Club crest embroidered, left chest",
      "Care": "Cold wash, hang dry, do not tumble dry, do not bleach"
    },
    kyokushin: {
      rank: "All grades",
      giSize: "Choose by height in centimetres",
      trainingLevel: "All levels",
      fit: "Matches the Standard Gi jacket exactly — same size, same cut"
    },
    isNew: false, isBestSeller: false, isFeatured: false,
    rating: null, reviewCount: 0,
    tags: ["gi", "jacket", "uniform", "spare"]
  },

  {
    id: "k-gi-04",
    sku: "RMA-GI-TRS",
    name: "Gi Trousers",
    slug: "gi-trousers",
    category: "kyokushin", subcategory: "gi", gender: "unisex", type: "Gi",
    collection: ["kyokushin-collection"],
    price:     { PK: 3500, US: 33 },
    salePrice: { PK: null, US: null },
    sizes: SIZE_SETS.gi,
    colors: [C.white],
    images: ["gi-trousers-1.jpg"],
    description: "Trousers only. The half of the gi that wears out first, sold on its own so you are not replacing a perfectly good jacket.",
    specs: {
      "Material": "10 oz (≈290 gsm) 100% cotton canvas, bleached white",
      "Fit": "Traditional, straight leg",
      "Waist": "Drawstring, wide cotton tape",
      "Knee": "Reinforced double-layer panel",
      "Care": "Cold wash, hang dry, do not tumble dry, do not bleach"
    },
    kyokushin: {
      rank: "All grades",
      giSize: "Choose by height in centimetres",
      trainingLevel: "All levels",
      fit: "Matches the Standard Gi trousers exactly — same size, same cut"
    },
    isNew: false, isBestSeller: true, isFeatured: false,
    rating: null, reviewCount: 0,
    tags: ["gi", "trousers", "uniform", "spare"]
  },


  /* ------------------------------------------------ KYOKUSHIN — BELTS --- */
  /* Each belt colour is its own product, so the belts page shows a real
     row of ranks. All belts are imported directly from China and supplied
     with the manufacturer's certificate.
     The kyu grades below follow the standard I.K.O order — check they match
     your syllabus and edit the `rank` lines if they don't. */

  {
    id: "k-belt-white",
    sku: "RMA-BLT-WHT",
    name: "White Belt",
    slug: "white-belt",
    category: "kyokushin", subcategory: "belts", gender: "unisex", type: "Belt",
    collection: ["kyokushin-collection", "belts"],
    price:     { PK: 1200, US: 13 },
    salePrice: { PK: null, US: null },
    sizes: SIZE_SETS.belt,
    colors: [C.beltWhite],
    images: ["white-belt-1.jpg"],
    description: "Where everyone starts. Imported directly from China and supplied with its certificate, like every belt we sell — cotton, multi-row stitched, and it holds a knot properly from the first session.",
    specs: {
      "Material": "100% cotton, multi-layer core",
      "Stitching": "6 rows",
      "Width": "4 cm",
      "Origin": "Imported directly from China",
      "Certificate": "Supplied with every belt",
      "Care": "Do not wash — air only, by tradition"
    },
    kyokushin: {
      rank: "10th Kyu",
      rankNote: "Beginner — worn from your first class",
      beltColor: "White",
      trainingLevel: "Beginner"
    },
    isNew: false, isBestSeller: true, isFeatured: false,
    rating: null, reviewCount: 0,
    tags: ["belt", "white", "kyu", "beginner", "certified"]
  },

  {
    id: "k-belt-orange",
    sku: "RMA-BLT-ORG",
    name: "Orange Belt",
    slug: "orange-belt",
    category: "kyokushin", subcategory: "belts", gender: "unisex", type: "Belt",
    collection: ["kyokushin-collection", "belts"],
    price:     { PK: 1200, US: 13 },
    salePrice: { PK: null, US: null },
    sizes: SIZE_SETS.belt,
    colors: [C.beltOrange],
    images: ["orange-belt-1.jpg"],
    description: "First grading behind you. Imported directly from China with its certificate — colour-fast cotton, so it does not fade patchy after a season on the floor.",
    specs: {
      "Material": "100% cotton, multi-layer core",
      "Stitching": "6 rows",
      "Width": "4 cm",
      "Colour": "Colour-fast dye",
      "Origin": "Imported directly from China",
      "Certificate": "Supplied with every belt",
      "Care": "Do not wash — air only, by tradition"
    },
    kyokushin: {
      rank: "9th – 8th Kyu",
      rankNote: "First colour grade",
      beltColor: "Orange",
      trainingLevel: "Beginner"
    },
    isNew: false, isBestSeller: false, isFeatured: false,
    rating: null, reviewCount: 0,
    tags: ["belt", "orange", "kyu", "certified"]
  },

  {
    id: "k-belt-blue",
    sku: "RMA-BLT-BLU",
    name: "Blue Belt",
    slug: "blue-belt",
    category: "kyokushin", subcategory: "belts", gender: "unisex", type: "Belt",
    collection: ["kyokushin-collection", "belts"],
    price:     { PK: 1200, US: 13 },
    salePrice: { PK: null, US: null },
    sizes: SIZE_SETS.belt,
    colors: [C.beltBlue],
    images: ["blue-belt-1.jpg"],
    description: "The grade where kumite starts to feel less like a test and more like training. Imported directly from China with its certificate — colour-fast cotton, multi-row stitched.",
    specs: {
      "Material": "100% cotton, multi-layer core",
      "Stitching": "6 rows",
      "Width": "4 cm",
      "Colour": "Colour-fast dye",
      "Origin": "Imported directly from China",
      "Certificate": "Supplied with every belt",
      "Care": "Do not wash — air only, by tradition"
    },
    kyokushin: {
      rank: "7th – 6th Kyu",
      rankNote: "Lower intermediate",
      beltColor: "Blue",
      trainingLevel: "Intermediate"
    },
    isNew: false, isBestSeller: false, isFeatured: false,
    rating: null, reviewCount: 0,
    tags: ["belt", "blue", "kyu", "certified"]
  },

  {
    id: "k-belt-yellow",
    sku: "RMA-BLT-YEL",
    name: "Yellow Belt",
    slug: "yellow-belt",
    category: "kyokushin", subcategory: "belts", gender: "unisex", type: "Belt",
    collection: ["kyokushin-collection", "belts"],
    price:     { PK: 1200, US: 13 },
    salePrice: { PK: null, US: null },
    sizes: SIZE_SETS.belt,
    colors: [C.beltYellow],
    images: ["yellow-belt-1.jpg"],
    description: "Kata gets serious around here. Imported directly from China with its certificate — colour-fast cotton, multi-row stitched.",
    specs: {
      "Material": "100% cotton, multi-layer core",
      "Stitching": "6 rows",
      "Width": "4 cm",
      "Colour": "Colour-fast dye",
      "Origin": "Imported directly from China",
      "Certificate": "Supplied with every belt",
      "Care": "Do not wash — air only, by tradition"
    },
    kyokushin: {
      rank: "5th – 4th Kyu",
      rankNote: "Intermediate",
      beltColor: "Yellow",
      trainingLevel: "Intermediate"
    },
    isNew: false, isBestSeller: false, isFeatured: false,
    rating: null, reviewCount: 0,
    tags: ["belt", "yellow", "kyu", "certified"]
  },

  {
    id: "k-belt-green",
    sku: "RMA-BLT-GRN",
    name: "Green Belt",
    slug: "green-belt",
    category: "kyokushin", subcategory: "belts", gender: "unisex", type: "Belt",
    collection: ["kyokushin-collection", "belts"],
    price:     { PK: 1300, US: 14 },
    salePrice: { PK: null, US: null },
    sizes: SIZE_SETS.belt,
    colors: [C.beltGreen],
    images: ["green-belt-1.jpg"],
    description: "Senior grade — you start helping the beginners around now. Imported directly from China with its certificate — colour-fast cotton, multi-row stitched.",
    specs: {
      "Material": "100% cotton, multi-layer core",
      "Stitching": "6 rows",
      "Width": "4 cm",
      "Colour": "Colour-fast dye",
      "Origin": "Imported directly from China",
      "Certificate": "Supplied with every belt",
      "Care": "Do not wash — air only, by tradition"
    },
    kyokushin: {
      rank: "3rd – 2nd Kyu",
      rankNote: "Senior grade",
      beltColor: "Green",
      trainingLevel: "Advanced"
    },
    isNew: false, isBestSeller: false, isFeatured: false,
    rating: null, reviewCount: 0,
    tags: ["belt", "green", "kyu", "senior", "certified"]
  },

  {
    id: "k-belt-brown",
    sku: "RMA-BLT-BRN",
    name: "Brown Belt",
    slug: "brown-belt",
    category: "kyokushin", subcategory: "belts", gender: "unisex", type: "Belt",
    collection: ["kyokushin-collection", "belts"],
    price:     { PK: 1400, US: 15 },
    salePrice: { PK: null, US: null },
    sizes: SIZE_SETS.belt,
    colors: [C.beltBrown],
    images: ["brown-belt-1.jpg"],
    description: "The last grade before black, and it should last you until your dan grading. Imported directly from China with its certificate — heavier cotton, wider, more stitching.",
    specs: {
      "Material": "100% heavy cotton, multi-layer core",
      "Stitching": "8 rows",
      "Width": "4.5 cm",
      "Colour": "Colour-fast dye",
      "Origin": "Imported directly from China",
      "Certificate": "Supplied with every belt",
      "Care": "Do not wash — air only, by tradition"
    },
    kyokushin: {
      rank: "1st Kyu",
      rankNote: "Final kyu grade before black belt",
      beltColor: "Brown",
      trainingLevel: "Advanced"
    },
    isNew: false, isBestSeller: false, isFeatured: false,
    rating: null, reviewCount: 0,
    tags: ["belt", "brown", "kyu", "advanced", "certified"]
  },

  {
    id: "k-belt-black",
    sku: "RMA-BLT-BLK",
    name: "Black Belt — Dan Grade",
    slug: "black-belt-dan",
    category: "kyokushin", subcategory: "belts", gender: "unisex", type: "Belt",
    collection: ["kyokushin-collection", "belts"],
    price:     { PK: 3200, US: 32 },
    salePrice: { PK: null, US: null },
    sizes: SIZE_SETS.belt,
    colors: [C.beltBlack],
    images: ["black-belt-dan-1.jpg"],
    description: "Heavyweight satin-finish cotton, eight rows of stitching, imported directly from China and supplied with its certificate. The one you only buy once. Embroidery of your name and dan rank is done to order — give us the details when you place the order.",
    specs: {
      "Material": "100% heavyweight cotton, satin finish, multi-layer core",
      "Stitching": "8 rows",
      "Width": "4.5 cm",
      "Embroidery": "Name and dan rank, embroidered to order",
      "Origin": "Imported directly from China",
      "Certificate": "Supplied with every belt",
      "Care": "Do not wash — air only, by tradition"
    },
    kyokushin: {
      rank: "1st Dan and above",
      rankNote: "Dan stripes embroidered to order — 1st, 2nd, 3rd Dan and beyond",
      beltColor: "Black",
      trainingLevel: "Black belt"
    },
    isNew: false, isBestSeller: false, isFeatured: true,
    rating: null, reviewCount: 0,
    tags: ["belt", "black", "dan", "embroidery", "advanced", "certified"]
  },


  /* -------------------------------------------- KYOKUSHIN — EQUIPMENT --- */

  {
    id: "k-eq-01",
    sku: "RMA-EQ-MITT",
    name: "Focus Mitts — Pair",
    slug: "focus-mitts",
    category: "kyokushin", subcategory: "equipment", gender: "unisex", type: "Equipment",
    collection: ["training"],
    price:     { PK: 4500, US: 40 },
    salePrice: { PK: null, US: null },
    sizes: SIZE_SETS.oneSize,
    colors: [C.black, C.red],
    images: ["focus-mitts-1.jpg"],
    description: "The mitts we hold on the floor. Curved face, layered foam that does not pack flat after a month, and a wrist strap that stays done up through a full round.",
    specs: {
      "Material": "Synthetic leather shell, multi-layer EVA foam core",
      "Sold as": "Pair",
      "Padding": "Approx. 4 cm layered EVA",
      "Face": "Curved, pre-shaped",
      "Closure": "Hook-and-loop wrist strap",
      "Care": "Wipe down after use, air dry, never leave in a closed bag"
    },
    isNew: false, isBestSeller: false, isFeatured: false,
    rating: null, reviewCount: 0,
    tags: ["mitts", "pads", "equipment", "padwork"]
  },

  {
    id: "k-eq-02",
    sku: "RMA-EQ-SHIN",
    name: "Shin & Instep Guards",
    slug: "shin-instep-guards",
    category: "kyokushin", subcategory: "equipment", gender: "unisex", type: "Equipment",
    collection: ["training"],
    price:     { PK: 3800, US: 35 },
    salePrice: { PK: null, US: null },
    sizes: SIZE_SETS.gear,
    colors: [C.black, C.white],
    images: ["shin-instep-guards-1.jpg"],
    description: "Required for knockdown sparring in class. Elasticated slip-on rather than strapped, so nothing digs in when you check a low kick.",
    specs: {
      "Material": "Cotton-elastane sleeve, moulded EVA foam padding",
      "Sold as": "Pair",
      "Covers": "Shin and instep, one piece",
      "Fastening": "Slip-on, elasticated, no straps",
      "Care": "Hand wash cold, air dry, do not tumble dry"
    },
    isNew: false, isBestSeller: true, isFeatured: false,
    rating: null, reviewCount: 0,
    tags: ["shin guards", "protection", "equipment", "sparring", "kumite"]
  },

  {
    id: "k-eq-03",
    sku: "RMA-EQ-KNCK",
    name: "Knuckle Guards",
    slug: "knuckle-guards",
    category: "kyokushin", subcategory: "equipment", gender: "unisex", type: "Equipment",
    collection: ["training"],
    price:     { PK: 2200, US: 21 },
    salePrice: { PK: null, US: null },
    sizes: SIZE_SETS.gear,
    colors: [C.black, C.white],
    images: ["knuckle-guards-1.jpg"],
    description: "Thin enough to keep your fist a fist, padded enough to save your knuckles on the bag.",
    specs: {
      "Material": "Cotton-elastane sleeve, EVA foam knuckle panel",
      "Sold as": "Pair",
      "Padding": "Approx. 1 cm across the knuckles",
      "Fastening": "Slip-on with thumb loop",
      "Care": "Hand wash cold, air dry"
    },
    isNew: false, isBestSeller: false, isFeatured: false,
    rating: null, reviewCount: 0,
    tags: ["knuckle guards", "hand protection", "equipment", "bag work"]
  },


  /* ------------------------------------------------------ ACCESSORIES --- */

  {
    /* ⚠ CHECK THIS ONE — the photograph and the description disagree.
       The description below says the blade is a BLUNT, UNSHARPENED alloy
       imitation for display only. The photograph shows a polished, sharp
       blade with a visible temper line, which reads as a live, functional
       sword. Only one of those can be true.
         · If it really is a blunt display replica, replace the photo.
         · If it is a live blade, this description has to be rewritten and
           the shipping, age and legal notes revisited — a sharpened sword
           is restricted far more heavily than an ornament.
       Left as-is deliberately, because the safety wording should not be
       softened without your say-so. */
    id: "a-kat-01",
    sku: "RMA-AC-KTNA",
    name: "Katana — Decorative Replica",
    slug: "katana-display",
    category: "accessories", subcategory: "katana", gender: "unisex", type: "Katana",
    collection: ["accessories"],
    price:     { PK: 10000, US: 90 },
    salePrice: { PK: null, US: null },
    sizes: SIZE_SETS.oneSize,
    colors: [C.black],
    images: ["katana-display-1.jpg"],
    description: "A decorative replica katana for the wall, not the dojo. The blade is an unsharpened alloy imitation — it is an ornament, not a weapon and not a training sword. Cord-wrapped handle, lacquered scabbard, wooden display stand included.",
    specs: {
      "Type": "Decorative replica — not a functional blade",
      "Blade": "Unsharpened alloy imitation, blunt edge and tip",
      "Overall length": "Approx. 104 cm",
      "Blade length": "Approx. 70 cm",
      "Handle": "Cord-wrapped tsuka over a moulded grip",
      "Scabbard": "Lacquered wooden saya",
      "Includes": "Two-tier wooden display stand",
      "Not suitable for": "Cutting, sparring, kata or any training use",
      "Care": "Wipe with a dry cloth, keep out of damp"
    },
    notice: "Ornamental only. The blade is a blunt alloy imitation and is not sharpened, not hardened, and must never be used for training, cutting or sparring. Sold to adults aged 18 and over.",
    shippingOverride: {
      PK: "Delivered by courier or collected from the dojo. We will confirm delivery before dispatch.",
      US: "Sourced within the US and handed over locally — nothing is posted from Pakistan. Replica swords are restricted in some states and cities, so message us before ordering and we will confirm we can supply to your area."
    },
    isNew: true, isBestSeller: false, isFeatured: true,
    rating: null, reviewCount: 0,
    tags: ["katana", "sword", "replica", "decorative", "display", "accessories"]
  },

  {
    id: "a-bag-01",
    sku: "RMA-AC-BAG",
    name: "Dojo Kit Bag",
    slug: "dojo-kit-bag",
    category: "accessories", subcategory: "bags", gender: "unisex", type: "Bag",
    collection: ["accessories"],
    price:     { PK: 3900, US: 36 },
    salePrice: { PK: null, US: null },
    sizes: SIZE_SETS.oneSize,
    colors: [C.black, C.red],
    images: ["dojo-kit-bag-1.jpg"],
    description: "A proper tactical backpack, not a gym sack. Holds a gi, belt, guards and a bottle with room left over, carries on both shoulders so it's fine on a bike, and takes the club patch on the front panel.",
    specs: {
      "Material": "600D water-resistant polyester, PU-backed",
      "Capacity": "35 litres",
      "Carry": "Padded shoulder straps, chest strap and a top grab handle",
      "Main compartment": "Full-width zip, holds a folded gi and belt",
      "Front pocket": "Zipped organiser pocket",
      "Side pockets": "Two open mesh, bottle-sized",
      "Front panel": "Hook-and-loop webbing — club patch included, swap it for your own",
      "Base": "Reinforced, wipe-clean",
      "Care": "Wipe clean, do not machine wash"
    },
    isNew: false, isBestSeller: false, isFeatured: false,
    rating: null, reviewCount: 0,
    tags: ["bag", "kit bag", "accessories", "storage"]
  }

];


/* ============================================================================
   6. SIZE GUIDES
   ============================================================================
   Shown in the "Size guide" section on the product page. If you measure your
   own stock and the numbers differ, edit them here — one change updates every
   product that uses that guide.
   ============================================================================ */

const SIZE_GUIDES = {

  apparel: {
    title: "Apparel size guide",
    note: "Measurements in inches, taken flat across the garment and doubled. Allow about half an inch either way. If you are between sizes and want room to layer, take the larger one.",
    columns: ["Size", "Chest", "Waist", "Body length", "Sleeve"],
    rows: [
      ["XS",  "34–36", "28–30", "26",   "7.5"],
      ["S",   "36–38", "30–32", "27",   "8"],
      ["M",   "38–40", "32–34", "28",   "8.5"],
      ["L",   "40–42", "34–36", "29",   "9"],
      ["XL",  "42–44", "36–38", "30",   "9.5"],
      ["XXL", "44–46", "38–40", "31",   "10"]
    ]
  },

  gi: {
    title: "Gi size guide",
    note: "Gi sizes follow the wearer's height in centimetres, not chest or waist. Cotton canvas shrinks about 3–5% on the first wash — if you are between sizes, take the larger one. Sleeves should finish between the elbow and the wrist, and trousers just above the ankle.",
    columns: ["Size", "Height", "Typical age", "Fits"],
    rows: [
      ["100", "95–105 cm",  "4–5",   "Kids"],
      ["110", "105–115 cm", "5–7",   "Kids"],
      ["120", "115–125 cm", "7–8",   "Kids"],
      ["130", "125–135 cm", "8–10",  "Kids"],
      ["140", "135–145 cm", "10–11", "Kids"],
      ["150", "145–155 cm", "11–13", "Juniors"],
      ["160", "155–165 cm", "13+",   "Juniors / adults"],
      ["170", "165–175 cm", "Adult", "Adults"],
      ["180", "175–185 cm", "Adult", "Adults"],
      ["190", "185–195 cm", "Adult", "Adults"]
    ]
  },

  belt: {
    title: "Belt length guide",
    note: "Your belt should wrap twice around the waist and leave both ends hanging roughly level, about 20–25 cm each. The easiest way to be sure is to ask your instructor to measure yours against a belt that already fits.",
    columns: ["Length", "Waist", "Usual gi size"],
    rows: [
      ["240 cm", "24–28 in", "100–120"],
      ["260 cm", "28–32 in", "130–150"],
      ["280 cm", "32–36 in", "150–170"],
      ["300 cm", "36–40 in", "170–180"],
      ["320 cm", "40–44 in", "180–190"]
    ]
  },

  gear: {
    title: "Equipment size guide",
    note: "Guards should be snug enough not to slide when you move. If you are between sizes, take the smaller one — the sleeves give.",
    columns: ["Size", "Fits", "Calf / hand"],
    rows: [
      ["S", "Kids and small adults", "Calf up to 33 cm"],
      ["M", "Most adults",           "Calf 33–39 cm"],
      ["L", "Larger adults",         "Calf 39–45 cm"]
    ]
  }
};

/* Which guide each kind of product uses. */
const SIZE_GUIDE_FOR = {
  "T-Shirt": "apparel", "Hoodie": "apparel", "Trousers": "apparel",
  "Gi": "gi", "Belt": "belt", "Equipment": "gear"
};


/* ============================================================================
   7. DISCOUNT CODES
   ============================================================================
   Leave this list empty if you are not running any offers.
   `off` is a percentage. `amount` takes a fixed amount off instead — use one
   or the other, not both. `minSpend` and `expires` are optional.
   ============================================================================ */

const COUPONS = [
  // Example — delete or edit. Currently switched off.
  // {
  //   code: "OSU10",
  //   label: "10% off your first order",
  //   off: 10,
  //   minSpend: { PK: 5000, US: 50 },
  //   expires: "2026-12-31",
  //   active: false
  // }
];


/* ============================================================================
   8. SHOP SETTINGS
   ============================================================================ */

const SHOP = {
  name: "Shop",
  clubName: "Wolves Martial Arts",
  whatsapp: "923346244477",     // same number as the club site — no + or spaces

  // Shown on every product page under Delivery and returns.
  returnsPolicy: "Unworn items with tags attached can be returned within 7 days. Gi, belts and equipment must be unused and in their original packaging. Made-to-order embroidery cannot be returned.",

  // Product photo frame. Everything is cropped to this, so all cards line up.
  imageRatio: "4 / 5",
  imageWidth: 1050,
  imageHeight: 1400,
  imagePath: "/store/assets/img/"
};


/* ============================================================================
   Hand everything to the rest of the shop. Nothing below needs editing.
   ============================================================================ */
window.STORE_DATA = {
  MARKETS, DEFAULT_MARKET, CATEGORIES, SIZE_SETS, COLORS: C,
  PRODUCTS, SIZE_GUIDES, SIZE_GUIDE_FOR, COUPONS, SHOP
};
