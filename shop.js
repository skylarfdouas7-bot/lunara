/* Lunara Studio: every word, price and photo on the site lives here.
   Change this file and the page updates. Prices are in rupees. */
window.SHOP = {
  name: "Lunara Studio",
  town: "",                    // the shop's town; leave "" to show no town anywhere
  whatsapp: "94728728483",     // country code + number, no "+" or spaces
  facebook: "https://web.facebook.com/people/Signboard-Websites/61596512963866/",
  sounds: true,                // soft tick and chime sounds on taps (visitors can turn them off)

  hero: {
    title: "Frocks, kurtis and party wear, delivered island‑wide",
    lead: "Pick your colour and size, or have it stitched to your measurements. Order on WhatsApp and pay when it arrives.",
    seconds: 6,
    scenes: [
      { tab: "Frocks", word: "Frocks", cat: "Frocks", photo: "img/hero-frocks", bg: "#E5EAE1", ink: "#56664F", from: 3250, pick: "belted",
        alt: "A woman in a soft beige frock by the sea" },
      { tab: "Kurtis & sets", word: "Kurtis", cat: "Kurtis & sets", photo: "img/hero-kurtis", bg: "#F2E4DA", ink: "#9A6249", from: 4450, pick: "blockprint",
        alt: "A woman in a red floral kurti set holding a straw bag" },
      { tab: "Party wear", word: "Party", cat: "Party wear", photo: "img/hero-party", bg: "#E2E5EC", ink: "#3D4A68", from: 7450, pick: "gown-blue",
        alt: "A woman in a navy evening gown with a tulle skirt" },
      { tab: "Stitch to my size", word: "Your fit", cat: "stitch", photo: "img/hero-stitch", bg: "#EDE6DA", ink: "#6F5D43", from: 1000, fromLabel: "Made to measure from", fromPlus: true,
        alt: "Fabric running through a sewing machine" }
    ]
  },

  // rules for the bag
  saveTwo: 500,                // Rs off when the bag has 2 or more pieces
  freeDelivery: 10000,         // free delivery from this amount (after the saving)
  stitchExtra: 1000,           // made-to-measure adds this per piece
  stitchDays: "5 to 7 days",
  exchangeDays: 7,

  // "Made for you": custom orders. from = starting price with our fabric, stitchOnly = when she gives her own fabric
  custom: {
    leadDays: 7,               // days needed to make a custom piece
    types: [
      { name: "Frock", from: 4500, stitchOnly: 1800 },
      { name: "Kurti or kurta set", from: 5500, stitchOnly: 2500 },
      { name: "Top or blouse", from: 3000, stitchOnly: 1200 },
      { name: "Saree jacket", from: 2500, stitchOnly: 1500 },
      { name: "Party gown", from: 14000, stitchOnly: 6500 }
    ],
    necklines: ["Round", "V neck", "Collar", "Square", "Boat", "Sweetheart"],
    sleeves: ["Sleeveless", "Short", "Puff", "Three-quarter", "Long"],
    lengths: ["Above knee", "Knee", "Midi", "Ankle", "Floor"],
    fabrics: ["Cotton", "Linen", "Rayon", "Satin", "Chiffon", "Net or tulle", "Not sure, suggest one"],
    occasions: ["Everyday", "Office", "Party", "Wedding", "Homecoming", "New Year"]
  },
  delivery: {                  // district: fee
    "Colombo": 350, "Gampaha": 350, "Kalutara": 400,
    "Kandy": 450, "Matale": 450, "Nuwara Eliya": 450, "Galle": 450, "Matara": 450, "Hambantota": 450,
    "Kurunegala": 450, "Puttalam": 450, "Anuradhapura": 450, "Polonnaruwa": 450, "Badulla": 450, "Monaragala": 450,
    "Ratnapura": 450, "Kegalle": 450, "Jaffna": 500, "Kilinochchi": 500, "Mannar": 500, "Vavuniya": 500, "Mullaitivu": 500,
    "Batticaloa": 500, "Ampara": 500, "Trincomalee": 500
  },
  deliveryDays: "1 to 2 days in Western Province, 2 to 4 days everywhere else",
  bank: "We send our bank details on WhatsApp. Your order is packed once the transfer is in.",

  sizes: ["S", "M", "L", "XL", "XXL"],
  sizeChart: [                 // inches
    { size: "S",   bust: 32, waist: 26, hip: 36 },
    { size: "M",   bust: 34, waist: 28, hip: 38 },
    { size: "L",   bust: 36, waist: 30, hip: 40 },
    { size: "XL",  bust: 38, waist: 32, hip: 42 },
    { size: "XXL", bust: 40, waist: 34, hip: 44 }
  ],

  categories: ["Frocks", "Kurtis & sets", "Tops", "Party wear"],

  /* products. badge: "new" | "low" (only a few left) | null.
     sold: sizes that are sold out. soldOut: true = every size gone.
     colours: each colour has its own photos, so tapping a colour swaps the picture.
     look: up to 3 product ids for "Complete the look". */
  products: [
    // ---------- frocks ----------
    { id: "belted", cat: "Frocks", name: "Belted day dress", price: 4450, badge: null, stitch: true,
      about: "An easy cotton frock with cap sleeves and a rope belt that ties at the waist.",
      fabric: "Cotton linen, lined to the hip", length: "Knee length, 38 in for M",
      colours: [ { name: "Ivory", hex: "#EEE7DA", photos: ["p-belted-ivory"] }, { name: "Sage", hex: "#7E8A6A", photos: ["p-belted-sage"] } ],
      sold: ["XXL"], look: ["linen-shirt", "kurti-mint"] },
    { id: "shirtdress", cat: "Frocks", name: "Button-down shirt dress", price: 4950, badge: null, stitch: true,
      about: "Collar, buttons all the way down and a tie belt. Smart for office, easy for the weekend.",
      fabric: "Soft cotton twill", length: "Just below the knee, 40 in for M",
      colours: [ { name: "Terracotta", hex: "#C8654F", photos: ["p-shirt-terracotta", "p-shirt-terracotta-2"] }, { name: "Mustard", hex: "#D9A42A", photos: ["p-shirt-mustard", "p-shirt-mustard-2"] } ],
      sold: [], look: ["blouse-red", "top-red"] },
    { id: "polka", cat: "Frocks", name: "Polka dot flutter dress", price: 4650, badge: "new", stitch: true,
      about: "Light chiffon with big dots, flutter sleeves and a low back. Moves well when you walk.",
      fabric: "Chiffon with a soft lining", length: "Below the knee, 41 in for M",
      colours: [ { name: "Black", hex: "#222222", photos: ["p-polka-2", "p-polka"] } ],
      sold: [], look: ["ribbed", "lace"] },
    { id: "cami", cat: "Frocks", name: "Cami midi dress", price: 3650, badge: null, stitch: true,
      about: "Thin straps, a gathered waist and a straight midi skirt. Cool for hot days.",
      fabric: "Cotton blend", length: "Midi, 44 in for M",
      colours: [ { name: "Mint", hex: "#B9CBC0", photos: ["p-cami-mint"] } ],
      sold: ["S"], look: ["linen-shirt", "belted"] },
    { id: "ribbed", cat: "Frocks", name: "Ribbed bodycon midi", price: 3450, badge: null, stitch: false,
      about: "Stretch rib knit that holds its shape. Wear it alone or under a shirt.",
      fabric: "Ribbed knit with stretch", length: "Midi, 42 in for M",
      colours: [ { name: "Black", hex: "#1E1E1E", photos: ["p-ribbed-black"] } ],
      sold: [], look: ["linen-shirt", "shirtdress"] },
    { id: "knit", cat: "Frocks", name: "Knit slip midi", price: 4250, badge: "low", stitch: false,
      about: "A soft textured knit with thin straps. Only a few pieces left from this batch.",
      fabric: "Textured cotton knit", length: "Midi, 43 in for M",
      colours: [ { name: "Lavender", hex: "#B7AFC4", photos: ["p-knit-lavender"] } ],
      sold: ["S", "XL", "XXL"], look: ["linen-shirt"] },
    { id: "lace", cat: "Frocks", name: "Lace-trim smock dress", price: 3250, badge: null, stitch: false,
      about: "A smocked top that fits many sizes, thin straps and a lace hem.",
      fabric: "Cotton gauze", length: "Above the knee, 35 in for M",
      colours: [ { name: "Beige", hex: "#D9CCBB", photos: ["p-lace-beige"] } ],
      sold: ["M", "L"], look: ["linen-shirt", "polka"] },
    { id: "maxi", cat: "Frocks", name: "Floral tiered maxi", price: 5450, badge: "new", stitch: true,
      about: "Off-shoulder neckline, bell sleeves and three tiers of bright florals.",
      fabric: "Printed rayon", length: "Ankle length, 54 in for M",
      colours: [ { name: "Teal floral", hex: "#5BA59A", photos: ["p-maxi-floral"] } ],
      sold: [], look: ["kurti-yellow", "coord-print"] },

    // ---------- kurtis & sets ----------
    { id: "blockprint", cat: "Kurtis & sets", name: "Block-print kurta set", price: 5950, badge: "new", stitch: true,
      about: "Kurta and straight pants in hand block-printed cotton. Pick your print colour.",
      fabric: "Hand block-printed cotton", length: "Kurta 42 in, pants 38 in for M",
      colours: [ { name: "White", hex: "#F1EEE8", photos: ["p-kurta-white"] }, { name: "Pink", hex: "#E7A9B5", photos: ["p-kurta-pink"] } ],
      sold: [], look: ["kurti-navy", "coord-pink"] },
    { id: "coord-pink", cat: "Kurtis & sets", name: "Floral co-ord set", price: 6450, badge: null, stitch: true,
      about: "A relaxed shirt and wide pants in the same pink floral print. Wear them together or apart.",
      fabric: "Cotton voile", length: "Shirt 28 in, pants 39 in for M",
      colours: [ { name: "Pink floral", hex: "#E59AAE", photos: ["p-coord-pink", "p-coord-pink-2"] } ],
      sold: ["XXL"], look: ["blockprint", "coord-print"] },
    { id: "coord-print", cat: "Kurtis & sets", name: "Printed co-ord set", price: 6250, badge: null, stitch: true,
      about: "A bold orange and teal print on a loose shirt and pants. Easy to dress up with heels.",
      fabric: "Printed rayon", length: "Shirt 29 in, pants 39 in for M",
      colours: [ { name: "Coral print", hex: "#DD7550", photos: ["p-coord-print"] } ],
      sold: [], look: ["coord-pink", "maxi"] },
    { id: "kurti-navy", cat: "Kurtis & sets", name: "Embroidered kurti with shawl", price: 6950, badge: null, stitch: true,
      about: "Navy kurti with white thread work, straight pants and a beige shawl. Ready for a function.",
      fabric: "Cotton silk, cotton shawl", length: "Kurti 44 in for M",
      colours: [ { name: "Navy", hex: "#28356B", photos: ["p-kurti-navy"] } ],
      sold: ["S"], look: ["kurta-red", "blockprint"] },
    { id: "kurta-red", cat: "Kurtis & sets", name: "Red kurta with dupatta", price: 6850, badge: "low", stitch: true,
      about: "Bright red kurta with gold neck work and a printed dupatta. Made for New Year and weddings.",
      fabric: "Cotton silk", length: "Kurta 40 in for M",
      colours: [ { name: "Red", hex: "#C21F2C", photos: ["p-kurta-red"] } ],
      sold: ["XL", "XXL"], look: ["kurti-navy", "kurti-yellow"] },
    { id: "kurti-yellow", cat: "Kurtis & sets", name: "Embroidered yoke kurti", price: 4450, badge: null, stitch: true,
      about: "A long tiered kurti with a colourful hand-embroidered yoke and three-quarter sleeves.",
      fabric: "Cotton", length: "Long, 46 in for M",
      colours: [ { name: "Yellow", hex: "#E6B724", photos: ["p-kurti-yellow"] } ],
      sold: [], look: ["kurta-red", "maxi"] },
    { id: "kurti-mint", cat: "Kurtis & sets", name: "Tiered A-line kurti", price: 4950, badge: null, stitch: true,
      about: "A long powder blue kurti with fine white work at the neck and soft tiers.",
      fabric: "Cotton mul", length: "Long, 48 in for M",
      colours: [ { name: "Powder blue", hex: "#BFD7DC", photos: ["p-kurti-mint"] } ],
      sold: [], look: ["blockprint", "belted"] },

    // ---------- tops ----------
    { id: "top-red", cat: "Tops", name: "Floral tie-front top", price: 2850, badge: null, stitch: false,
      about: "Short sleeves, buttons and a knot at the front. Pairs with jeans or a plain skirt.",
      fabric: "Printed rayon", length: "Cropped, 20 in for M",
      colours: [ { name: "Red floral", hex: "#CC2B33", photos: ["p-top-red"] } ],
      sold: [], look: ["ribbed", "shirtdress"] },
    { id: "blouse-red", cat: "Tops", name: "V-neck blouse", price: 2950, badge: null, stitch: true,
      about: "A clean V neck and soft drape. Smart enough for the office.",
      fabric: "Crepe", length: "Hip length, 25 in for M",
      colours: [ { name: "Red", hex: "#B5161E", photos: ["p-blouse-red"] } ],
      sold: ["XXL"], look: ["shirtdress", "linen-shirt"] },
    { id: "linen-shirt", cat: "Tops", name: "Linen button shirt", price: 3250, badge: null, stitch: true,
      about: "A white shirt in light crinkled linen with wooden buttons. Goes over everything.",
      fabric: "Linen blend", length: "Hip length, 26 in for M",
      colours: [ { name: "White", hex: "#F4F2EE", photos: ["p-shirt-linen"] } ],
      sold: [], look: ["ribbed", "cami"] },
    { id: "blouse-floral", cat: "Tops", name: "Floral collar blouse", price: 3450, badge: "new", stitch: true,
      about: "Big pink and red flowers on a soft collared blouse with long sleeves.",
      fabric: "Printed satin", length: "Hip length, 25 in for M",
      colours: [ { name: "Pink floral", hex: "#E04B6A", photos: ["p-blouse-floral"] } ],
      sold: [], look: ["ribbed", "linen-shirt"] },

    // ---------- party wear ----------
    { id: "gown-blue", cat: "Party wear", name: "Off-shoulder evening gown", price: 14500, badge: null, stitch: true,
      about: "Navy lace with beadwork on an off-shoulder neckline. Full length with a soft train.",
      fabric: "Beaded lace on net, lined", length: "Floor length",
      colours: [ { name: "Navy", hex: "#1F2C6B", photos: ["p-gown-blue"] } ],
      sold: [], look: ["sequin", "slip"] },
    { id: "gown-emerald", cat: "Party wear", name: "Tulle ball gown", price: 16500, badge: "new", stitch: true,
      about: "Layers of emerald tulle with a fitted top. For receptions and big nights.",
      fabric: "Glitter tulle, lined", length: "Floor length",
      colours: [ { name: "Emerald", hex: "#1D6B47", photos: ["p-gown-emerald"] } ],
      sold: ["XXL"], look: ["gown-blue", "jumpsuit"] },
    { id: "gown-burgundy", cat: "Party wear", name: "Star tulle gown", price: 18500, badge: "low", stitch: true,
      about: "A strapless maroon bodice and a sheer skirt with soft spots. Ours is made one at a time.",
      fabric: "Dotted tulle, boned bodice", length: "Floor length",
      colours: [ { name: "Maroon", hex: "#7A1F35", photos: ["p-gown-burgundy"] } ],
      sold: ["S", "XL", "XXL"], look: ["gown-emerald", "sequin"] },
    { id: "sequin", cat: "Party wear", name: "One-shoulder sequin mini", price: 8950, badge: null, stitch: false, soldOut: true,
      about: "Silver sequins, one shoulder and a short hem. Sold out for now, more coming.",
      fabric: "Sequin on mesh, lined", length: "Mini, 33 in for M",
      colours: [ { name: "Silver", hex: "#C9C9CF", photos: ["p-sequin-2", "p-sequin"] } ],
      sold: [], look: ["slip", "gown-blue"] },
    { id: "slip", cat: "Party wear", name: "Ruffle slip dress", price: 7450, badge: null, stitch: true,
      about: "Pink florals, a ruffle hem and tie straps. Made for garden parties.",
      fabric: "Printed georgette", length: "Midi, 43 in for M",
      colours: [ { name: "Blush floral", hex: "#E7B3BD", photos: ["p-slip-pink"] } ],
      sold: [], look: ["jumpsuit", "sequin"] },
    { id: "jumpsuit", cat: "Party wear", name: "Floral wrap jumpsuit", price: 7950, badge: null, stitch: true,
      about: "A dark floral print with a wrap top and wide legs. Dressy without a gown.",
      fabric: "Printed crepe", length: "Full length",
      colours: [ { name: "Black floral", hex: "#3A2E2A", photos: ["p-jumpsuit"] } ],
      sold: ["S"], look: ["slip", "gown-emerald"] }
  ],

  // new arrivals row (product ids, in order)
  newIn: ["polka", "maxi", "blockprint", "gown-emerald", "blouse-floral", "knit", "sequin", "kurta-red", "gown-burgundy"],

  // the seller (sample name: change to the real owner)
  seller: {
    title: "Hi, I'm Nadeesha. I pick and stitch every piece.",
    story: [
      "Lunara started on my dining table with one sewing machine and a few frocks for friends. Now we send dresses to every district.",
      "I choose each fabric by hand and check every piece before it is packed. If you want a different length or your own measurements, we stitch it for you."
    ],
    photo: "img/seller-1", alt: "Hands cutting a paper dress pattern on a work table",
    photo2: "img/seller-2", alt2: "A tape measure, scissors and a thimble on a table"
  },

  reviewsSample: true,         // shows "Sample reviews" until real reviews are added
  reviews: [
    { name: "Hashini", stars: 5, photo: "img/rev-1", text: "The co-ord fits like it was made for me. Came in two days to Kandy and I paid the rider. Already ordered a second one." },
    { name: "Ruwani", stars: 5, photo: "img/rev-3", text: "I sent my measurements on WhatsApp and the dress came exactly right. The fabric is soft and the stitching is neat." },
    { name: "Dilini", stars: 5, photo: "img/rev-4", text: "Wore it to my cousin's homecoming and three people asked where I got it." },
    { name: "Tharushi", stars: 4, photo: "img/rev-2", text: "Lovely print and good length. I exchanged the size once and they made it very easy." },
    { name: "Sanduni", stars: 5, photo: "img/rev-5", text: "The colour is just like the photo. Packed with a little note, so sweet." }
  ],

  faq: [
    { q: "How long does delivery take?", a: "1 to 2 days in Western Province and 2 to 4 days everywhere else. Pieces stitched to your size take 5 to 7 days, then delivery." },
    { q: "Can I exchange a size?", a: "Yes, within 7 days if the piece is unworn with its tag. Message us on WhatsApp and we arrange the swap. Pieces stitched to your measurements can be altered once for free." },
    { q: "How does cash on delivery work?", a: "Pay the rider in cash when the parcel arrives. Please keep the exact amount ready if you can." },
    { q: "How do I measure myself?", a: "Use a soft tape over light clothes. Measure the fullest part of the bust, the narrowest part of the waist and the fullest part of the hips. Our size guide shows each step." },
    { q: "How do I wash my clothes?", a: "Hand wash or a gentle machine wash in cold water, inside out. Dry in the shade. Party wear and sequins: hand wash only or dry clean." },
    { q: "Are the colours the same as the photos?", a: "Very close. Screens show colours a little differently, so ask us on WhatsApp for a photo in daylight if you want to be sure." }
  ]
};
