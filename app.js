const categories = [
  { name: "Casual Wear", department: "Clothing", description: "Relaxed styles for everyday plans" },
  { name: "Casual Tops", department: "Clothing", parent: "Casual Wear", description: "Easy tops for everyday dressing" },
  { name: "Casual Dresses", department: "Clothing", parent: "Casual Wear", description: "Breezy dresses for weekends and getaways" },
  { name: "Ponchos & Wraps", department: "Clothing", parent: "Casual Wear", description: "Comfortable layers for relaxed outfits" },
  { name: "Office & Occasion", department: "Clothing", description: "Polished looks for work and special plans" },
  { name: "Workwear Layers", department: "Clothing", parent: "Office & Occasion", description: "Refined layers to finish a work or occasion look" },
  { name: "Kimonos", department: "Cover-ups", description: "Easy layers for the shore" },
  { name: "Kaftans", department: "Cover-ups", description: "A little extra drama" },
  { name: "Sarongs", department: "Cover-ups", description: "Tie on and take off" },
  { name: "Crochet", department: "Cover-ups", description: "Handmade holiday mood" },
  { name: "Beach Dresses", department: "Cover-ups", description: "From beach to brunch" },
  { name: "Bikinis", department: "Swimwear", description: "Crochet sets for sun days" },
  { name: "Swim Dresses", department: "Swimwear", description: "A little more coverage" },
  { name: "Chemises", department: "Lingerie", description: "Sheer lace and mesh chemises" },
  { name: "Lace Robes", department: "Lingerie", description: "Wrap layers with delicate detail" },
  { name: "Jewellery", department: "Accessories", description: "The finishing touch" },
  { name: "Bracelets", department: "Accessories", parent: "Jewellery", description: "Bangles, cuffs and statement wristwear" },
  { name: "Necklaces", department: "Accessories", parent: "Jewellery", description: "Pendants and everyday chains" },
  { name: "Earrings", department: "Accessories", parent: "Jewellery", description: "Finishing touches for every look" },
  { name: "Jewellery Sets", department: "Accessories", parent: "Jewellery", description: "Coordinated pieces to wear together" },
  { name: "Beach Bags", department: "Accessories", description: "Carry your sunshine" },
  { name: "Belts", department: "Accessories", description: "Shop belts for women and men" },
  { name: "Women's Belts", department: "Accessories", parent: "Belts", description: "Waist belts and outfit accents" },
  { name: "Men's Belts", department: "Accessories", parent: "Belts", description: "Leather belts and buckle sets" },
  { name: "Hats & Sunglasses", department: "Accessories", description: "Shade with a side of style" }
];

const products = [
  {
    id: "tamu-kimono", name: "Tamu Printed Kimono", category: "Kimonos", department: "Cover-ups",
    descriptor: "A breezy layer over your bikini.", price: 4800, oldPrice: 6500, badge: "BESTSELLER", rating: 4.8, reviews: 24,
    image: "assets/products/fringe-kimono.jpg",
    imageAlt: "Black and ivory geometric kimono with fringe trim", colors: ["#c18a52", "#17644d", "#e7d8c1"]
  },
  {
    id: "bahari-kimono", name: "Bahari Longline Kimono", category: "Kimonos", department: "Cover-ups",
    descriptor: "Long, floaty and made for the coast.", price: 6200, badge: "NEW IN", rating: 4.7, reviews: 12,
    image: "assets/products/white-embroidered-poncho.jpg",
    imageAlt: "White embroidered poncho cover-up with tassel trim", colors: ["#075b46", "#b58b5b"]
  },
  {
    id: "zuri-kaftan", name: "Zuri Wrap Kaftan", category: "Kaftans", department: "Cover-ups",
    descriptor: "Pull on after your swim.", price: 5500, oldPrice: 7200, badge: "−24%", rating: 4.9, reviews: 31,
    image: "assets/products/white-ring-coverup.jpg",
    imageAlt: "White beach cover-up with a gathered front ring detail", colors: ["#e6d9c4", "#1a5944"]
  },
  {
    id: "palm-muse", name: "Palm Muse Kaftan", category: "Kaftans", department: "Cover-ups",
    descriptor: "A little wild, a lot wonderful.", price: 6900, badge: "JUST LANDED", rating: 4.6, reviews: 8,
    image: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=900&q=82",
    imageAlt: "Flowing patterned kaftan for a sunny day", colors: ["#245f48", "#bc8e4d"]
  },
  {
    id: "diani-sarong", name: "Diani Tie Sarong", category: "Sarongs", department: "Cover-ups",
    descriptor: "Your beach bag essential.", price: 3200, oldPrice: 4000, badge: "", rating: 4.8, reviews: 19,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=82",
    imageAlt: "Summer outfit styled for the beach", colors: ["#d9b36b", "#39745d"]
  },
  {
    id: "coastline-pareo", name: "Coastline Printed Pareo", category: "Sarongs", department: "Cover-ups",
    descriptor: "One wrap, endless ways to wear.", price: 2800, badge: "", rating: 4.5, reviews: 11,
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=82",
    imageAlt: "Colourful summer clothing in a relaxed setting", colors: ["#d0a45f", "#173e32"]
  },
  {
    id: "burgundy-paisley-sarong", name: "Burgundy Paisley Fringe Sarong", category: "Sarongs", department: "Cover-ups",
    descriptor: "A paisley print with a playful fringed finish.", price: 3900, badge: "NEW IN", rating: 4.8, reviews: 12,
    image: "assets/products/burgundy-paisley-fringe-sarong.jpg",
    imageAlt: "Burgundy paisley sarong with long fringe trim", colors: ["#783d48", "#c49b62"]
  },
  {
    id: "safari-print-sarong", name: "Safari Print Tie Sarong", category: "Sarongs", department: "Cover-ups",
    descriptor: "A bold animal print for beach days.", price: 3500, badge: "NEW IN", rating: 4.7, reviews: 9,
    image: "assets/products/safari-print-tie-sarong.jpg",
    imageAlt: "Brown and ivory animal-print sarong tied at the waist", colors: ["#513b2c", "#e7dfd0"]
  },
  {
    id: "emerald-ombre-sarong", name: "Emerald Ombre Tie Sarong", category: "Sarongs", department: "Cover-ups",
    descriptor: "A fresh ombre finish in tropical shades.", price: 4200, badge: "NEW IN", rating: 4.9, reviews: 11,
    image: "assets/products/emerald-ombre-tie-sarong.jpg",
    imageAlt: "Green, yellow and turquoise ombre sarong tied at the waist", colors: ["#176b3e", "#d9c638", "#28a6a0"]
  },
  {
    id: "sunset-patchwork-pareo", name: "Sunset Patchwork Pareo", category: "Sarongs", department: "Cover-ups",
    descriptor: "Warm geometric colour for an easy resort look.", price: 3800, badge: "NEW IN", rating: 4.7, reviews: 8,
    image: "assets/products/soleil-patchwork-pareo.jpg",
    imageAlt: "Patchwork pareo in warm brown, cream, blush and blue", colors: ["#a6764f", "#d8cbb5", "#8ba6b7"]
  },
  {
    id: "monochrome-stripe-pareo", name: "Monochrome Stripe Pareo", category: "Sarongs", department: "Cover-ups",
    descriptor: "Clean stripes with a timeless wrap shape.", price: 3200, badge: "NEW IN", rating: 4.6, reviews: 7,
    image: "assets/products/monochrome-stripe-pareo.jpg",
    imageAlt: "Ivory pareo with a black geometric stripe pattern", colors: ["#eee8dc", "#272522"]
  },
  {
    id: "indigo-mariner-pareo", name: "Indigo Mariner Floral Pareo", category: "Sarongs", department: "Cover-ups",
    descriptor: "Nautical stripes meet a soft floral print.", price: 3900, badge: "NEW IN", rating: 4.8, reviews: 10,
    image: "assets/products/indigo-mariner-pareo.jpg",
    imageAlt: "Navy and white floral pareo with a striped border", colors: ["#1d2b58", "#f4f2e9"]
  },
  {
    id: "emerald-flirty-coverup", name: "Emerald Flirty Kaftan Cover-Up", category: "Sarongs", department: "Cover-ups",
    descriptor: "A floaty emerald layer for after the swim.", price: 4600, badge: "NEW IN", rating: 4.8, reviews: 8,
    image: "assets/products/emerald-flirty-thirties-coverup.jpg",
    imageAlt: "Emerald green sheer cover-up with a flowing kaftan silhouette", colors: ["#147b42", "#7aa764"]
  },
  {
    id: "kipepeo-crochet", name: "Noir Tassel Crochet Topper", category: "Crochet", department: "Cover-ups",
    descriptor: "A handmade feel for slow days.", price: 7400, oldPrice: 8900, badge: "−17%", rating: 4.9, reviews: 16,
    image: "assets/products/black-crochet-coverup.jpg",
    imageAlt: "Black crochet cover-up blouse with white tassel trim", colors: ["#e8d9c2", "#ac7658"]
  },
  {
    id: "sundowner-crochet", name: "Sundowner Crochet Topper", category: "Crochet", department: "Cover-ups",
    descriptor: "Beach club plans, sorted.", price: 5900, badge: "", rating: 4.7, reviews: 9,
    image: "assets/cover-campaign.jpg",
    imageAlt: "Dramatic emerald Cape Culture layer", colors: ["#075b46", "#e6dac7"]
  },
  {
    id: "sunkissed-robe", name: "Sunkissed Sheer Robe", category: "Beach Dresses", department: "Cover-ups",
    descriptor: "Barefoot, but make it polished.", price: 5100, badge: "POPULAR", rating: 4.8, reviews: 22,
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=82",
    imageAlt: "Elegant flowing dress for a warm evening", colors: ["#773b36", "#d0a45f"]
  },
  {
    id: "solana-cape", name: "Solana Statement Cape", category: "Workwear Layers", department: "Clothing",
    descriptor: "A statement emerald layer for polished looks and special occasions.", price: 8400, oldPrice: 9900, badge: "CAPE CULTURE PICK", rating: 5.0, reviews: 14,
    image: "assets/cover-campaign.jpg",
    imageAlt: "Model wearing a dramatic emerald satin cape", colors: ["#075b46", "#b98e55"]
  },
  {
    id: "coastline-bikini", name: "Coastline Crochet Bikini", category: "Bikinis", department: "Swimwear",
    descriptor: "Hand-crocheted texture, beach-ready fit.", price: 5200, badge: "NEW IN", rating: 4.8, reviews: 13,
    image: "assets/products/crochet-swim-set-natural.jpg",
    imageAlt: "Tan crochet bikini set displayed on a mannequin", colors: ["#b18a5d"]
  },
  {
    id: "reggae-bikini", name: "Reggae Crochet Bikini Set", category: "Bikinis", department: "Swimwear",
    descriptor: "A bold colour-pop for sunny days.", price: 5800, oldPrice: 6900, badge: "−16%", rating: 4.7, reviews: 9,
    image: "assets/products/crochet-swim-set-rasta.jpg",
    imageAlt: "Black crochet bikini set with red, gold and green stripes", colors: ["#143d2f", "#c79a54"]
  },
  {
    id: "white-crochet-bikini", name: "Seashell Crochet Bikini Set", category: "Bikinis", department: "Swimwear",
    descriptor: "A matching set made for the coast.", price: 6100, badge: "", rating: 4.9, reviews: 7,
    image: "assets/products/crochet-swim-set-white.jpg",
    imageAlt: "White crochet bikini set with matching bucket hat", colors: ["#f1ede2"]
  },
  {
    id: "black-lace-chemise", name: "Black Lace Mesh Chemise", category: "Chemises", department: "Lingerie",
    descriptor: "A sheer full-length layer with lace cups.", price: 3800, badge: "", rating: 4.8, reviews: 11,
    image: "assets/products/black-lace-chemise.jpg",
    imageAlt: "Black sheer chemise with lace cups and long mesh skirt", colors: ["#171717"]
  },
  {
    id: "rose-lace-robe", name: "Rose Lace Kimono Robe", category: "Lace Robes", department: "Lingerie",
    descriptor: "Sheer rose mesh with floral lace cuffs.", price: 5900, badge: "NEW IN", rating: 4.7, reviews: 8,
    image: "assets/products/rose-lace-robe.jpg",
    imageAlt: "Sheer rose-pink robe with floral lace sleeves", colors: ["#b45b79"]
  },
  {
    id: "noir-feather-robe", name: "Noir Feather-Trim Sheer Robe", category: "Lace Robes", department: "Lingerie",
    descriptor: "A dramatic sheer wrap with feather-look cuffs.", price: 6500, oldPrice: 7400, badge: "−12%", rating: 4.9, reviews: 6,
    image: "assets/products/noir-feather-sheer-robe.jpg",
    imageAlt: "Black sheer wrap robe with fluffy trim at the sleeves", colors: ["#161616"]
  },
  {
    id: "noir-mesh-swim-dress", name: "Noir Tummy-Control Mesh Swim Dress", category: "Swim Dresses", department: "Swimwear",
    descriptor: "One-piece swimwear with a mesh skirt.", price: 5500, badge: "POPULAR", rating: 4.8, reviews: 18,
    image: "assets/products/noir-mesh-swim-dress.jpg",
    imageAlt: "Black one-piece swimsuit with a ruched mesh skirt", colors: ["#161616"]
  },
  {
    id: "daisy-swim-dress", name: "Daisy-Print Plus-Size Swim Dress", category: "Swim Dresses", department: "Swimwear",
    descriptor: "Floral swim dress with a shaping silhouette.", price: 5800, badge: "PLUS SIZE", rating: 4.7, reviews: 14,
    image: "assets/products/daisy-plus-size-swim-dress.jpg",
    imageAlt: "Turquoise floral plus-size one-piece swim dress", colors: ["#1aa6a7"]
  },
  {
    id: "emerald-swim-dress", name: "Emerald Star Swim Dress", category: "Swim Dresses", department: "Swimwear",
    descriptor: "A flattering swim dress with a soft sheen.", price: 5200, oldPrice: 6400, badge: "−19%", rating: 4.6, reviews: 10,
    image: "assets/products/emerald-star-swim-dress.jpg",
    imageAlt: "Teal one-piece swim dress with a flared skirt", colors: ["#087f78"]
  },
  {
    id: "blue-tide-top", name: "Blue Tide Printed Plus-Size Top", category: "Casual Tops", department: "Clothing",
    descriptor: "A relaxed, expressive top for everyday plans.", price: 4200, badge: "PLUS SIZE", rating: 4.6, reviews: 9,
    image: "assets/products/blue-plus-size-coverup-top.jpg",
    imageAlt: "Blue and white tie-dye plus-size top with an easy handkerchief hem", colors: ["#315ca4", "#f7f4ed"]
  },
  {
    id: "coastal-boho-dress", name: "Coastal Boho Plus-Size Halter Dress", category: "Casual Dresses", department: "Clothing",
    descriptor: "A breezy halter dress for weekend plans and getaways.", price: 6800, badge: "PLUS SIZE", rating: 4.8, reviews: 12,
    image: "assets/products/coastal-plus-size-boho-dress.jpg",
    imageAlt: "Blue patterned plus-size halter dress on a mannequin", colors: ["#3987bf", "#e7dbc8"]
  },
  {
    id: "firelight-poncho", name: "Firelight Fringe Poncho", category: "Ponchos & Wraps", department: "Clothing",
    descriptor: "A bold, cosy poncho for relaxed everyday layering.", price: 6500, badge: "STATEMENT PIECE", rating: 4.7, reviews: 7,
    image: "assets/products/firelight-fringe-poncho.jpg",
    imageAlt: "Bright red poncho wrap with plush fringe trim", colors: ["#c52f29"]
  },
  {
    id: "mocha-ruana", name: "Mocha Check Ruana Wrap", category: "Workwear Layers", department: "Clothing",
    descriptor: "A refined checked wrap for polished workday layers and evenings.", price: 5900, badge: "", rating: 4.6, reviews: 8,
    image: "assets/products/mocha-check-ruana.jpg",
    imageAlt: "Taupe and black checked ruana wrap with an open front", colors: ["#a79588", "#282725"]
  },
  {
    id: "monochrome-poncho", name: "Monochrome Stripe Fringe Poncho", category: "Ponchos & Wraps", department: "Clothing",
    descriptor: "Classic stripes to finish a relaxed everyday look.", price: 5500, oldPrice: 6200, badge: "−11%", rating: 4.8, reviews: 10,
    image: "assets/products/monochrome-stripe-poncho.jpg",
    imageAlt: "Black and grey striped poncho with fringe trim", colors: ["#161616", "#858585"]
  },
  {
    id: "pwani-necklace", name: "Pwani Shell Necklace", category: "Necklaces", department: "Accessories",
    descriptor: "A little ocean, wherever you go.", price: 1800, badge: "NEW IN", rating: 4.8, reviews: 17,
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=82",
    imageAlt: "Gold statement necklace with a delicate design", colors: ["#c99a59"]
  },
  {
    id: "tidal-earrings", name: "Tidal Drop Earrings", category: "Earrings", department: "Accessories",
    descriptor: "A golden-hour kind of glow.", price: 1450, oldPrice: 1900, badge: "−24%", rating: 4.6, reviews: 13,
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=82",
    imageAlt: "Elegant gold earrings for a statement look", colors: ["#c99a59", "#eee1ce"]
  },
  {
    id: "celestial-charm-necklace", name: "Celestial Charm Layered Necklace", category: "Necklaces", department: "Accessories",
    descriptor: "Three delicate layers with star, heart and moon charms.", price: 2400, badge: "NEW IN", rating: 4.8, reviews: 9,
    image: "assets/products/celestial-charm-layered-necklace.jpg",
    imageAlt: "Gold layered necklace with star, heart and crescent moon charms", colors: ["#c99a59"]
  },
  {
    id: "pearl-blossom-arm-cuff", name: "Pearl Blossom Arm Cuff", category: "Bracelets", department: "Accessories",
    descriptor: "A sculptural floral cuff finished with pearl details.", price: 3200, badge: "NEW IN", rating: 4.8, reviews: 9,
    image: "assets/products/floral-pearl-arm-cuff.jpg",
    imageAlt: "Gold arm cuff decorated with white floral and pearl details", colors: ["#c99a59", "#f3eee2"]
  },
  {
    id: "twin-flower-gold-cuff", name: "Twin Flower Gold Cuff Bracelet", category: "Bracelets", department: "Accessories",
    descriptor: "Two translucent blossoms on a delicate gold cuff.", price: 2900, badge: "NEW IN", rating: 4.7, reviews: 8,
    image: "assets/products/twin-flower-gold-cuff.jpg",
    imageAlt: "Open gold cuff bracelet with two pale flower charms", colors: ["#c99a59", "#eadbc6"]
  },
  {
    id: "bloom-pearl-open-cuff", name: "Bloom & Pearl Open Cuff", category: "Bracelets", department: "Accessories",
    descriptor: "A polished flower and pearl statement cuff.", price: 3400, badge: "NEW IN", rating: 4.9, reviews: 11,
    image: "assets/products/gold-flower-pearl-open-cuff.jpg",
    imageAlt: "Gold open cuff bracelet with a textured flower and a white pearl", colors: ["#c99a59", "#eee7db"]
  },
  {
    id: "golden-daisy-open-cuff", name: "Golden Daisy Open Cuff", category: "Bracelets", department: "Accessories",
    descriptor: "A bright floral cuff with sparkling centre details.", price: 3100, badge: "NEW IN", rating: 4.8, reviews: 10,
    image: "assets/products/gold-daisy-open-cuff.jpg",
    imageAlt: "Gold open cuff bracelet with two flower details", colors: ["#c99a59"]
  },
  {
    id: "butterfly-wire-cuff", name: "Butterfly Wire Cuff", category: "Bracelets", department: "Accessories",
    descriptor: "A wraparound cuff with butterfly and bead accents.", price: 3300, badge: "NEW IN", rating: 4.9, reviews: 12,
    image: "assets/products/butterfly-wire-cuff.jpg",
    imageAlt: "Gold wire cuff wrapped around a display with butterfly details", colors: ["#c99a59", "#d9a742"]
  },
  {
    id: "golden-butterfly-jewellery-set", name: "Golden Butterfly Jewellery Set", category: "Jewellery Sets", department: "Accessories",
    descriptor: "A matching butterfly necklace, bracelet and earrings.", price: 4600, badge: "NEW IN", rating: 4.9, reviews: 13,
    image: "assets/products/golden-butterfly-jewellery-set.jpg",
    imageAlt: "Coordinated gold butterfly necklace, bracelet and earrings", colors: ["#c99a59"]
  },
  {
    id: "floral-glow-bangle-set", name: "Floral Glow Gold Bangle Set", category: "Bracelets", department: "Accessories",
    descriptor: "A coordinated mix of floral and crystal bangles.", price: 4200, badge: "NEW IN", rating: 4.8, reviews: 9,
    image: "assets/products/floral-gold-bangle-set.jpg",
    imageAlt: "Gold bangle set with pale floral and crystal accents", colors: ["#c99a59", "#f1d8ce"]
  },
  {
    id: "floral-leaf-cuff-pair", name: "Floral & Leaf Statement Cuff Pair", category: "Bracelets", department: "Accessories",
    descriptor: "Two sculpted cuffs inspired by flowers and leaves.", price: 4500, badge: "NEW IN", rating: 4.9, reviews: 10,
    image: "assets/products/floral-leaf-bangle-pair.jpg",
    imageAlt: "Pair of gold hinged cuff bracelets with floral and leaf motifs", colors: ["#c99a59"]
  },
  {
    id: "spiral-interlock-bracelet-set", name: "Spiral & Interlock Bracelet Set", category: "Bracelets", department: "Accessories",
    descriptor: "A bold geometric pair with polished gold finishes.", price: 4300, badge: "NEW IN", rating: 4.8, reviews: 8,
    image: "assets/products/spiral-geometric-bracelet-set.jpg",
    imageAlt: "Gold bracelet set with spiral and interlocking geometric designs", colors: ["#c99a59"]
  },
  {
    id: "signature-crystal-bangle-trio", name: "Signature Crystal Bangle Trio", category: "Bracelets", department: "Accessories",
    descriptor: "Three elegant bangles with crystal accents.", price: 4100, badge: "NEW IN", rating: 4.7, reviews: 9,
    image: "assets/products/signature-crystal-bangle-trio.jpg",
    imageAlt: "Three gold bangles with clear crystal details", colors: ["#c99a59"]
  },
  {
    id: "crystal-bloom-bangle-pair", name: "Crystal Bloom Bangle Pair", category: "Bracelets", department: "Accessories",
    descriptor: "Floral sparkle meets a clean gold silhouette.", price: 3900, badge: "NEW IN", rating: 4.8, reviews: 10,
    image: "assets/products/crystal-bloom-bangle-pair.jpg",
    imageAlt: "Pair of gold bangles with floral crystal arrangements", colors: ["#c99a59"]
  },
  {
    id: "golden-garden-bangle-set", name: "Golden Garden Floral Bangle Set", category: "Bracelets", department: "Accessories",
    descriptor: "A pair of golden bangles with delicate flower motifs.", price: 3700, badge: "NEW IN", rating: 4.7, reviews: 8,
    image: "assets/products/golden-garden-bangle-set.jpg",
    imageAlt: "Pair of gold bangles decorated with floral designs", colors: ["#c99a59"]
  },
  {
    id: "monochrome-bloom-cuff", name: "Monochrome Bloom Cuff Bracelet", category: "Bracelets", department: "Accessories",
    descriptor: "A playful black-and-white floral accent in gold.", price: 2900, badge: "NEW IN", rating: 4.6, reviews: 7,
    image: "assets/products/monochrome-bloom-cuff.jpg",
    imageAlt: "Gold cuff bracelet with black and white flower details", colors: ["#c99a59", "#161616", "#f0eee7"]
  },
  {
    id: "golden-butterfly-cuff-set", name: "Golden Butterfly Cuff Set", category: "Bracelets", department: "Accessories",
    descriptor: "A pair of gold cuffs with butterfly accents.", price: 3500, badge: "NEW IN", rating: 4.8, reviews: 9,
    image: "assets/products/golden-butterfly-cuff-set.jpg",
    imageAlt: "Two gold cuff bracelets decorated with butterfly motifs", colors: ["#c99a59"]
  },
  {
    id: "sculptural-gold-cuff-pair", name: "Sculptural Gold Cuff Pair", category: "Bracelets", department: "Accessories",
    descriptor: "A modern pair of bold, sculptural gold cuffs.", price: 3900, badge: "NEW IN", rating: 4.7, reviews: 8,
    image: "assets/products/sculptural-gold-cuff-pair.jpg",
    imageAlt: "Pair of wide polished gold cuff bracelets", colors: ["#c99a59"]
  },
  {
    id: "petite-butterfly-necklace", name: "Petite Gold Butterfly Necklace", category: "Necklaces", department: "Accessories",
    descriptor: "A fine gold chain with a delicate butterfly charm.", price: 2200, badge: "NEW IN", rating: 4.8, reviews: 10,
    image: "assets/products/petite-butterfly-necklace.jpg",
    imageAlt: "Fine gold necklace with a small butterfly pendant", colors: ["#c99a59"]
  },
  {
    id: "infinity-heart-necklace", name: "Infinity Heart Pendant Necklace", category: "Necklaces", department: "Accessories",
    descriptor: "An infinity-inspired pendant with a heart detail.", price: 2600, badge: "NEW IN", rating: 4.8, reviews: 9,
    image: "assets/products/infinity-heart-necklace.jpg",
    imageAlt: "Gold necklace with a heart and infinity pendant", colors: ["#c99a59"]
  },
  {
    id: "infinity-butterfly-necklace", name: "Infinity Butterfly Pendant Necklace", category: "Necklaces", department: "Accessories",
    descriptor: "A delicate infinity pendant finished with butterflies.", price: 2700, badge: "NEW IN", rating: 4.9, reviews: 11,
    image: "assets/products/infinity-butterfly-necklace.jpg",
    imageAlt: "Gold necklace with an infinity pendant and butterfly details", colors: ["#c99a59"]
  },
  {
    id: "golden-belt", name: "Golden Hour Waist Belt", category: "Women's Belts", department: "Accessories",
    descriptor: "Give that kaftan a little shape.", price: 2200, badge: "", rating: 4.7, reviews: 10,
    image: "assets/products/gold-square-chain-waist-belt.jpg",
    imageAlt: "Gold square-link waist chain worn over a white dress", colors: ["#c99a59", "#f4f0e8"]
  },
  {
    id: "square-link-waist-chain", name: "Gilded Square-Link Waist Chain", category: "Women's Belts", department: "Accessories",
    descriptor: "A polished geometric chain to style over dresses.", price: 2600, badge: "NEW IN", rating: 4.7, reviews: 8,
    image: "assets/products/gilded-square-link-waist-chain.jpg",
    imageAlt: "Gold-tone waist chain made of linked square frames", colors: ["#c5a363", "#e7d6b3"]
  },
  {
    id: "butterfly-waist-chain", name: "Golden Butterfly Waist Chain", category: "Women's Belts", department: "Accessories",
    descriptor: "Delicate butterfly links add a playful finish.", price: 2900, badge: "NEW IN", rating: 4.9, reviews: 11,
    image: "assets/products/butterfly-waist-chain.jpg",
    imageAlt: "Gold-tone waist chain with butterfly links and an extender", colors: ["#c99a59"]
  },
  {
    id: "rhinestone-heart-waist-chain", name: "Rhinestone Heart Waist Chain", category: "Women's Belts", department: "Accessories",
    descriptor: "A little sparkle for dresses and resort looks.", price: 2800, badge: "NEW IN", rating: 4.8, reviews: 9,
    image: "assets/products/rhinestone-heart-waist-chain.jpg",
    imageAlt: "Gold waist chain with small rhinestone heart charms", colors: ["#c99a59", "#eee1ce"]
  },
  {
    id: "vintage-circle-chain-belt", name: "Vintage Circle-Link Chain Belt", category: "Women's Belts", department: "Accessories",
    descriptor: "A retro gold chain with bold circular links.", price: 3200, badge: "NEW IN", rating: 4.7, reviews: 10,
    image: "assets/products/vintage-circle-link-chain-belt.jpg",
    imageAlt: "Gold belt with large linked circles worn around the waist", colors: ["#c99a59"]
  },
  {
    id: "buckle-detail-belt", name: "Buckle-Detail Leather Belt", category: "Men's Belts", department: "Accessories",
    descriptor: "A polished buckle for everyday outfits.", price: 2200, badge: "NEW IN", rating: 4.7, reviews: 9,
    image: "assets/products/mens-belt-buckle-collection.jpg",
    imageAlt: "Collection of black men's belts with silver buckles", colors: ["#171717"]
  },
  {
    id: "everyday-leather-belts", name: "Everyday Leather Belt Set", category: "Men's Belts", department: "Accessories",
    descriptor: "Classic black and brown belt options.", price: 2800, badge: "", rating: 4.8, reviews: 12,
    image: "assets/products/mens-leather-belt-set.jpg",
    imageAlt: "Set of black and brown men's leather belts", colors: ["#161616", "#704326"]
  },
  {
    id: "belt-wallet-gift-set", name: "Men's Belt & Wallet Gift Set", category: "Men's Belts", department: "Accessories",
    descriptor: "A coordinated everyday gift set.", price: 3600, badge: "GIFT PICK", rating: 4.6, reviews: 6,
    image: "assets/products/mens-belt-wallet-set.jpg",
    imageAlt: "Brown and black men's belts paired with wallets", colors: ["#553621", "#252525"]
  },
  {
    id: "black-brown-belt-duo", name: "Black & Brown Belt Duo", category: "Men's Belts", department: "Accessories",
    descriptor: "Two versatile colours, one easy set.", price: 3200, oldPrice: 3800, badge: "−16%", rating: 4.8, reviews: 15,
    image: "assets/products/mens-black-brown-belt-duo.jpg",
    imageAlt: "Pair of men's black and brown leather belts", colors: ["#161616", "#704326"]
  },
  {
    id: "coast-tote", name: "Coast-to-Coast Beach Tote", category: "Beach Bags", department: "Accessories",
    descriptor: "Room for your towel and your plans.", price: 3600, badge: "BESTSELLER", rating: 4.9, reviews: 28,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=82",
    imageAlt: "Woven handbag ready for a beach day", colors: ["#d6bd91", "#a96843"]
  },
  {
    id: "mombasa-clutch", name: "Mombasa Market Clutch", category: "Beach Bags", department: "Accessories",
    descriptor: "Dinner plans? Bring the whole mood.", price: 2500, oldPrice: 3100, badge: "−19%", rating: 4.7, reviews: 15,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=82",
    imageAlt: "Small structured bag in a warm resort palette", colors: ["#c18a52", "#173e32"]
  },
  {
    id: "kanga-print-tote", name: "Kanga Print Statement Tote", category: "Beach Bags", department: "Accessories",
    descriptor: "A bold African-inspired print for beach days.", price: 3900, badge: "NEW IN", rating: 4.8, reviews: 12,
    image: "assets/products/kanga-print-statement-tote.jpg",
    imageAlt: "Black, cream and terracotta kanga print tote with dark handles", colors: ["#211e1d", "#d18b53"]
  },
  {
    id: "tribal-canvas-tote", name: "Tribal Canvas Rope-Handle Tote", category: "Beach Bags", department: "Accessories",
    descriptor: "Graphic pattern and sturdy rope handles.", price: 3600, badge: "NEW IN", rating: 4.7, reviews: 9,
    image: "assets/products/tribal-canvas-rope-tote.jpg",
    imageAlt: "Cream tote with bold black and ochre abstract pattern and rope handles", colors: ["#eee6d4", "#d28c18"]
  },
  {
    id: "jara-signature-tote", name: "Jara Signature Canvas Tote", category: "Beach Bags", department: "Accessories",
    descriptor: "A statement carryall with African-inspired character.", price: 4200, badge: "NEW IN", rating: 4.9, reviews: 11,
    image: "assets/products/jara-signature-canvas-tote.jpg",
    imageAlt: "Jara branded statement tote bag", colors: ["#176b48", "#d6b17c"]
  },
  {
    id: "coastal-escape-tote", name: "Coastal Escape Printed Beach Tote", category: "Beach Bags", department: "Accessories",
    descriptor: "A sunny print with plenty of room for the shore.", price: 3400, badge: "NEW IN", rating: 4.7, reviews: 10,
    image: "assets/products/coastal-escape-beach-tote.jpg",
    imageAlt: "Blue beach-print tote with rope handles and seaside illustrations", colors: ["#259ec0", "#e7d4a3"]
  },
  {
    id: "hello-summer-tote", name: "Hello Summer Rope-Handle Tote", category: "Beach Bags", department: "Accessories",
    descriptor: "A bright beach print for sunny getaways.", price: 3200, badge: "NEW IN", rating: 4.6, reviews: 8,
    image: "assets/products/hello-summer-beach-tote.jpg",
    imageAlt: "Turquoise Hello Summer beach tote with rope handles", colors: ["#40b8b4", "#f0d54e"]
  },
  {
    id: "nautical-print-tote", name: "Nautical Print Rope-Handle Tote", category: "Beach Bags", department: "Accessories",
    descriptor: "A playful sailing print for days by the water.", price: 3500, badge: "NEW IN", rating: 4.8, reviews: 9,
    image: "assets/products/nautical-print-rope-tote.jpg",
    imageAlt: "White beach tote printed with navy nautical motifs and red accents", colors: ["#f5f2e9", "#1f315a", "#b73035"]
  },
  {
    id: "navy-stripe-canvas-tote", name: "Navy Stripe Canvas Beach Tote", category: "Beach Bags", department: "Accessories",
    descriptor: "Classic navy stripes with a natural canvas base.", price: 3300, badge: "NEW IN", rating: 4.7, reviews: 8,
    image: "assets/products/navy-stripe-canvas-tote.jpg",
    imageAlt: "Navy and white striped canvas tote with rope handles and a natural base", colors: ["#202b56", "#eee9dc"]
  },
  {
    id: "genie-navy-stripe-tote", name: "Genie Navy Stripe Beach Tote", category: "Beach Bags", department: "Accessories",
    descriptor: "An easy striped carryall for beach essentials.", price: 3500, badge: "NEW IN", rating: 4.8, reviews: 10,
    image: "assets/products/genie-navy-stripe-tote.jpg",
    imageAlt: "Navy striped beach tote with rope handles and a beige canvas base", colors: ["#1e2b56", "#d1c3a9"]
  },
  {
    id: "sun-seeker-hat", name: "Sun Seeker Raffia Hat", category: "Hats & Sunglasses", department: "Accessories",
    descriptor: "Your shade, your way.", price: 2400, badge: "", rating: 4.8, reviews: 12,
    image: "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=900&q=82",
    imageAlt: "Raffia sun hat with a wide brim", colors: ["#d7bd93"]
  },
  {
    id: "sol-circle-shades", name: "Sol Circle Sunglasses", category: "Hats & Sunglasses", department: "Accessories",
    descriptor: "A little shade, a lot of attitude.", price: 1800, oldPrice: 2300, badge: "", rating: 4.6, reviews: 9,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=82",
    imageAlt: "Stylish sunglasses ready for a sunny day", colors: ["#30342c", "#9d7046"]
  }
];

const productGrid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#search-input");
const sortSelect = document.querySelector("#sort-select");
const countLabel = document.querySelector(".results-count");
const emptyState = document.querySelector(".empty-state");
const toast = document.querySelector(".toast");
const drawer = document.querySelector(".bag-drawer");
const bagItems = document.querySelector(".bag-items");
const bagCount = document.querySelector(".bag-count");
const bagSubtotal = document.querySelector(".bag-subtotal");
const categoryLinks = [...document.querySelectorAll(".category-link")];
const categoryGrid = document.querySelector("#category-grid");
const sidebarCategories = document.querySelector("#sidebar-categories");
const collectionTitle = document.querySelector("#collection-title");
const productDialog = document.querySelector("#product-dialog");
const productDetailContent = document.querySelector("#product-detail-content");
let activeCategory = "All";
let cart = [];
let favorites = new Set();
let activeDetailProduct = null;
let selectedDetailColorIndex = 0;
let toastTimer;

const WHATSAPP_NUMBER = "254716581090";
const money = (amount) => `KSh ${new Intl.NumberFormat("en-KE").format(amount)}`;

function createWhatsAppOrderUrl() {
  const items = [];
  cart.forEach((product) => {
    const item = items.find((entry) => entry.product.id === product.id
      && entry.colorIndex === product.selectedColorIndex);
    if (item) {
      item.quantity += 1;
    } else {
      items.push({ product, colorIndex: product.selectedColorIndex, quantity: 1 });
    }
  });

  const orderLines = items.map(({ product, colorIndex, quantity }) => (
    `- ${quantity} x ${product.name} (Colour option ${colorIndex + 1}): ${money(product.price * quantity)}`
  ));
  const subtotal = cart.reduce((sum, product) => sum + product.price, 0);
  const message = [
    "Hi Cape Culture! I'd like to place this order:",
    "",
    ...orderLines,
    "",
    `Subtotal: ${money(subtotal)}`,
    "Please confirm availability and delivery fees."
  ].join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function matchesCategory(product, category) {
  if (category === "All") return true;
  if (["Cover-ups", "Swimwear", "Lingerie", "Clothing", "Accessories"].includes(category)) return product.department === category;
  const children = categories.filter((item) => item.parent === category);
  if (children.length) return product.category === category || children.some((child) => product.category === child.name);
  return product.category === category;
}

function categoryCount(category) {
  return products.filter((product) => matchesCategory(product, category)).length;
}

function productForCategory(category) {
  return products.find((product) => product.category === category.name)
    || products.find((product) => categories.some((child) => child.parent === category.name && child.name === product.category));
}

function renderCategoryDirectory() {
  categoryGrid.innerHTML = categories.filter((category) => !category.parent).map((category) => {
    const product = productForCategory(category);
    const image = product ? product.image : "assets/cover-campaign.jpg";
    return `
      <button class="department-card" type="button" data-category="${category.name}">
        <span class="department-image"><img src="${image}" alt="" loading="lazy"><span class="department-arrow" aria-hidden="true">↗</span></span>
        <span class="department-name">${category.name}</span>
        <span class="department-description">${category.description}</span>
        <span class="department-count">${categoryCount(category.name)} styles</span>
      </button>
    `;
  }).join("");
}

function renderSidebar() {
  const groups = ["Clothing", "Cover-ups", "Swimwear", "Lingerie", "Accessories"];
  sidebarCategories.innerHTML = `
    <button class="sidebar-category${activeCategory === "All" ? " is-active" : ""}" type="button" data-category="All"><span>All items</span><small>${products.length}</small></button>
    ${groups.map((group) => `
      <div class="sidebar-group">
        <button class="sidebar-category sidebar-department${activeCategory === group ? " is-active" : ""}" type="button" data-category="${group}"><span>${group}</span><small>${categoryCount(group)}</small></button>
        ${categories.filter((category) => category.department === group && !category.parent).map((category) => {
          const children = categories.filter((child) => child.parent === category.name);
          return `
            <div class="sidebar-group">
              <button class="sidebar-category${activeCategory === category.name ? " is-active" : ""}" type="button" data-category="${category.name}"><span>${category.name}</span><small>${categoryCount(category.name)}</small></button>
              ${children.length ? `<div class="sidebar-subcategories">${children.map((child) => `
                <button class="sidebar-category sidebar-subcategory${activeCategory === child.name ? " is-active" : ""}" type="button" data-category="${child.name}"><span>${child.name}</span><small>${categoryCount(child.name)}</small></button>
              `).join("")}</div>` : ""}
            </div>
          `;
        }).join("")}
      </div>
    `).join("")}
  `;
}

function visibleProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = products.filter((product) => {
    const matchesSearch = !query || `${product.name} ${product.category} ${product.department} ${product.descriptor}`.toLowerCase().includes(query);
    return matchesCategory(product, activeCategory) && matchesSearch;
  });
  if (sortSelect.value === "price-low") filtered.sort((a, b) => a.price - b.price);
  if (sortSelect.value === "price-high") filtered.sort((a, b) => b.price - a.price);
  return filtered;
}

function renderProducts() {
  const visible = visibleProducts();
  countLabel.textContent = `${visible.length} ${visible.length === 1 ? "item" : "items"}`;
  emptyState.hidden = visible.length > 0;
  productGrid.hidden = visible.length === 0;
  productGrid.innerHTML = visible.map((product) => `
    <article class="product-card">
      <div class="product-image-wrap">
        <button class="product-image-trigger" type="button" data-details="${product.id}" aria-label="View details for ${product.name}">
          <img class="product-image" src="${product.image}" alt="" loading="lazy">
        </button>
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
        <button class="favorite-button${favorites.has(product.id) ? " is-favorite" : ""}" type="button" data-favorite="${product.id}" aria-label="${favorites.has(product.id) ? "Remove from" : "Add to"} favourites" aria-pressed="${favorites.has(product.id)}">♡</button>
        <button class="quick-add" type="button" data-add="${product.id}">Add to bag — ${money(product.price)}</button>
      </div>
      <div class="product-info">
        <div class="product-name-row"><button class="product-name product-details-trigger" type="button" data-details="${product.id}">${product.name}</button><span class="product-price">${money(product.price)}</span></div>
        <div class="product-meta"><span>${product.category}</span><span class="color-dots" aria-label="${product.colors.length} colours">${product.colors.map((color) => `<i class="color-dot" style="background:${color}"></i>`).join("")}</span></div>
        <div class="product-rating"><span aria-label="${product.rating} out of 5 stars">★★★★★</span><small>${product.rating} (${product.reviews})</small>${product.oldPrice ? `<del>${money(product.oldPrice)}</del>` : ""}</div>
      </div>
    </article>
  `).join("");
}

function relatedProductsFor(product) {
  const sameCategory = products.filter((item) => item.id !== product.id && item.category === product.category);
  const sameDepartment = products.filter((item) => item.id !== product.id && item.department === product.department && item.category !== product.category);
  return [...sameCategory, ...sameDepartment].slice(0, 4);
}

function renderProductDetails(product) {
  const starCount = Math.round(product.rating);
  const stars = `${"★".repeat(starCount)}${"☆".repeat(5 - starCount)}`;
  const related = relatedProductsFor(product);
  productDetailContent.innerHTML = `
    <button class="product-detail-close" type="button" data-detail-close aria-label="Close product details">×</button>
    <div class="product-detail-layout">
      <div class="product-detail-image-wrap"><img class="product-detail-image" src="${product.image}" alt="${product.imageAlt}"></div>
      <div class="product-detail-info">
        <p class="product-detail-category">${product.category}</p>
        <h2 id="product-detail-title">${product.name}</h2>
        <p class="product-detail-rating"><span class="detail-stars" aria-label="${product.rating} out of 5 stars">${stars}</span><span>${product.rating.toFixed(1)} · ${product.reviews} reviews</span></p>
        <p class="product-detail-price">${money(product.price)}${product.oldPrice ? ` <del>${money(product.oldPrice)}</del>` : ""}</p>
        <p class="product-detail-description">${product.descriptor}</p>
        <section class="product-colour-picker" aria-label="Available colours">
          <h3>Colour varieties</h3>
          <div class="product-colour-options">
            ${product.colors.map((color, index) => `
              <button class="product-colour-option${index === 0 ? " is-selected" : ""}" type="button" data-detail-color="${index}" aria-label="Select colour option ${index + 1}" aria-pressed="${index === 0}" title="Colour option ${index + 1}" style="--swatch-color:${color}"></button>
            `).join("")}
          </div>
          <p class="selected-colour-label" id="selected-colour-label">Colour option 1 selected</p>
        </section>
        <button class="button button-gold product-detail-add" type="button" data-detail-add="${product.id}">Add to bag — ${money(product.price)}</button>
        <section class="product-review-summary" aria-label="Customer reviews">
          <h3>Customer reviews</h3>
          <div class="review-summary-rating"><strong>${product.rating.toFixed(1)}</strong><span class="detail-stars" aria-hidden="true">${stars}</span></div>
          <p>Based on ${product.reviews} customer reviews</p>
        </section>
      </div>
    </div>
    <section class="related-products">
      <h3>You may also like</h3>
      <div class="related-product-grid">
        ${related.map((item) => `
          <button class="related-product" type="button" data-details="${item.id}" aria-label="View ${item.name}">
            <img src="${item.image}" alt="" loading="lazy">
            <span>${item.name}</span>
            <small>${money(item.price)}</small>
          </button>
        `).join("")}
      </div>
    </section>
  `;
}

function openProductDetails(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;
  activeDetailProduct = product;
  selectedDetailColorIndex = 0;
  renderProductDetails(product);
  if (!productDialog.open) productDialog.showModal();
  productDialog.querySelector("[data-detail-close]").focus();
}

function renderShop() {
  collectionTitle.innerHTML = activeCategory === "All"
    ? "Shop all <em>essentials.</em>"
    : activeCategory === "Cover-ups"
      ? "Bikini <em>cover-ups.</em>"
      : activeCategory === "Accessories"
        ? "Finish the <em>look.</em>"
        : `<em>${activeCategory}.</em>`;
  categoryLinks.forEach((link) => link.classList.toggle("active", link.dataset.category === activeCategory));
  renderSidebar();
  renderProducts();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

function addToBag(product, colorIndex = 0) {
  cart.push({ ...product, selectedColorIndex: colorIndex });
  renderBag();
  showToast(`${product.name} added to your bag`);
}

function renderBag() {
  const totalItems = cart.length;
  bagCount.textContent = totalItems;
  bagCount.setAttribute("aria-label", `${totalItems} ${totalItems === 1 ? "item" : "items"}`);
  document.querySelector(".drawer-count").textContent = `(${totalItems})`;
  drawer.classList.toggle("is-empty", totalItems === 0);
  bagSubtotal.textContent = money(cart.reduce((sum, product) => sum + product.price, 0));
  bagItems.innerHTML = cart.map((product, index) => `
    <div class="bag-item">
      <img src="${product.image}" alt="">
      <div class="bag-item-info"><b>${product.name}</b><span>${product.category} · Colour option ${product.selectedColorIndex + 1}</span><button class="remove-item" type="button" data-remove="${index}">Remove</button></div>
      <span class="bag-item-price">${money(product.price)}</span>
    </div>
  `).join("");
}

function setDrawerOpen(open) {
  document.body.classList.toggle("drawer-open", open);
  drawer.setAttribute("aria-hidden", String(!open));
  if (open) document.querySelector(".drawer-close").focus();
}

document.addEventListener("click", (event) => {
  const filter = event.target.closest("[data-category]");
  if (filter) {
    activeCategory = filter.dataset.category;
    renderShop();
  }
  const navFilter = event.target.closest("[data-nav-filter]");
  if (navFilter) {
    activeCategory = navFilter.dataset.navFilter;
    renderShop();
  }
});

productGrid.addEventListener("click", (event) => {
  const detailsButton = event.target.closest("[data-details]");
  const addButton = event.target.closest("[data-add]");
  const favoriteButton = event.target.closest("[data-favorite]");
  if (detailsButton) {
    openProductDetails(detailsButton.dataset.details);
    return;
  }
  if (addButton) {
    const product = products.find((item) => item.id === addButton.dataset.add);
    if (!product) return;
    addToBag(product);
  }
  if (favoriteButton) {
    const id = favoriteButton.dataset.favorite;
    favorites.has(id) ? favorites.delete(id) : favorites.add(id);
    renderProducts();
    showToast(favorites.has(id) ? "Saved to your favourites" : "Removed from your favourites");
  }
});

productDialog.addEventListener("click", (event) => {
  if (event.target === productDialog || event.target.closest("[data-detail-close]")) {
    productDialog.close();
    return;
  }
  const colorButton = event.target.closest("[data-detail-color]");
  if (colorButton && activeDetailProduct) {
    selectedDetailColorIndex = Number(colorButton.dataset.detailColor);
    productDialog.querySelectorAll("[data-detail-color]").forEach((option, index) => {
      const selected = index === selectedDetailColorIndex;
      option.classList.toggle("is-selected", selected);
      option.setAttribute("aria-pressed", String(selected));
    });
    productDialog.querySelector("#selected-colour-label").textContent = `Colour option ${selectedDetailColorIndex + 1} selected`;
    return;
  }
  const addButton = event.target.closest("[data-detail-add]");
  if (addButton && activeDetailProduct) {
    const product = activeDetailProduct;
    const colorIndex = selectedDetailColorIndex;
    productDialog.close();
    addToBag(product, colorIndex);
    return;
  }
  const relatedButton = event.target.closest("[data-details]");
  if (relatedButton) openProductDetails(relatedButton.dataset.details);
});

bagItems.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove]");
  if (!removeButton) return;
  const [removed] = cart.splice(Number(removeButton.dataset.remove), 1);
  renderBag();
  showToast(`${removed.name} removed from your bag`);
});

searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);
document.querySelector(".clear-filter").addEventListener("click", () => {
  activeCategory = "All";
  searchInput.value = "";
  sortSelect.value = "featured";
  renderShop();
});
document.querySelector(".bag-button").addEventListener("click", () => setDrawerOpen(true));
document.querySelector(".drawer-close").addEventListener("click", () => setDrawerOpen(false));
document.querySelector(".drawer-backdrop").addEventListener("click", () => setDrawerOpen(false));
document.querySelector(".continue-shopping").addEventListener("click", () => setDrawerOpen(false));
document.querySelector(".checkout-button").addEventListener("click", () => {
  window.open(createWhatsAppOrderUrl(), "_blank", "noopener,noreferrer");
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (productDialog.open) productDialog.close();
    setDrawerOpen(false);
  }
});

document.querySelector(".mobile-menu-button").addEventListener("click", (event) => {
  const nav = document.querySelector(".main-nav");
  const expanded = nav.classList.toggle("is-open");
  event.currentTarget.setAttribute("aria-expanded", String(expanded));
  event.currentTarget.setAttribute("aria-label", expanded ? "Close menu" : "Open menu");
});

document.querySelector(".search-wrap svg").addEventListener("click", () => {
  const searchWrap = document.querySelector(".search-wrap");
  if (window.matchMedia("(max-width: 760px)").matches) {
    searchWrap.classList.toggle("is-open");
    if (searchWrap.classList.contains("is-open")) searchInput.focus();
  } else {
    searchInput.focus();
  }
});

document.querySelector(".newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const emailInput = document.querySelector("#email-input");
  document.querySelector(".newsletter-message").textContent = `You're on the list, darling. Watch ${emailInput.value} for a little something.`;
  emailInput.value = "";
});

renderCategoryDirectory();
renderShop();
renderBag();
