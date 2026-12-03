/* ==========================================================================
   The White House Family Restaurant — Complete Menu & WhatsApp Booking
   ========================================================================== */

const RESTAURANT_WHATSAPP = '919502040670'; // +91 95020 40670
const RESTAURANT_NAME = 'The White House Family Restaurant';
const RESTAURANT_ADDRESS =
  'No. 1-9-1235/25/503, Shop, Postal Colony, Subedari, Hanamkonda, Warangal, Telangana 506001';
const PLUS_CODE = 'XHR3+8X Hanamkonda, Telangana';

const CATEGORY_LABELS = {
  soups: 'Soups',
  appetizers: 'Appetizers',
  tandoor: 'Tandoor & Kebabs',
  curries: 'Curries',
  rice: 'Rice & Pulaos',
  combos: 'Combos & Salads',
  breads: 'Indian Breads',
  biryani: 'Nawabis Biryani',
  beverages: 'Beverages & Waffles',
  snacks: 'Snacks & Desserts'
};

const MENU_ITEMS = [
  // ================= SOUPS (Page 1) =================
  {
    id: 'ragi-corn-soup',
    name: 'Ragi Corn Soup',
    category: 'soups',
    diet: 'veg',
    priceText: '₹99',
    badge: 'Healthy Choice',
    desc: 'Wholesome finger-millet and sweet corn soup simmered with mild herbs.'
  },
  {
    id: 'ragi-chicken-soup',
    name: 'Ragi Chicken Soup',
    category: 'soups',
    diet: 'nonveg',
    priceText: '₹129',
    badge: '',
    desc: 'Nutritious ragi broth with tender shredded chicken and cracked pepper.'
  },
  {
    id: 'mutton-bone-shorba',
    name: 'Mutton Bone Shorba',
    category: 'soups',
    diet: 'nonveg',
    priceText: '₹159',
    badge: 'Signature',
    desc: 'Slow-simmered spiced mutton bone broth infused with whole Telangana spices.'
  },
  {
    id: 'manchow-soup',
    name: 'Veg Manchow Soup / Chicken Manchow Soup',
    category: 'soups',
    diet: 'nonveg',
    priceText: '₹109 / Ask',
    badge: 'Hot & Crispy',
    desc: 'Classic Indo-Chinese garlic-pepper soup topped with crispy fried noodles (Veg ₹109).'
  },
  {
    id: 'sweet-corn-soup',
    name: 'Veg Corn Soup / Chicken Corn Soup',
    category: 'soups',
    diet: 'nonveg',
    priceText: '₹109 / Ask',
    badge: '',
    desc: 'Velvety sweet corn soup available in Vegetarian (₹109) and Chicken styles.'
  },

  // ================= APPETIZERS (Page 1) =================
  {
    id: 'veg-manchurian-dry',
    name: 'Veg Manchurian Dry',
    category: 'appetizers',
    diet: 'veg',
    priceText: '₹189',
    badge: '',
    desc: 'Crisp vegetable dumplings tossed in garlicky soy-chilli Manchurian glaze.'
  },
  {
    id: 'mokkajonna-garelu',
    name: 'Mokkajonna Garelu / Loose Corn',
    category: 'appetizers',
    diet: 'veg',
    priceText: '₹189',
    badge: 'Telangana Special',
    desc: 'Traditional crispy sweet-corn vadas or crunchy spiced loose corn kernels.'
  },
  {
    id: 'crispy-fried-babycorn-paneer',
    name: 'Crispy Fried Baby Corn / Paneer',
    category: 'appetizers',
    diet: 'veg',
    priceText: '₹229',
    badge: '',
    desc: 'Golden crisp baby corn or cottage cheese tossed with aromatic spices.'
  },
  {
    id: 'chilli-paneer-65',
    name: 'Chilli Paneer / Paneer - 65',
    category: 'appetizers',
    diet: 'veg',
    priceText: '₹229',
    badge: 'Popular',
    desc: 'Soft paneer cubes stir-fried with green chillies, peppers, or South Indian 65 spice.'
  },
  {
    id: 'paneer-babycorn-majestic',
    name: 'Paneer Majestic / Babycorn Majestic',
    category: 'appetizers',
    diet: 'veg',
    priceText: '₹249',
    badge: 'Hyderabadi Hit',
    desc: 'Hyderabadi-style spiced yogurt-tossed strips tempered with curry leaves.'
  },
  {
    id: 'chilli-mushroom-pepper-fry',
    name: 'Chilli Mushroom / Mushroom Pepper Fry',
    category: 'appetizers',
    diet: 'veg',
    priceText: '₹239',
    badge: '',
    desc: 'Fresh button mushrooms tossed in fiery chilli glaze or crushed black pepper.'
  },
  {
    id: 'ellipaya-karam-veg-egg',
    name: 'Ellipaya Karam Guddu / Paneer / Babycorn',
    category: 'appetizers',
    diet: 'veg',
    priceText: '₹249',
    badge: 'Garlic Karam',
    desc: 'Roasted with signature fiery Telangana garlic-red chilli karam podi.'
  },
  {
    id: 'crunchy-fried-paneer-sticks',
    name: 'Crunchy Fried Paneer Sticks',
    category: 'appetizers',
    diet: 'veg',
    priceText: '₹249',
    badge: 'Kids Favorite',
    desc: 'Crisp golden crumb-coated paneer fingers served hot.'
  },
  {
    id: 'veg-garlic-cheese-balls',
    name: 'Veg Garlic Cheese Balls',
    category: 'appetizers',
    diet: 'veg',
    priceText: '₹199',
    badge: '',
    desc: 'Crispy herb-garlic bites with a molten cheese center.'
  },
  {
    id: 'kodi-guddu-miryala-fry',
    name: 'Kodi Guddu Miryala Fry',
    category: 'appetizers',
    diet: 'nonveg',
    priceText: '₹199',
    badge: '',
    desc: 'Pan-tossed boiled eggs finished with freshly cracked black pepper and curry leaves.'
  },
  {
    id: 'ellipaya-karam-kodi-royyalu',
    name: 'Ellipaya Karam Kodi / Royyalu',
    category: 'appetizers',
    diet: 'nonveg',
    priceText: '₹249 / ₹299',
    badge: 'House Hit',
    desc: 'Chicken (₹249) or Prawns (₹299) tossed in bold roasted garlic-chilli karam.'
  },
  {
    id: 'golichina-kodi-mamsam',
    name: 'Golichina Kodi / Mamsam',
    category: 'appetizers',
    diet: 'nonveg',
    priceText: '₹249 / ₹349',
    badge: 'Telangana Style',
    desc: 'Traditional slow-fried Telangana dry Chicken (₹249) or Mutton (₹349).'
  },
  {
    id: 'chicken-lolipops-drumsticks-wings',
    name: 'Chicken Lolipops / Drumsticks / Wings',
    category: 'appetizers',
    diet: 'nonveg',
    priceText: '₹299',
    badge: 'Crowd Favorite',
    desc: 'Juicy crisp-fried chicken lollipops, drumsticks, or spiced wings.'
  },
  {
    id: 'miryala-kodi-kaju-kodi',
    name: 'Miryala Kodi / Kaju Kodi',
    category: 'appetizers',
    diet: 'nonveg',
    priceText: '₹289',
    badge: '',
    desc: 'Black-pepper roasted chicken or rich cashew-tossed boneless chicken fry.'
  },
  {
    id: 'chilli-chicken-65',
    name: 'Chilli Chicken / Chicken - 65',
    category: 'appetizers',
    diet: 'nonveg',
    priceText: '₹249',
    badge: 'Bestseller',
    desc: 'Classic Chilli Chicken or crispy curry-leaf tempered Chicken 65.'
  },
  {
    id: 'chicken-majestic-dragon',
    name: 'Chicken Majestic / Dragon Chicken',
    category: 'appetizers',
    diet: 'nonveg',
    priceText: '₹289',
    badge: '',
    desc: 'Tender chicken strips in creamy spiced yogurt glaze or sweet-spicy dragon sauce.'
  },
  {
    id: 'basket-crunchy-fried-chicken',
    name: 'Basket Chicken Dry / Crunchy Fried Chicken',
    category: 'appetizers',
    diet: 'nonveg',
    priceText: '₹299',
    badge: '',
    desc: 'Crispy seasoned chicken bites served golden and crunchy.'
  },
  {
    id: 'ulavacharu-kodi-mamsam-vepudu',
    name: 'Ulavacharu Kodi / Mamsam Vepudu',
    category: 'appetizers',
    diet: 'nonveg',
    priceText: '₹299 / ₹399',
    badge: 'Signature',
    desc: 'Horse-gram reduction infused Chicken (₹299) or Mutton (₹399) dry roast.'
  },
  {
    id: 'miryala-mamsam-kheema-balls',
    name: 'Miryala Mamsam / Mamsam Kheema Balls',
    category: 'appetizers',
    diet: 'nonveg',
    priceText: '₹399',
    badge: '',
    desc: 'Peppery mutton fry or spiced minced mutton kheema meatballs.'
  },
  {
    id: 'royyala-vepudu-loose-prawns',
    name: 'Royyala Vepudu / Loose Prawns',
    category: 'appetizers',
    diet: 'nonveg',
    priceText: '₹349',
    badge: 'Seafood',
    desc: 'Crispy golden loose prawns or spicy Andhra-style prawn roast.'
  },
  {
    id: 'apollo-methi-fish-roast',
    name: 'Apollo Fish / Methi Fish Fry / Fish Roast',
    category: 'appetizers',
    diet: 'nonveg',
    priceText: '₹329',
    badge: 'Bestseller',
    desc: 'Boneless fish fillets in Hyderabadi Apollo spice, fenugreek fry, or pan roast.'
  },

  // ================= TANDOOR & KEBABS (Page 2) =================
  {
    id: 'paneer-tikka',
    name: 'Paneer Tikka',
    category: 'tandoor',
    diet: 'veg',
    priceText: 'As per menu',
    badge: 'Charcoal Tandoor',
    desc: 'Smoky tandoor-charred cottage cheese skewers marinated in spiced yogurt.'
  },
  {
    id: 'chicken-tikka-banjara',
    name: 'Chicken Tikka / Banjara Kebab',
    category: 'tandoor',
    diet: 'nonveg',
    priceText: 'As per menu',
    badge: 'Charcoal Tandoor',
    desc: 'Boneless chicken marinated in classic red tikka or herb-rich Banjara masala.'
  },
  {
    id: 'lemon-chicken-kebab',
    name: 'Lemon Chicken Kebab',
    category: 'tandoor',
    diet: 'nonveg',
    priceText: 'As per menu',
    badge: '',
    desc: 'Zesty citrus, black-pepper, and coriander marinated tandoori chicken kebabs.'
  },
  {
    id: 'tangidi-kebab-2pcs',
    name: 'Tangidi Kebab (2 Pcs)',
    category: 'tandoor',
    diet: 'nonveg',
    priceText: 'As per menu',
    badge: '',
    desc: 'Succulent charcoal-grilled chicken drumsticks with aromatic royal spices.'
  },
  {
    id: 'tandoori-chicken-2pcs',
    name: 'Tandoori Chicken (2 Pcs)',
    category: 'tandoor',
    diet: 'nonveg',
    priceText: 'As per menu',
    badge: 'Classic',
    desc: 'Traditional clay-oven roasted chicken served with mint chutney and onion rings.'
  },
  {
    id: 'tandoori-wings-3pcs',
    name: 'Tandoori Wings (3 Pcs)',
    category: 'tandoor',
    diet: 'nonveg',
    priceText: 'As per menu',
    badge: '',
    desc: 'Smoky spiced chicken wings roasted crisp in the charcoal tandoor.'
  },

  // ================= CURRIES (Page 2) =================
  {
    id: 'pappu-dal-tadka',
    name: 'Palakura / Gongura Pappu / Dal Tadka',
    category: 'curries',
    diet: 'veg',
    priceText: '₹189',
    badge: 'Homestyle',
    desc: 'Comforting leafy lentil dal or tempered yellow Dal Tadka.'
  },
  {
    id: 'mixed-veg-kadai-veg',
    name: 'Mixed Veg Curry / Kadai Veg',
    category: 'curries',
    diet: 'veg',
    priceText: '₹199',
    badge: '',
    desc: 'Seasonal garden vegetables cooked in rich spiced curry or kadai masala.'
  },
  {
    id: 'kaju-kaju-paneer-masala',
    name: 'Kaju Masala / Kaju Paneer Masala',
    category: 'curries',
    diet: 'veg',
    priceText: '₹229',
    badge: 'Rich & Creamy',
    desc: 'Roasted cashews simmered in velvety tomato-cashew gravy with or without paneer.'
  },
  {
    id: 'kadai-paneer-butter-masala',
    name: 'Kadai Paneer / Paneer Butter Masala',
    category: 'curries',
    diet: 'veg',
    priceText: '₹229',
    badge: 'Veg Classic',
    desc: 'Cottage cheese cubes in bell-pepper kadai gravy or creamy butter makhani sauce.'
  },
  {
    id: 'babycorn-mushroom-masala',
    name: 'Babycorn Mushroom Masala',
    category: 'curries',
    diet: 'veg',
    priceText: '₹229',
    badge: '',
    desc: 'Tender baby corn and button mushrooms in aromatic onion-tomato masala.'
  },
  {
    id: 'capsicum-masala',
    name: 'Green / Corn Capsicum Masala',
    category: 'curries',
    diet: 'veg',
    priceText: '₹219',
    badge: '',
    desc: 'Crisp bell peppers cooked in a flavorful roasted-spice curry.'
  },
  {
    id: 'omelette',
    name: 'Omelette',
    category: 'curries',
    diet: 'nonveg',
    priceText: '₹89',
    badge: '',
    desc: 'Fluffy masala omelette folded with onions, green chillies, and coriander.'
  },
  {
    id: 'egg-bhurji',
    name: 'Egg Bhurji',
    category: 'curries',
    diet: 'nonveg',
    priceText: '₹129',
    badge: '',
    desc: 'Indian-style spiced scrambled eggs cooked with onions and tomatoes.'
  },
  {
    id: 'ulavacharu-guddu-egg-masala',
    name: 'Ulavacharu Guddu Kura / Egg Masala',
    category: 'curries',
    diet: 'nonveg',
    priceText: '₹189',
    badge: '',
    desc: 'Boiled eggs simmered in signature Ulavacharu gravy or rich Egg Masala.'
  },
  {
    id: 'telangana-pachi-mirchi-kodi-kura',
    name: 'Telangana Kodi Kura / Pachi Mirchi Kodi Kura',
    category: 'curries',
    diet: 'nonveg',
    priceText: '₹249',
    badge: 'Regional Favorite',
    desc: 'Fiery Telangana chicken curry or vibrant green-chilli Kodi Kura.'
  },
  {
    id: 'gongura-kaju-kodi-kura',
    name: 'Gongura Kodi Kura / Kaju Kodi Kura',
    category: 'curries',
    diet: 'nonveg',
    priceText: '₹299',
    badge: '',
    desc: 'Tangy sorrel-leaf chicken curry or rich cashew chicken curry.'
  },
  {
    id: 'butter-kadai-chicken',
    name: 'Butter Chicken / Kadai Chicken',
    category: 'curries',
    diet: 'nonveg',
    priceText: '₹289',
    badge: 'Family Classic',
    desc: 'Silky makhani Butter Chicken or smoky bell-pepper Kadai Chicken.'
  },
  {
    id: 'natu-kodi-iguru-pulusu',
    name: 'Natu Kodi Iguru / Natu Kodi Pulusu',
    category: 'curries',
    diet: 'nonveg',
    priceText: '₹329',
    badge: 'Country Chicken',
    desc: 'Authentic country chicken slow-cooked in thick Iguru or tangy Pulusu.'
  },
  {
    id: 'mutton-curry-gongura-mutton',
    name: 'Natu Mutton Curry / Gongura Mutton',
    category: 'curries',
    diet: 'nonveg',
    priceText: '₹399',
    badge: 'Signature',
    desc: 'Tender mutton simmered in traditional masala or tangy gongura leaves.'
  },
  {
    id: 'ulavacharu-mamsam-mutton-masala',
    name: 'Ulavacharu Mamsam Kura / Mutton Masala',
    category: 'curries',
    diet: 'nonveg',
    priceText: '₹399',
    badge: '',
    desc: 'Rich Ulavacharu-infused mutton curry or classic spiced Mutton Masala.'
  },
  {
    id: 'royyala-iguru-kura',
    name: 'Royyala Iguru / Royyala Kura',
    category: 'curries',
    diet: 'nonveg',
    priceText: '₹349',
    badge: 'Seafood',
    desc: 'Coastal-style spicy prawn Iguru or homestyle prawn curry.'
  },
  {
    id: 'nellore-chepala-pulusu',
    name: 'Nellore Chepala Pulusu',
    category: 'curries',
    diet: 'nonveg',
    priceText: '₹329',
    badge: 'Regional Hit',
    desc: 'Tangy tamarind-spiced Nellore fish curry infused with mango/fenugreek notes.'
  },

  // ================= RICE, PULAOS & FRIED RICE (Page 3) =================
  {
    id: 'ragi-sangati',
    name: 'Ragi Sangati',
    category: 'rice',
    diet: 'veg',
    priceText: 'As per menu',
    badge: 'Traditional',
    desc: 'Nutritious steamed ragi & rice balls — ideal pairing with Natu Kodi Pulusu.'
  },
  {
    id: 'plain-rice',
    name: 'Plain Rice',
    category: 'rice',
    diet: 'veg',
    priceText: 'As per menu',
    badge: '',
    desc: 'Steamed fluffy white rice.'
  },
  {
    id: 'curd-rice',
    name: 'Curd Rice',
    category: 'rice',
    diet: 'veg',
    priceText: 'As per menu',
    badge: '',
    desc: 'Cooling yogurt rice tempered with mustard seeds, curry leaves, and chillies.'
  },
  {
    id: 'bhagara-rice',
    name: 'Bhagara Rice',
    category: 'rice',
    diet: 'veg',
    priceText: 'As per menu',
    badge: 'Telangana Classic',
    desc: 'Fragrant Telangana whole-spice tempered rice.'
  },
  {
    id: 'jeera-rice',
    name: 'Jeera Rice',
    category: 'rice',
    diet: 'veg',
    priceText: 'As per menu',
    badge: '',
    desc: 'Aromatic basmati rice tossed with toasted cumin seeds and ghee.'
  },
  {
    id: 'biryani-rice',
    name: 'Biryani Rice',
    category: 'rice',
    diet: 'veg',
    priceText: 'As per menu',
    badge: '',
    desc: 'Flavorful spiced dum biryani rice served with salan and raita.'
  },
  {
    id: 'veg-fried-rice-noodles',
    name: 'Veg Fried Rice / Veg Soft Noodles',
    category: 'rice',
    diet: 'veg',
    priceText: 'As per menu',
    badge: '',
    desc: 'Wok-tossed vegetable fried rice or soft noodles.'
  },
  {
    id: 'tadka-garlic-veg-fried-rice',
    name: 'Tadka Veg Fried Rice / Garlic Fried Rice',
    category: 'rice',
    diet: 'veg',
    priceText: 'As per menu',
    badge: '',
    desc: 'Aromatic tempered or burnt-garlic vegetable fried rice.'
  },
  {
    id: 'paneer-mixed-veg-fried-rice',
    name: 'Paneer Fried Rice / Mixed Veg Fried Rice',
    category: 'rice',
    diet: 'veg',
    priceText: 'As per menu',
    badge: '',
    desc: 'Hearty fried rice loaded with paneer cubes or assorted vegetables.'
  },
  {
    id: 'spl-paneer-fried-rice',
    name: 'Spl. Paneer Fried Rice',
    category: 'rice',
    diet: 'veg',
    priceText: 'As per menu',
    badge: '',
    desc: 'Chef-special spiced paneer fried rice.'
  },
  {
    id: 'veg-corn-pulao',
    name: 'Veg Pulao / Corn Pulao',
    category: 'rice',
    diet: 'veg',
    priceText: 'As per menu',
    badge: '',
    desc: 'Fragrant vegetable or sweet-corn pulao.'
  },
  {
    id: 'paneer-mushroom-pulao',
    name: 'Paneer Pulao / Mushroom Pulao',
    category: 'rice',
    diet: 'veg',
    priceText: 'As per menu',
    badge: '',
    desc: 'Spiced basmati pulao cooked with tender paneer or mushrooms.'
  },
  {
    id: 'ulavacharu-veg-pulao',
    name: 'UlavaCharu Veg Pulao',
    category: 'rice',
    diet: 'veg',
    priceText: 'As per menu',
    badge: 'Signature',
    desc: 'Rich horse-gram UlavaCharu spiced vegetarian pulao.'
  },
  {
    id: 'egg-fried-rice-noodles',
    name: 'Egg Fried Rice / Egg Soft Noodles',
    category: 'rice',
    diet: 'nonveg',
    priceText: 'As per menu',
    badge: '',
    desc: 'Wok-tossed scrambled egg fried rice or soft noodles.'
  },
  {
    id: 'tadka-garlic-egg-fried-rice',
    name: 'Tadka Egg Fried Rice / Garlic Egg Fried Rice',
    category: 'rice',
    diet: 'nonveg',
    priceText: 'As per menu',
    badge: '',
    desc: 'Savory tadka or roasted-garlic egg fried rice.'
  },
  {
    id: 'guddu-pulao',
    name: 'Guddu Pulao',
    category: 'rice',
    diet: 'nonveg',
    priceText: 'As per menu',
    badge: '',
    desc: 'Spiced regional egg pulao.'
  },
  {
    id: 'kodi-pulao',
    name: 'Kodi Pulao',
    category: 'rice',
    diet: 'nonveg',
    priceText: 'As per menu',
    badge: 'Popular',
    desc: 'Traditional Telugu-style spiced chicken pulao.'
  },
  {
    id: 'gongura-pachi-mirchi-kodi-pulao',
    name: 'Gongura Kodi Pulao / Pachi Mirchi Kodi Pulao',
    category: 'rice',
    diet: 'nonveg',
    priceText: 'As per menu',
    badge: 'Telangana Special',
    desc: 'Tangy gongura or spicy green-chilli chicken pulao.'
  },
  {
    id: 'ulavacharu-kodi-pulao',
    name: 'UlavaCharu Kodi Pulao',
    category: 'rice',
    diet: 'nonveg',
    priceText: 'As per menu',
    badge: '',
    desc: 'Aromatic chicken pulao enriched with UlavaCharu.'
  },
  {
    id: 'gongura-pachi-mirchi-mamsam-pulao',
    name: 'Gongura Mamsam Pulao / Pachi Mirchi Mamsam Pulao',
    category: 'rice',
    diet: 'nonveg',
    priceText: 'As per menu',
    badge: '',
    desc: 'Succulent mutton pulao flavored with gongura or green chilli paste.'
  },
  {
    id: 'ulavacharu-mamsam-pulao',
    name: 'UlavaCharu Mamsam Pulao',
    category: 'rice',
    diet: 'nonveg',
    priceText: 'As per menu',
    badge: 'Signature',
    desc: 'Tender mutton pulao layered with authentic UlavaCharu reduction.'
  },
  {
    id: 'chepala-royyala-pulao',
    name: 'Chepala Pulao / Royyala Pulao',
    category: 'rice',
    diet: 'nonveg',
    priceText: 'As per menu',
    badge: 'Seafood',
    desc: 'Fragrant coastal spiced fish pulao or prawn pulao.'
  },
  {
    id: 'chicken-fried-rice-noodles',
    name: 'Chicken Fried Rice / Chicken Soft Noodles',
    category: 'rice',
    diet: 'nonveg',
    priceText: 'As per menu',
    badge: '',
    desc: 'High-flame wok-tossed chicken fried rice or soft noodles.'
  },
  {
    id: 'tadka-garlic-chicken-fried-rice',
    name: 'Tadka Chi. Fried Rice / Garlic Chi. Fried Rice',
    category: 'rice',
    diet: 'nonveg',
    priceText: 'As per menu',
    badge: '',
    desc: 'Zesty tadka or roasted-garlic chicken fried rice.'
  },

  // ================= COMBOS & SALADS (Page 4) =================
  {
    id: 'puri-natu-kodi-mutton-combo',
    name: 'Puri With Natu Kodi / Mutton Kura',
    category: 'combos',
    diet: 'nonveg',
    priceText: '₹299 / ₹349',
    badge: 'Telangana Combo',
    desc: 'Fluffy golden puris paired with Natu Kodi (₹299) or Mutton Kura (₹349).'
  },
  {
    id: 'chitti-gara-natu-kodi-mutton',
    name: 'Chitti Gara With Natu Kodi / Mutton Kura',
    category: 'combos',
    diet: 'nonveg',
    priceText: '₹299 / ₹349',
    badge: 'Festival Special',
    desc: 'Crispy mini vadas (Chitti Garelu) served with Natu Kodi (₹299) or Mutton Kura (₹349).'
  },
  {
    id: 'paratha-natu-kodi-mutton',
    name: 'Paratha With Natu Kodi / Mutton Kura',
    category: 'combos',
    diet: 'nonveg',
    priceText: '₹299 / ₹349',
    badge: '',
    desc: 'Flaky parathas served with Natu Kodi (₹299) or Mutton Kura (₹349).'
  },
  {
    id: 'puri-paratha-paneer-butter-masala',
    name: 'Puri / Paratha with Paneer Butter Masala',
    category: 'combos',
    diet: 'veg',
    priceText: '₹249',
    badge: 'Veg Combo',
    desc: 'Hot puris or parathas paired with rich Paneer Butter Masala.'
  },
  {
    id: 'ragi-sangati-natu-kodi-mutton',
    name: 'Ragi Sangati With Natu Kodi / Mutton Kura',
    category: 'combos',
    diet: 'nonveg',
    priceText: '₹299 / ₹349',
    badge: 'Bestseller',
    desc: 'Traditional Ragi Sangati served with Natu Kodi (₹299) or Mutton Kura (₹349).'
  },
  {
    id: 'bhagara-rice-combo',
    name: 'Bhagara Rice with Paneer / Kodi / Mutton Kura',
    category: 'combos',
    diet: 'nonveg',
    priceText: '₹249 / ₹289+',
    badge: 'Meal Bowl',
    desc: 'Fragrant Bhagara Rice paired with Paneer (₹249), Chicken (₹289), or Mutton Kura.'
  },
  {
    id: 'fried-rice-combo',
    name: 'Fried Rice With Paneer / Kodi / Mutton Kura',
    category: 'combos',
    diet: 'nonveg',
    priceText: '₹249 / ₹289+',
    badge: 'Meal Bowl',
    desc: 'Wok-tossed fried rice paired with Paneer (₹249), Chicken (₹289), or Mutton Kura.'
  },
  {
    id: 'peanut-corn-chaat',
    name: 'Peanut Corn Chaat',
    category: 'combos',
    diet: 'veg',
    priceText: '₹99',
    badge: 'Salad / Chaat',
    desc: 'Crunchy roasted peanuts and sweet corn tossed with lemon, onions, and chaat masala.'
  },
  {
    id: 'tossed-salad',
    name: 'Tossed Salad (Veg / Chicken)',
    category: 'combos',
    diet: 'veg',
    priceText: '₹99 / ₹149',
    badge: 'Fresh Salad',
    desc: 'Crisp garden vegetables tossed in light dressing — Veg (₹99) or Chicken (₹149).'
  },
  {
    id: 'sprouts-salad',
    name: 'Sprouts Salad',
    category: 'combos',
    diet: 'veg',
    priceText: '₹99',
    badge: 'Healthy',
    desc: 'Protein-rich sprouted lentils with fresh veggies, herbs, and lime.'
  },
  {
    id: 'creamy-salad',
    name: 'Creamy Salad (Veg / Egg / Chicken)',
    category: 'combos',
    diet: 'veg',
    priceText: '₹99 / ₹119 / ₹169',
    badge: 'Fresh Salad',
    desc: 'Chilled creamy pasta & vegetable salad — Veg (₹99), Egg (₹119), or Chicken (₹169).'
  },

  // ================= INDIAN BREADS (Page 4) =================
  {
    id: 'phulka-butter-phulka',
    name: 'Phulka / Butter Phulka',
    category: 'breads',
    diet: 'veg',
    priceText: 'As per menu',
    badge: '',
    desc: 'Soft whole-wheat puffed phulkas, plain or brushed with butter.'
  },
  {
    id: 'roti-butter-roti',
    name: 'Roti / Butter Roti',
    category: 'breads',
    diet: 'veg',
    priceText: 'As per menu',
    badge: '',
    desc: 'Charcoal-baked tandoori roti, plain or glazed with butter.'
  },
  {
    id: 'naan-butter-naan',
    name: 'Naan / Butter Naan',
    category: 'breads',
    diet: 'veg',
    priceText: 'As per menu',
    badge: 'Fresh Tandoor',
    desc: 'Pillowy clay-oven baked naan finished with melted butter.'
  },
  {
    id: 'garlic-methi-naan',
    name: 'Garlic Naan / Methi Naan',
    category: 'breads',
    diet: 'veg',
    priceText: 'As per menu',
    badge: '',
    desc: 'Tandoori naan topped with roasted garlic or aromatic fenugreek leaves.'
  },
  {
    id: 'kheema-naan',
    name: 'Kheema Naan',
    category: 'breads',
    diet: 'nonveg',
    priceText: 'As per menu',
    badge: 'Stuffed',
    desc: 'Tandoori naan generously stuffed with spiced minced mutton kheema.'
  },
  {
    id: 'paneer-stuffed-kulcha',
    name: 'Paneer Kulcha / Stuffed Kulcha',
    category: 'breads',
    diet: 'veg',
    priceText: 'As per menu',
    badge: '',
    desc: 'Soft tandoori kulcha stuffed with spiced paneer or mixed veggies.'
  },
  {
    id: 'stuffed-methi-paratha',
    name: 'Stuffed Paratha / Methi Paratha',
    category: 'breads',
    diet: 'veg',
    priceText: 'As per menu',
    badge: '',
    desc: 'Golden layered parathas with savory stuffing or fresh methi.'
  },

  // ================= NAWABIS BIRYANI (Page 5) =================
  {
    id: 'mixed-veg-biryani',
    name: 'Mixed Veg Biryani',
    category: 'biryani',
    diet: 'veg',
    priceText: 'S ₹149 · L ₹249 · Fam ₹449',
    badge: 'Veg',
    desc: 'Long-grain basmati dum biryani cooked with garden vegetables and aromatic spices.'
  },
  {
    id: 'paneer-biryani',
    name: 'Paneer Biryani',
    category: 'biryani',
    diet: 'veg',
    priceText: 'S ₹159 · L ₹259 · Fam ₹469',
    badge: 'Veg Favorite',
    desc: 'Spiced cottage cheese cubes layered in fragrant saffron dum rice.'
  },
  {
    id: 'kaju-paneer-biryani',
    name: 'Kaju Paneer Biryani',
    category: 'biryani',
    diet: 'veg',
    priceText: 'S ₹169 · L ₹259 · Fam ₹499',
    badge: '',
    desc: 'Roasted cashews and soft paneer folded into royal Nawabi dum biryani.'
  },
  {
    id: 'ulavacharu-paneer-biryani',
    name: 'UlavaCharu Paneer Biryani',
    category: 'biryani',
    diet: 'veg',
    priceText: 'S ₹179 · L ₹269 · Fam ₹499',
    badge: 'Regional Special',
    desc: 'Paneer dum biryani infused with rich Telangana UlavaCharu flavor.'
  },
  {
    id: 'egg-biryani',
    name: 'Egg Biryani',
    category: 'biryani',
    diet: 'nonveg',
    priceText: 'S ₹169 · L ₹279 · Fam ₹499',
    badge: '',
    desc: 'Spiced boiled eggs layered with aromatic dum biryani rice, salan & raita.'
  },
  {
    id: 'chicken-dum-biryani',
    name: 'Chicken Dum Biryani',
    category: 'biryani',
    diet: 'nonveg',
    priceText: 'S ₹179 · L ₹289 · Fam ₹599',
    badge: 'Bestseller',
    desc: 'Classic slow-sealed Nawabi Chicken Dum Biryani with caramelized onions and mint.'
  },
  {
    id: 'boneless-chicken-biryani',
    name: 'Boneless Chicken Biryani',
    category: 'biryani',
    diet: 'nonveg',
    priceText: 'S ₹199 · L ₹319 · Fam ₹649',
    badge: 'Popular',
    desc: 'Tender boneless chicken chunks layered in spiced basmati biryani.'
  },
  {
    id: 'fried-chicken-biryani',
    name: 'Fried Chicken Biryani',
    category: 'biryani',
    diet: 'nonveg',
    priceText: 'S ₹179 · L ₹289 · Fam ₹599',
    badge: '',
    desc: 'Fragrant biryani rice topped with crisp, spiced fry-piece chicken.'
  },
  {
    id: 'tangidi-chicken-biryani',
    name: 'Tangidi Chicken Biryani',
    category: 'biryani',
    diet: 'nonveg',
    priceText: 'S ₹179 · L ₹299 · Fam ₹599',
    badge: '',
    desc: 'Dum biryani served with smoky tandoor-roasted chicken drumsticks.'
  },
  {
    id: 'mutton-biryani',
    name: 'Mutton Biryani',
    category: 'biryani',
    diet: 'nonveg',
    priceText: 'S ₹249 · L ₹399 · Fam ₹749',
    badge: 'Signature',
    desc: 'Succulent bone-in mutton slow-cooked with saffron and royal spices.'
  },
  {
    id: 'boneless-mutton-biryani',
    name: 'Boneless Mutton Biryani',
    category: 'biryani',
    diet: 'nonveg',
    priceText: 'S ₹269 · L ₹449 · Fam ₹799',
    badge: '',
    desc: 'Melt-in-mouth boneless mutton morsels layered with aged basmati.'
  },
  {
    id: 'ulavacharu-mutton-biryani',
    name: 'UlavaCharu Mutton Biryani',
    category: 'biryani',
    diet: 'nonveg',
    priceText: 'S ₹269 · L ₹449 · Fam ₹799',
    badge: 'Chef Special',
    desc: 'Rich UlavaCharu reduction blended with tender mutton dum biryani.'
  },
  {
    id: 'fish-prawns-biryani',
    name: 'Fish / Prawns Biryani',
    category: 'biryani',
    diet: 'nonveg',
    priceText: 'S ₹249 · L ₹399 · Fam ₹749',
    badge: 'Seafood',
    desc: 'Coastal spiced fish or prawns layered in fragrant biryani rice.'
  },
  {
    id: 'nalli-ghosh-biryani',
    name: 'Nalli Ghosh Biryani',
    category: 'biryani',
    diet: 'nonveg',
    priceText: 'S ₹299 · L ₹499 · Fam ₹999',
    badge: 'Royal Feast',
    desc: 'Slow-braised lamb shanks crowned over rich saffron Nawabi biryani.'
  },
  {
    id: 'mutton-kheema-biryani',
    name: 'Mutton Kheema Biryani',
    category: 'biryani',
    diet: 'nonveg',
    priceText: 'S ₹269 · L ₹449 · Fam ₹799',
    badge: '',
    desc: 'Aromatic minced mutton kheema layered throughout fragrant basmati rice.'
  },
  {
    id: 'mla-potlam-biryani',
    name: 'MLA Potlam Biryani',
    category: 'biryani',
    diet: 'nonveg',
    priceText: '₹499',
    badge: 'Specialty',
    desc: 'Rich royal biryani wrapped inside a delicate golden egg-omelette parcel.'
  },
  {
    id: 'gongura-chicken-biryani',
    name: 'Gongura Chicken Biryani',
    category: 'biryani',
    diet: 'nonveg',
    priceText: '₹329',
    badge: '',
    desc: 'Zesty sorrel-leaf Gongura chicken tossed with dum biryani rice.'
  },
  {
    id: 'gongura-mutton-biryani',
    name: 'Gongura Mutton Biryani',
    category: 'biryani',
    diet: 'nonveg',
    priceText: '₹449',
    badge: '',
    desc: 'Tangy gongura mutton paired with spiced basmati biryani.'
  },
  {
    id: 'chicken-65-lollipop-biryani',
    name: 'Chicken 65 Biryani / Lollipop Biryani',
    category: 'biryani',
    diet: 'nonveg',
    priceText: '₹329',
    badge: 'Crowd Favorite',
    desc: 'Crispy Chicken 65 or Chicken Lollipops served atop aromatic biryani rice.'
  },
  {
    id: 'chicken-manchurian-biryani',
    name: 'Chicken Manchurian Biryani',
    category: 'biryani',
    diet: 'nonveg',
    priceText: '₹329',
    badge: '',
    desc: 'Fusion favorite combining savoury Chicken Manchurian with spiced biryani.'
  },
  {
    id: 'pot-biryani-chicken-mutton',
    name: 'Pot Biryani (Chicken / Mutton)',
    category: 'biryani',
    diet: 'nonveg',
    priceText: '₹329 / ₹449',
    badge: 'Clay Pot Dum',
    desc: 'Sealed clay-pot dum biryani — Chicken (₹329) or Mutton (₹449).'
  },

  // ================= BEVERAGES & WAFFLE SPREADS (Page 6) =================
  {
    id: 'seasonal-fresh-juice',
    name: 'Seasonal Fresh Juice',
    category: 'beverages',
    diet: 'veg',
    priceText: '₹59',
    badge: '',
    desc: 'Chilled freshly pressed seasonal fruit juice.'
  },
  {
    id: 'imported-fruit-juices',
    name: 'Imported Fruit Juices',
    category: 'beverages',
    diet: 'veg',
    priceText: '₹99',
    badge: '',
    desc: 'Refreshing exotic imported fruit juices.'
  },
  {
    id: 'mojitos',
    name: 'Mojitos',
    category: 'beverages',
    diet: 'veg',
    priceText: '₹99',
    badge: 'Cooler',
    desc: 'Sparkling mint-lime refresher served over crushed ice.'
  },
  {
    id: 'mocktails',
    name: 'Mocktails (Blue Lagoon, Shirley Temple, Mango Twist)',
    category: 'beverages',
    diet: 'veg',
    priceText: '₹89',
    badge: '',
    desc: 'Vibrant chilled mocktails crafted for family dining.'
  },
  {
    id: 'milk-thick-shakes',
    name: 'Milk Shakes / Thick Shakes',
    category: 'beverages',
    diet: 'veg',
    priceText: '₹99 / ₹129',
    badge: 'Popular',
    desc: 'Oreo, Kitkat, Black Currant, ButterScotch, or Chocolate.'
  },
  {
    id: 'spl-thick-shakes',
    name: 'Spl. Thick Shakes',
    category: 'beverages',
    diet: 'veg',
    priceText: '₹149',
    badge: 'Signature Shakes',
    desc: 'Dry Fruit, Nutella, Brownie, Ferrero, Belgium Dark Chocolate, Kulfi, Red Velvet, Banana Nuts, Nutella Nuts.'
  },
  {
    id: 'fresh-lemon-soda-water',
    name: 'Fresh Lemon Soda / Water',
    category: 'beverages',
    diet: 'veg',
    priceText: '₹49',
    badge: '',
    desc: 'Freshly squeezed sweet or salted lemon soda/water.'
  },
  {
    id: 'soft-drinks-300ml',
    name: 'Soft Drinks (300ml)',
    category: 'beverages',
    diet: 'veg',
    priceText: '₹49',
    badge: '',
    desc: 'Thums Up, Sprite, Maaza, Pulpy Orange, or Mountain Dew.'
  },
  {
    id: 'goli-soda',
    name: 'Goli Soda (Flavoured)',
    category: 'beverages',
    diet: 'veg',
    priceText: '₹69',
    badge: '',
    desc: 'Classic fizzy flavoured goli soda.'
  },
  {
    id: 'shikanji-punjabi',
    name: 'Shikanji - Punjabi Style',
    category: 'beverages',
    diet: 'veg',
    priceText: '₹69',
    badge: '',
    desc: 'Spiced Punjabi-style tangy lemon cooler.'
  },
  {
    id: 'water-bottle',
    name: 'Water Bottle',
    category: 'beverages',
    diet: 'veg',
    priceText: '₹30',
    badge: '',
    desc: 'Packaged mineral drinking water.'
  },
  {
    id: 'waffle-spreads',
    name: 'Waffle Spreads (Orange / Dark / White / Milk Chocolate)',
    category: 'beverages',
    diet: 'veg',
    priceText: 'As per menu',
    badge: 'Waffles',
    desc: 'Crisp warm Belgian waffles drizzled with your choice of chocolate spread.'
  },
  {
    id: 'redvelvet-waffles',
    name: 'Redvelvet Waffles (Orange / Dark / White / Milk Chocolate)',
    category: 'beverages',
    diet: 'veg',
    priceText: 'As per menu',
    badge: 'Waffles',
    desc: 'Rich red velvet waffle topped with signature chocolate spreads.'
  },
  {
    id: 'waffle-addon-icecream',
    name: 'Addon Ice Cream (for Waffles)',
    category: 'beverages',
    diet: 'veg',
    priceText: 'As per menu',
    badge: 'Addon',
    desc: 'Scoop of creamy ice cream added on top of warm waffles.'
  },

  // ================= SANDWICHES, MAGGIE, FRIES & DESSERTS (Pages 6 & 7) =================
  {
    id: 'veg-grilled-sandwich',
    name: 'Veg Grilled Sandwich',
    category: 'snacks',
    diet: 'veg',
    priceText: '₹69',
    badge: 'Grilled Sandwich',
    desc: 'Toasted herb-spiced vegetable grilled sandwich.'
  },
  {
    id: 'egg-paneer-sandwich',
    name: 'Egg / Paneer Grilled Sandwich',
    category: 'snacks',
    diet: 'veg',
    priceText: '₹79',
    badge: 'Grilled Sandwich',
    desc: 'Crisp grilled sandwich stuffed with spiced egg or paneer.'
  },
  {
    id: 'chicken-grilled-sandwich',
    name: 'Chicken Grilled Sandwich',
    category: 'snacks',
    diet: 'nonveg',
    priceText: '₹99',
    badge: 'Grilled Sandwich',
    desc: 'Savory shredded spiced chicken grilled sandwich.'
  },
  {
    id: 'sandwich-addon-cheese',
    name: 'Addon - Cheese (Sandwiches)',
    category: 'snacks',
    diet: 'veg',
    priceText: '₹30',
    badge: 'Addon',
    desc: 'Extra melted cheese slice/layer for any grilled sandwich.'
  },
  {
    id: 'veg-maggie',
    name: 'Veg Maggie',
    category: 'snacks',
    diet: 'veg',
    priceText: '₹59',
    badge: 'Maggie',
    desc: 'Hot masala Maggie noodles cooked with fresh vegetables.'
  },
  {
    id: 'egg-paneer-maggie',
    name: 'Egg / Paneer Maggie',
    category: 'snacks',
    diet: 'veg',
    priceText: '₹69',
    badge: 'Maggie',
    desc: 'Classic masala Maggie tossed with egg or diced paneer.'
  },
  {
    id: 'chicken-maggie',
    name: 'Chicken Maggie',
    category: 'snacks',
    diet: 'nonveg',
    priceText: '₹99',
    badge: 'Maggie',
    desc: 'Steaming masala Maggie noodles loaded with spiced chicken.'
  },
  {
    id: 'peri-peri-twister',
    name: 'Twisters (Potato Spirals) — Peri Peri',
    category: 'snacks',
    diet: 'veg',
    priceText: '₹69',
    badge: 'Potato Spiral',
    desc: 'Crisp golden potato spiral dusted in zesty peri-peri spice.'
  },
  {
    id: 'cheese-twister',
    name: 'Twisters (Potato Spirals) — Cheese',
    category: 'snacks',
    diet: 'veg',
    priceText: '₹89',
    badge: 'Potato Spiral',
    desc: 'Crispy potato spiral drizzled with rich creamy cheese sauce.'
  },
  {
    id: 'salted-fries',
    name: 'Salted Fries',
    category: 'snacks',
    diet: 'veg',
    priceText: '₹69',
    badge: 'French Fries',
    desc: 'Classic crispy golden salted French fries.'
  },
  {
    id: 'peri-peri-fries',
    name: 'Peri Peri Fries',
    category: 'snacks',
    diet: 'veg',
    priceText: '₹79',
    badge: 'French Fries',
    desc: 'Crunchy French fries tossed in tangy peri-peri seasoning.'
  },
  {
    id: 'masala-fries',
    name: 'Masala Fries',
    category: 'snacks',
    diet: 'veg',
    priceText: '₹79',
    badge: 'French Fries',
    desc: 'Spiced Indian masala tossed French fries.'
  },
  {
    id: 'cheese-fries',
    name: 'Cheese Fries',
    category: 'snacks',
    diet: 'veg',
    priceText: '₹99',
    badge: 'French Fries',
    desc: 'Crispy French fries topped with warm melted cheese.'
  },
  {
    id: 'gulab-jamoon-2pcs',
    name: 'Gulab Jamoon (2 pcs)',
    category: 'snacks',
    diet: 'veg',
    priceText: '₹69',
    badge: 'Dessert',
    desc: 'Warm melt-in-mouth khoya dumplings soaked in rose-cardamom syrup.'
  },
  {
    id: 'gulab-jamoon-icecream',
    name: 'Gulab Jamoon with Ice Cream',
    category: 'snacks',
    diet: 'veg',
    priceText: '₹99',
    badge: 'Dessert Hit',
    desc: 'Warm Gulab Jamoon served alongside cold vanilla ice cream.'
  },
  {
    id: 'basundi-with-jamoon',
    name: 'Basundi with Jamoon',
    category: 'snacks',
    diet: 'veg',
    priceText: '₹99',
    badge: 'Dessert',
    desc: 'Rich saffron-nut thickened milk pudding paired with warm jamoon.'
  },
  {
    id: 'basundi',
    name: 'Basundi',
    category: 'snacks',
    diet: 'veg',
    priceText: '₹69',
    badge: 'Dessert',
    desc: 'Chilled traditional slow-reduced sweet milk garnished with pistachios.'
  },
  {
    id: 'brownie-with-icecream',
    name: 'Brownie With Ice Cream',
    category: 'snacks',
    diet: 'veg',
    priceText: '₹99',
    badge: 'Dessert',
    desc: 'Fudgy chocolate brownie topped with a scoop of ice cream.'
  },
  {
    id: 'sizzling-brownie-icecream',
    name: 'Sizzling Brownie with Ice Cream',
    category: 'snacks',
    diet: 'veg',
    priceText: '₹129',
    badge: 'Bestseller',
    desc: 'Hot sizzler chocolate brownie with vanilla ice cream and melted chocolate sauce.'
  },
  {
    id: 'golden-fried-icecream',
    name: 'Golden Fried Ice Cream',
    category: 'snacks',
    diet: 'veg',
    priceText: '₹129',
    badge: 'Specialty Dessert',
    desc: 'Crispy warm golden crust around a chilled creamy ice cream center.'
  },
  {
    id: 'icecream-classic-scoops',
    name: 'Ice Cream (Scoops - 2): Vanilla / Strawberry',
    category: 'snacks',
    diet: 'veg',
    priceText: '₹69',
    badge: 'Ice Cream',
    desc: 'Two generous scoops of classic Vanilla or Strawberry ice cream.'
  },
  {
    id: 'icecream-premium-scoops',
    name: 'Ice Cream (Scoops - 2): Pista / Caramel Nuts / Chocolate / Butterscotch',
    category: 'snacks',
    diet: 'veg',
    priceText: '₹89',
    badge: 'Ice Cream',
    desc: 'Two scoops from premium flavours including Pista, Caramel Nuts, Chocolate & Butterscotch.'
  }
];

const INITIAL_VISIBLE_COUNT = 10;
let activeCategory = 'all';
let activeDiet = 'all';
let searchQuery = '';
let showAllItems = false;
const selectedDishes = new Set();

const menuGrid = document.getElementById('menuGrid');
const menuItemCountEl = document.getElementById('menuItemCount');
const menuSearchInput = document.getElementById('menuSearch');
const menuSeeMoreWrap = document.getElementById('menuSeeMoreWrap');
const menuSeeMoreBtn = document.getElementById('menuSeeMoreBtn');
const selectedCountEl = document.getElementById('selectedCount');
const toastEl = document.getElementById('toast');

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toastEl.classList.remove('show');
  }, 3000);
}

function renderMenu() {
  const q = searchQuery.trim().toLowerCase();

  const filtered = MENU_ITEMS.filter((item) => {
    const categoryMatch = activeCategory === 'all' || item.category === activeCategory;
    const dietMatch = activeDiet === 'all' || item.diet === activeDiet;
    const searchMatch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      (CATEGORY_LABELS[item.category] || '').toLowerCase().includes(q);
    return categoryMatch && dietMatch && searchMatch;
  });

  const shouldShowAll = showAllItems || Boolean(q);
  const visibleItems = shouldShowAll ? filtered : filtered.slice(0, INITIAL_VISIBLE_COUNT);

  if (menuItemCountEl) {
    const label = activeCategory === 'all' ? 'all categories' : CATEGORY_LABELS[activeCategory];
    menuItemCountEl.textContent = `Showing ${visibleItems.length} of ${filtered.length} items (${label})`;
  }

  if (menuSeeMoreWrap && menuSeeMoreBtn) {
    if (filtered.length <= INITIAL_VISIBLE_COUNT || Boolean(q)) {
      menuSeeMoreWrap.style.display = 'none';
    } else {
      menuSeeMoreWrap.style.display = 'flex';
      const remaining = filtered.length - INITIAL_VISIBLE_COUNT;
      menuSeeMoreBtn.textContent = showAllItems
        ? 'Show Less'
        : `See More (${remaining} More Items)`;
    }
  }

  if (filtered.length === 0) {
    menuGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 2.5rem; color: var(--text-warm-gray);">
        No dishes match your filter. Try clearing the search box or switching to "All Items".
      </div>
    `;
    return;
  }

  menuGrid.innerHTML = visibleItems
    .map((item) => {
      const isAdded = selectedDishes.has(item.id);
      const dietClass = item.diet === 'nonveg' ? 'diet-mark diet-mark--nonveg' : 'diet-mark';
      const badgeHtml = item.badge
        ? `<span class="menu-item__badge">${item.badge}</span>`
        : '';
      const categoryTag =
        activeCategory === 'all'
          ? `<span class="menu-item__category-tag">${CATEGORY_LABELS[item.category] || ''}</span>`
          : '';

      return `
        <article class="menu-item">
          <div>
            ${categoryTag}
            <div class="menu-item__top">
              <span class="${dietClass}" title="${item.diet === 'nonveg' ? 'Non-Vegetarian' : 'Vegetarian'}"></span>
              <h3 class="menu-item__name">${item.name}</h3>
              ${badgeHtml}
            </div>
            <p class="menu-item__desc">${item.desc}</p>
          </div>
          <div class="menu-item__right">
            <span class="menu-item__price">${item.priceText}</span>
            <button
              type="button"
              class="menu-item__add ${isAdded ? 'added' : ''}"
              data-dish-id="${item.id}"
            >
              ${isAdded ? '✓ Added to Booking' : '+ Add to Booking'}
            </button>
          </div>
        </article>
      `;
    })
    .join('');

  selectedCountEl.textContent = selectedDishes.size;
}

// See More / Show Less Toggle
if (menuSeeMoreBtn) {
  menuSeeMoreBtn.addEventListener('click', () => {
    showAllItems = !showAllItems;
    renderMenu();
    if (!showAllItems && menuItemCountEl) {
      menuItemCountEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
}

// Search Input Listener
if (menuSearchInput) {
  menuSearchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderMenu();
  });
}

// Category & Diet Filter Listeners
document.querySelectorAll('.menu-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.menu-tab').forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    activeCategory = tab.dataset.category;
    showAllItems = false;
    renderMenu();
  });
});

document.querySelectorAll('.diet-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.diet-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeDiet = btn.dataset.diet;
    showAllItems = false;
    renderMenu();
  });
});

menuGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('.menu-item__add');
  if (!btn) return;
  const id = btn.dataset.dishId;
  if (selectedDishes.has(id)) {
    selectedDishes.delete(id);
    showToast('Removed dish from your reservation note.');
  } else {
    selectedDishes.add(id);
    showToast('Added dish to your WhatsApp booking message!');
  }
  renderMenu();
  updateWhatsAppPreview();
});

// ==========================================================================
// WhatsApp Table Booking Logic
// ==========================================================================
const guestNameInput = document.getElementById('guestName');
const guestPhoneInput = document.getElementById('guestPhone');
const bookingDateInput = document.getElementById('bookingDate');
const bookingTimeSelect = document.getElementById('bookingTime');
const guestCountInput = document.getElementById('guestCount');
const seatingTypeSelect = document.getElementById('seatingType');
const specialNotesInput = document.getElementById('specialNotes');
const waPreviewBody = document.getElementById('waPreviewBody');

function getTodayISO() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function formatReadableDate(isoDate) {
  if (!isoDate) return 'Today';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const dateObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  return dateObj.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

function buildWhatsAppMessage() {
  const name = guestNameInput.value.trim() || 'Guest';
  const phone = guestPhoneInput.value.trim() || 'Not provided';
  const dateStr = formatReadableDate(bookingDateInput.value);
  const timeStr = bookingTimeSelect.value;
  const guests = guestCountInput.value;
  const seating = seatingTypeSelect.value;
  const notes = specialNotesInput.value.trim();

  const chosenDishNames = Array.from(selectedDishes)
    .map((id) => MENU_ITEMS.find((m) => m.id === id))
    .filter(Boolean)
    .map((m) => `• ${m.name} (${m.priceText})`);

  let msg =
    `Namaste *${RESTAURANT_NAME}*,\n` +
    `I would like to reserve a table:\n\n` +
    `*Guest Name:* ${name}\n` +
    `*Contact:* ${phone}\n` +
    `*Date:* ${dateStr}\n` +
    `*Time:* ${timeStr}\n` +
    `*Party Size:* ${guests} Guests\n` +
    `*Preference:* ${seating}`;

  if (chosenDishNames.length > 0) {
    msg += `\n\n*Interested Dishes / Pre-order:*\n${chosenDishNames.join('\n')}`;
  }

  if (notes) {
    msg += `\n\n*Special Request:* ${notes}`;
  }

  msg += `\n\nPlease confirm availability. Thank you!`;
  return msg;
}

function updateWhatsAppPreview() {
  waPreviewBody.textContent = buildWhatsAppMessage();
}

function openWhatsAppWithText(text) {
  const encoded = encodeURIComponent(text);
  const url = `https://wa.me/${RESTAURANT_WHATSAPP}?text=${encoded}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

// Guest Pills
document.querySelectorAll('.guest-pill').forEach((pill) => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('.guest-pill').forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');
    guestCountInput.value = pill.dataset.guests;
    updateWhatsAppPreview();
  });
});

// Live preview updates
[
  guestNameInput,
  guestPhoneInput,
  bookingDateInput,
  bookingTimeSelect,
  seatingTypeSelect,
  specialNotesInput
].forEach((el) => {
  el.addEventListener('input', updateWhatsAppPreview);
  el.addEventListener('change', updateWhatsAppPreview);
});

// Main Booking Submit
document.getElementById('whatsappBookingForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const message = buildWhatsAppMessage();
  openWhatsAppWithText(message);
  showToast('Opening WhatsApp with your table reservation...');
});

// Copy Buttons
async function copyToClipboard(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    showToast('Copy failed — please copy manually.');
  }
}

document.getElementById('copyMsgBtn').addEventListener('click', () => {
  copyToClipboard(buildWhatsAppMessage(), 'WhatsApp booking text copied!');
});

document.getElementById('copyAddressBtn').addEventListener('click', () => {
  copyToClipboard(RESTAURANT_ADDRESS, 'Restaurant address copied!');
});

document.getElementById('copyPlusCodeBtn').addEventListener('click', () => {
  copyToClipboard(PLUS_CODE, 'Google Plus Code copied: XHR3+8X');
});

// Navbar Scroll Effect & Mobile Drawer
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 30) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

const mobileToggle = document.getElementById('mobileToggle');
const mobileMenu = document.getElementById('mobileMenu');

function setMobileMenuState(isOpen) {
  mobileMenu.classList.toggle('open', isOpen);
  mobileToggle.setAttribute('aria-expanded', String(isOpen));
  mobileMenu.setAttribute('aria-hidden', String(!isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

mobileToggle.addEventListener('click', () => {
  const isOpen = !mobileMenu.classList.contains('open');
  setMobileMenuState(isOpen);
});

document.querySelectorAll('.mobile-link').forEach((link) => {
  link.addEventListener('click', () => {
    setMobileMenuState(false);
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
    setMobileMenuState(false);
  }
});

// Init Defaults
(function init() {
  const today = getTodayISO();
  bookingDateInput.min = today;
  bookingDateInput.value = today;
  document.getElementById('yearNow').textContent = String(new Date().getFullYear());
  renderMenu();
  updateWhatsAppPreview();
})();
