// Strictly verified Budget-Mart dataset: 450 unique products
// Every product passed exact-item keyword matching, front-of-pack filtering, HTTP 200 verification, and global URL uniqueness.

const sampleProducts = [
  {
    "title": "Kala Kulu Golden Apples",
    "description": "Crisp, hand-picked mountain apples from Quetta orchards. Naturally sweet and fiber-rich.",
    "price": 380,
    "originalPrice": 420,
    "discount": "10% OFF",
    "badge": "Farm Fresh",
    "isDeal": true,
    "unit": "1 kg pack",
    "category": "Fruits & Vegetables",
    "brand": "OrchardPrime",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Green"
    ],
    "stockLevel": 15,
    "images": [
      "https://images.openfoodfacts.org/images/products/003/338/308/0444/front_en.9.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 35
  },
  {
    "title": "Kashmiri Red Apples",
    "description": "Juicy deep-red Kashmiri apples packed with antioxidants and natural crunch.",
    "price": 420,
    "originalPrice": null,
    "discount": null,
    "badge": "Organic",
    "isDeal": false,
    "unit": "1 kg pack",
    "category": "Fruits & Vegetables",
    "brand": "BudgetMart Fresh",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 34,
    "images": [
      "https://images.openfoodfacts.org/images/products/061/909/127/3332/front_en.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 82
  },
  {
    "title": "Green Granny Smith Apples",
    "description": "Tart and crisp green apples ideal for baking, snacking, and fresh salads.",
    "price": 460,
    "originalPrice": null,
    "discount": null,
    "badge": "Seasonal Pick",
    "isDeal": false,
    "unit": "1 kg pack",
    "category": "Fruits & Vegetables",
    "brand": "ValleyHarvest",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Orange"
    ],
    "stockLevel": 53,
    "images": [
      "https://images.openfoodfacts.org/images/products/007/789/051/0889/front_en.3.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 129
  },
  {
    "title": "Fresh Sindhri Mangoes",
    "description": "Aromatic golden Sindhri mangoes harvested at peak ripeness from Sindh orchards.",
    "price": 580,
    "originalPrice": 710,
    "discount": "18% OFF",
    "badge": "Daily Essential",
    "isDeal": true,
    "unit": "2 kg box",
    "category": "Fruits & Vegetables",
    "brand": "GreenLeaf Farms",
    "gender": "N/A",
    "size": [
      "2 kg box"
    ],
    "color": [
      "Yellow"
    ],
    "stockLevel": 72,
    "images": [
      "https://images.openfoodfacts.org/images/products/505/114/636/0744/front_en.3.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 176
  },
  {
    "title": "Chaunsa White Mangoes",
    "description": "Honey-sweet premium Chaunsa mangoes with silky pulp and rich tropical aroma.",
    "price": 650,
    "originalPrice": null,
    "discount": null,
    "badge": "Handpicked",
    "isDeal": false,
    "unit": "2 kg box",
    "category": "Fruits & Vegetables",
    "brand": "PunjabProduce",
    "gender": "N/A",
    "size": [
      "2 kg box"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 91,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/119/040/9532/front_en.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 223
  },
  {
    "title": "Kinnow Mandarin Oranges",
    "description": "Juicy winter kinnows bursting with vitamin C and refreshing citrus sweetness.",
    "price": 320,
    "originalPrice": null,
    "discount": null,
    "badge": "Farm Fresh",
    "isDeal": false,
    "unit": "1 dozen",
    "category": "Fruits & Vegetables",
    "brand": "OrchardPrime",
    "gender": "N/A",
    "size": [
      "1 dozen"
    ],
    "color": [
      "Green"
    ],
    "stockLevel": 110,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/173/509/5824/front_en.3.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 270
  },
  {
    "title": "Seedless Red Grapes",
    "description": "Plump, crisp seedless red grapes washed and packed for instant snacking.",
    "price": 440,
    "originalPrice": null,
    "discount": null,
    "badge": "Seasonal Pick",
    "isDeal": false,
    "unit": "500 g pack",
    "category": "Fruits & Vegetables",
    "brand": "ValleyHarvest",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Orange"
    ],
    "stockLevel": 148,
    "images": [
      "https://images.openfoodfacts.org/images/products/069/152/908/3935/front_en.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 364
  },
  {
    "title": "Fresh Green Thompson Grapes",
    "description": "Sweet and crunchy green grapes perfect for fruit bowls and lunchboxes.",
    "price": 390,
    "originalPrice": null,
    "discount": null,
    "badge": "Daily Essential",
    "isDeal": false,
    "unit": "500 g pack",
    "category": "Fruits & Vegetables",
    "brand": "GreenLeaf Farms",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Yellow"
    ],
    "stockLevel": 167,
    "images": [
      "https://images.openfoodfacts.org/images/products/03292341/front_en.3.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 411
  },
  {
    "title": "Ripe Cavendish Bananas",
    "description": "Energy-packed naturally ripened golden bananas ideal for smoothies and breakfasts.",
    "price": 220,
    "originalPrice": 280,
    "discount": "20% OFF",
    "badge": "Handpicked",
    "isDeal": true,
    "unit": "1 dozen",
    "category": "Fruits & Vegetables",
    "brand": "PunjabProduce",
    "gender": "N/A",
    "size": [
      "1 dozen"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 186,
    "images": [
      "https://images.openfoodfacts.org/images/products/007/490/404/0110/front_en.39.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 458
  },
  {
    "title": "Fresh Red Strawberries",
    "description": "Sweet, fragrant farm-picked strawberries perfect for desserts and toppings.",
    "price": 480,
    "originalPrice": null,
    "discount": null,
    "badge": "Farm Fresh",
    "isDeal": false,
    "unit": "250 g punnet",
    "category": "Fruits & Vegetables",
    "brand": "OrchardPrime",
    "gender": "N/A",
    "size": [
      "250 g punnet"
    ],
    "color": [
      "Green"
    ],
    "stockLevel": 205,
    "images": [
      "https://images.openfoodfacts.org/images/products/066/973/110/0245/front_en.15.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 505
  },
  {
    "title": "Sarda Golden Melon",
    "description": "Sweet, aromatic golden melon sourced directly from northern farms.",
    "price": 290,
    "originalPrice": 340,
    "discount": "15% OFF",
    "badge": "Seasonal Pick",
    "isDeal": true,
    "unit": "2 kg whole",
    "category": "Fruits & Vegetables",
    "brand": "ValleyHarvest",
    "gender": "N/A",
    "size": [
      "2 kg whole"
    ],
    "color": [
      "Orange"
    ],
    "stockLevel": 33,
    "images": [
      "https://images.openfoodfacts.org/images/products/076/023/617/4240/front_en.3.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 599
  },
  {
    "title": "Ruby Red Pomegranates",
    "description": "Bold sweet-tart pomegranate arils rich in iron and antioxidants.",
    "price": 540,
    "originalPrice": null,
    "discount": null,
    "badge": "Daily Essential",
    "isDeal": false,
    "unit": "1 kg pack",
    "category": "Fruits & Vegetables",
    "brand": "GreenLeaf Farms",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Yellow"
    ],
    "stockLevel": 52,
    "images": [
      "https://images.openfoodfacts.org/images/products/200/000/012/5547/front_en.7.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 646
  },
  {
    "title": "Fresh Guava (Amrood)",
    "description": "Fragrant local guavas with soft sweet flesh high in vitamin C.",
    "price": 240,
    "originalPrice": null,
    "discount": null,
    "badge": "Handpicked",
    "isDeal": false,
    "unit": "1 kg pack",
    "category": "Fruits & Vegetables",
    "brand": "PunjabProduce",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 71,
    "images": [
      "https://images.openfoodfacts.org/images/products/070/008/342/4969/front_en.3.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 693
  },
  {
    "title": "Sweet Peaches (Aroo)",
    "description": "Velvety Swat Valley peaches with fragrant juicy sweetness.",
    "price": 430,
    "originalPrice": 480,
    "discount": "10% OFF",
    "badge": "Farm Fresh",
    "isDeal": true,
    "unit": "1 kg pack",
    "category": "Fruits & Vegetables",
    "brand": "OrchardPrime",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Green"
    ],
    "stockLevel": 90,
    "images": [
      "https://images.openfoodfacts.org/images/products/085/411/400/7703/front_en.7.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 740
  },
  {
    "title": "Fresh Apricots (Khubani)",
    "description": "Tender northern apricots harvested fresh for healthy snacking.",
    "price": 380,
    "originalPrice": null,
    "discount": null,
    "badge": "Organic",
    "isDeal": false,
    "unit": "500 g pack",
    "category": "Fruits & Vegetables",
    "brand": "BudgetMart Fresh",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 109,
    "images": [
      "https://images.openfoodfacts.org/images/products/084/085/301/1149/front_en.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 787
  },
  {
    "title": "Juicy Plums (Aloo Bukhara)",
    "description": "Tangy-sweet fresh plums packed with natural vitamins and flavor.",
    "price": 410,
    "originalPrice": null,
    "discount": null,
    "badge": "Seasonal Pick",
    "isDeal": false,
    "unit": "500 g pack",
    "category": "Fruits & Vegetables",
    "brand": "ValleyHarvest",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Orange"
    ],
    "stockLevel": 128,
    "images": [
      "https://images.openfoodfacts.org/images/products/485/001/856/1286/front_en.3.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 834
  },
  {
    "title": "Fresh Pears (Nashpati)",
    "description": "Crisp, lightly sweet pears ideal for crisp salads and desserts.",
    "price": 350,
    "originalPrice": 430,
    "discount": "18% OFF",
    "badge": "Daily Essential",
    "isDeal": true,
    "unit": "1 kg pack",
    "category": "Fruits & Vegetables",
    "brand": "GreenLeaf Farms",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Yellow"
    ],
    "stockLevel": 147,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/119/007/1500/front_en.3.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 881
  },
  {
    "title": "Tropical Fresh Pineapple",
    "description": "Golden ripe pineapple with vibrant sweet-tangy tropical flavor.",
    "price": 690,
    "originalPrice": null,
    "discount": null,
    "badge": "Handpicked",
    "isDeal": false,
    "unit": "1 whole",
    "category": "Fruits & Vegetables",
    "brand": "PunjabProduce",
    "gender": "N/A",
    "size": [
      "1 whole"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 166,
    "images": [
      "https://images.openfoodfacts.org/images/products/540/014/146/1114/front_en.19.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 78
  },
  {
    "title": "Imported Green Kiwi",
    "description": "Nutrient-dense kiwi fruits rich in vitamin C, potassium, and fiber.",
    "price": 520,
    "originalPrice": null,
    "discount": null,
    "badge": "Farm Fresh",
    "isDeal": false,
    "unit": "4 pcs pack",
    "category": "Fruits & Vegetables",
    "brand": "OrchardPrime",
    "gender": "N/A",
    "size": [
      "4 pcs pack"
    ],
    "color": [
      "Green"
    ],
    "stockLevel": 185,
    "images": [
      "https://images.openfoodfacts.org/images/products/01465020/front_en.3.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 125
  },
  {
    "title": "Ripe Hass Avocados",
    "description": "Creamy rich avocados perfect for toast, guacamole, and salads.",
    "price": 790,
    "originalPrice": 900,
    "discount": "12% OFF",
    "badge": "Organic",
    "isDeal": true,
    "unit": "2 pcs pack",
    "category": "Fruits & Vegetables",
    "brand": "BudgetMart Fresh",
    "gender": "N/A",
    "size": [
      "2 pcs pack"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 204,
    "images": [
      "https://images.openfoodfacts.org/images/products/00004770/front_en.11.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 172
  },
  {
    "title": "Fresh Seedless Lemons",
    "description": "Zesty juicy lemons essential for cooking, dressings, and fresh lemonade.",
    "price": 210,
    "originalPrice": null,
    "discount": null,
    "badge": "Seasonal Pick",
    "isDeal": false,
    "unit": "500 g pack",
    "category": "Fruits & Vegetables",
    "brand": "ValleyHarvest",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Orange"
    ],
    "stockLevel": 223,
    "images": [
      "https://images.openfoodfacts.org/images/products/10057193/front_en.5.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 219
  },
  {
    "title": "Fresh Green Dates (Khajoor)",
    "description": "Naturally soft and sweet energy-boosting dates from Khairpur farms.",
    "price": 490,
    "originalPrice": null,
    "discount": null,
    "badge": "Daily Essential",
    "isDeal": false,
    "unit": "500 g box",
    "category": "Fruits & Vegetables",
    "brand": "GreenLeaf Farms",
    "gender": "N/A",
    "size": [
      "500 g box"
    ],
    "color": [
      "Yellow"
    ],
    "stockLevel": 32,
    "images": [
      "https://images.openfoodfacts.org/images/products/407/076/506/9150/front_de.4.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 266
  },
  {
    "title": "Cherry Vine Tomatoes",
    "description": "Bursting sweet cherry tomatoes for gourmet salads and roasting.",
    "price": 310,
    "originalPrice": null,
    "discount": null,
    "badge": "Farm Fresh",
    "isDeal": false,
    "unit": "250 g punnet",
    "category": "Fruits & Vegetables",
    "brand": "OrchardPrime",
    "gender": "N/A",
    "size": [
      "250 g punnet"
    ],
    "color": [
      "Green"
    ],
    "stockLevel": 70,
    "images": [
      "https://images.openfoodfacts.org/images/products/934/739/100/0013/front_en.6.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 360
  },
  {
    "title": "Farm Fresh Red Onions",
    "description": "Clean, dry, pungent red onions essential for everyday kitchen cooking.",
    "price": 260,
    "originalPrice": null,
    "discount": null,
    "badge": "Organic",
    "isDeal": false,
    "unit": "2 kg bag",
    "category": "Fruits & Vegetables",
    "brand": "BudgetMart Fresh",
    "gender": "N/A",
    "size": [
      "2 kg bag"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 89,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/791/899/4115/front_en.3.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 407
  },
  {
    "title": "Golden New Potatoes",
    "description": "Versatile firm potatoes perfect for frying, boiling, curries, and roasting.",
    "price": 230,
    "originalPrice": 270,
    "discount": "15% OFF",
    "badge": "Seasonal Pick",
    "isDeal": true,
    "unit": "2 kg bag",
    "category": "Fruits & Vegetables",
    "brand": "ValleyHarvest",
    "gender": "N/A",
    "size": [
      "2 kg bag"
    ],
    "color": [
      "Orange"
    ],
    "stockLevel": 108,
    "images": [
      "https://images.openfoodfacts.org/images/products/003/338/353/3100/front_en.28.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 454
  },
  {
    "title": "Sweet Orange Potatoes",
    "description": "Naturally sweet beta-carotene rich sweet potatoes great for baking.",
    "price": 280,
    "originalPrice": null,
    "discount": null,
    "badge": "Daily Essential",
    "isDeal": false,
    "unit": "1 kg pack",
    "category": "Fruits & Vegetables",
    "brand": "GreenLeaf Farms",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Yellow"
    ],
    "stockLevel": 127,
    "images": [
      "https://images.openfoodfacts.org/images/products/000/901/020/0202/front_en.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 501
  },
  {
    "title": "Fresh Crisp Cucumbers",
    "description": "Cooling crunchy cucumbers ideal for raita, salads, and detox water.",
    "price": 160,
    "originalPrice": null,
    "discount": null,
    "badge": "Handpicked",
    "isDeal": false,
    "unit": "1 kg pack",
    "category": "Fruits & Vegetables",
    "brand": "PunjabProduce",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 146,
    "images": [
      "https://images.openfoodfacts.org/images/products/067/399/210/0104/front_en.3.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 548
  },
  {
    "title": "Green Bell Peppers (Shimla)",
    "description": "Crisp mild green capsicum peppers great for stir-fries and stuffed dishes.",
    "price": 210,
    "originalPrice": 230,
    "discount": "10% OFF",
    "badge": "Farm Fresh",
    "isDeal": true,
    "unit": "500 g pack",
    "category": "Fruits & Vegetables",
    "brand": "OrchardPrime",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Green"
    ],
    "stockLevel": 165,
    "images": [
      "https://images.openfoodfacts.org/images/products/44448295/front_en.3.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 595
  },
  {
    "title": "Red & Yellow Bell Peppers",
    "description": "Sweet colorful bell peppers packed with vitamins for salads and grilling.",
    "price": 490,
    "originalPrice": null,
    "discount": null,
    "badge": "Organic",
    "isDeal": false,
    "unit": "500 g pack",
    "category": "Fruits & Vegetables",
    "brand": "BudgetMart Fresh",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 184,
    "images": [
      "https://images.openfoodfacts.org/images/products/10057520/front_en.6.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 642
  },
  {
    "title": "Fresh Crisp Carrots",
    "description": "Sweet crunchy farm carrots ideal for halwa, juicing, and roasting.",
    "price": 150,
    "originalPrice": null,
    "discount": null,
    "badge": "Seasonal Pick",
    "isDeal": false,
    "unit": "1 kg pack",
    "category": "Fruits & Vegetables",
    "brand": "ValleyHarvest",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Orange"
    ],
    "stockLevel": 203,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/392/330/0309/front_en.6.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 689
  },
  {
    "title": "Green Peas (Matar)",
    "description": "Tender sweet green peas freshly harvested for pulao and stews.",
    "price": 260,
    "originalPrice": 320,
    "discount": "18% OFF",
    "badge": "Daily Essential",
    "isDeal": true,
    "unit": "1 kg pack",
    "category": "Fruits & Vegetables",
    "brand": "GreenLeaf Farms",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Yellow"
    ],
    "stockLevel": 222,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/111/012/8355/front_en.4.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 736
  },
  {
    "title": "Fresh Cauliflower (Phool Gobhi)",
    "description": "Tight snow-white cauliflower florets perfect for sabzi and roasting.",
    "price": 190,
    "originalPrice": null,
    "discount": null,
    "badge": "Handpicked",
    "isDeal": false,
    "unit": "1 kg head",
    "category": "Fruits & Vegetables",
    "brand": "PunjabProduce",
    "gender": "N/A",
    "size": [
      "1 kg head"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 31,
    "images": [
      "https://images.openfoodfacts.org/images/products/073/876/120/0017/front_en.13.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 783
  },
  {
    "title": "Crisp Green Cabbage",
    "description": "Fresh leafy cabbage ideal for coleslaw, stir-fries, and noodles.",
    "price": 140,
    "originalPrice": null,
    "discount": null,
    "badge": "Farm Fresh",
    "isDeal": false,
    "unit": "1 kg head",
    "category": "Fruits & Vegetables",
    "brand": "OrchardPrime",
    "gender": "N/A",
    "size": [
      "1 kg head"
    ],
    "color": [
      "Green"
    ],
    "stockLevel": 50,
    "images": [
      "https://images.openfoodfacts.org/images/products/000/010/140/3199/front_en.3.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 830
  },
  {
    "title": "Organic Baby Spinach (Palak)",
    "description": "Tender iron-rich spinach leaves cleaned and ready for cooking.",
    "price": 130,
    "originalPrice": 150,
    "discount": "12% OFF",
    "badge": "Organic",
    "isDeal": true,
    "unit": "500 g bunch",
    "category": "Fruits & Vegetables",
    "brand": "BudgetMart Fresh",
    "gender": "N/A",
    "size": [
      "500 g bunch"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 69,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/772/500/0109/front_en.3.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 877
  },
  {
    "title": "Fresh Iceberg Lettuce",
    "description": "Crisp refreshing iceberg lettuce ideal for burgers, wraps, and salads.",
    "price": 220,
    "originalPrice": null,
    "discount": null,
    "badge": "Seasonal Pick",
    "isDeal": false,
    "unit": "1 head",
    "category": "Fruits & Vegetables",
    "brand": "ValleyHarvest",
    "gender": "N/A",
    "size": [
      "1 head"
    ],
    "color": [
      "Orange"
    ],
    "stockLevel": 88,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/122/029/9447/front_en.8.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 74
  },
  {
    "title": "Fresh Broccoli Florets",
    "description": "Nutrient-packed crisp green broccoli ideal for steaming and stir-fry.",
    "price": 390,
    "originalPrice": null,
    "discount": null,
    "badge": "Daily Essential",
    "isDeal": false,
    "unit": "500 g pack",
    "category": "Fruits & Vegetables",
    "brand": "GreenLeaf Farms",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Yellow"
    ],
    "stockLevel": 107,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/111/089/7893/front_en.8.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 121
  },
  {
    "title": "Tender Lady Finger (Bhindi)",
    "description": "Young, tender okra pods hand-selected for crisp everyday bhindi masala.",
    "price": 240,
    "originalPrice": 300,
    "discount": "20% OFF",
    "badge": "Handpicked",
    "isDeal": true,
    "unit": "1 kg pack",
    "category": "Fruits & Vegetables",
    "brand": "PunjabProduce",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 126,
    "images": [
      "https://images.openfoodfacts.org/images/products/020/451/040/4079/front_en.3.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 168
  },
  {
    "title": "Purple Eggplants (Baingan)",
    "description": "Glossy tender eggplants great for bharta, grilling, and curries.",
    "price": 170,
    "originalPrice": null,
    "discount": null,
    "badge": "Farm Fresh",
    "isDeal": false,
    "unit": "1 kg pack",
    "category": "Fruits & Vegetables",
    "brand": "OrchardPrime",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Green"
    ],
    "stockLevel": 145,
    "images": [
      "https://images.openfoodfacts.org/images/products/085/002/122/7005/front_en.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 215
  },
  {
    "title": "Fresh Zucchini Squash",
    "description": "Tender mild zucchini ideal for roasting, grilling, and pasta dishes.",
    "price": 210,
    "originalPrice": null,
    "discount": null,
    "badge": "Organic",
    "isDeal": false,
    "unit": "500 g pack",
    "category": "Fruits & Vegetables",
    "brand": "BudgetMart Fresh",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 164,
    "images": [
      "https://images.openfoodfacts.org/images/products/020/072/301/4753/front_en.3.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 262
  },
  {
    "title": "Fresh Red Radish (Mooli)",
    "description": "Peppery crisp white and red radishes perfect for parathas and salads.",
    "price": 120,
    "originalPrice": 140,
    "discount": "15% OFF",
    "badge": "Seasonal Pick",
    "isDeal": true,
    "unit": "1 kg bunch",
    "category": "Fruits & Vegetables",
    "brand": "ValleyHarvest",
    "gender": "N/A",
    "size": [
      "1 kg bunch"
    ],
    "color": [
      "Orange"
    ],
    "stockLevel": 183,
    "images": [
      "https://images.openfoodfacts.org/images/products/01576016/front_en.20.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 309
  },
  {
    "title": "Fresh Button Mushrooms",
    "description": "Earthy plump white mushrooms ideal for soups, pizzas, and pastas.",
    "price": 420,
    "originalPrice": null,
    "discount": null,
    "badge": "Daily Essential",
    "isDeal": false,
    "unit": "250 g pack",
    "category": "Fruits & Vegetables",
    "brand": "GreenLeaf Farms",
    "gender": "N/A",
    "size": [
      "250 g pack"
    ],
    "color": [
      "Yellow"
    ],
    "stockLevel": 202,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/170/667/5040/front_en.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 356
  },
  {
    "title": "Fresh Garlic Bulbs (Lehsan)",
    "description": "Aromatic firm garlic cloves essential for savory South Asian dishes.",
    "price": 360,
    "originalPrice": null,
    "discount": null,
    "badge": "Handpicked",
    "isDeal": false,
    "unit": "500 g pack",
    "category": "Fruits & Vegetables",
    "brand": "PunjabProduce",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 221,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/113/011/6416/front_en.9.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 403
  },
  {
    "title": "Fresh Ginger Root (Adrak)",
    "description": "Spicy fragrant ginger root great for chai, marinades, and curries.",
    "price": 380,
    "originalPrice": 420,
    "discount": "10% OFF",
    "badge": "Farm Fresh",
    "isDeal": true,
    "unit": "500 g pack",
    "category": "Fruits & Vegetables",
    "brand": "OrchardPrime",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Green"
    ],
    "stockLevel": 30,
    "images": [
      "https://images.openfoodfacts.org/images/products/003/784/206/0299/front_en.3.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 450
  },
  {
    "title": "Fresh Green Chilies",
    "description": "Vibrant sharp green chilies to add authentic heat to daily recipes.",
    "price": 120,
    "originalPrice": null,
    "discount": null,
    "badge": "Organic",
    "isDeal": false,
    "unit": "250 g pack",
    "category": "Fruits & Vegetables",
    "brand": "BudgetMart Fresh",
    "gender": "N/A",
    "size": [
      "250 g pack"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 49,
    "images": [
      "https://images.openfoodfacts.org/images/products/977/635/932/2728/front_en.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 497
  },
  {
    "title": "Fresh Coriander Bunch (Dhania)",
    "description": "Fragrant fresh cilantro sprigs harvested daily for garnishing and chutneys.",
    "price": 60,
    "originalPrice": null,
    "discount": null,
    "badge": "Seasonal Pick",
    "isDeal": false,
    "unit": "1 bunch",
    "category": "Fruits & Vegetables",
    "brand": "ValleyHarvest",
    "gender": "N/A",
    "size": [
      "1 bunch"
    ],
    "color": [
      "Orange"
    ],
    "stockLevel": 68,
    "images": [
      "https://images.openfoodfacts.org/images/products/408/860/002/8125/front_en.5.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 544
  },
  {
    "title": "Fresh Mint Leaves (Podina)",
    "description": "Aromatic cooling mint leaves for raita, chutney, and mint margaritas.",
    "price": 70,
    "originalPrice": 90,
    "discount": "18% OFF",
    "badge": "Daily Essential",
    "isDeal": true,
    "unit": "1 bunch",
    "category": "Fruits & Vegetables",
    "brand": "GreenLeaf Farms",
    "gender": "N/A",
    "size": [
      "1 bunch"
    ],
    "color": [
      "Yellow"
    ],
    "stockLevel": 87,
    "images": [
      "https://images.openfoodfacts.org/images/products/10065112/front_en.7.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 591
  },
  {
    "title": "Sweet Corn Cobs",
    "description": "Plump tender golden corn cobs great for boiling, grilling, and chaat.",
    "price": 240,
    "originalPrice": null,
    "discount": null,
    "badge": "Handpicked",
    "isDeal": false,
    "unit": "3 pcs pack",
    "category": "Fruits & Vegetables",
    "brand": "PunjabProduce",
    "gender": "N/A",
    "size": [
      "3 pcs pack"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 106,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/000/017/2583/front_en.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 638
  },
  {
    "title": "Farm Fresh Full Cream Milk",
    "description": "100% pure pasteurized full-fat milk fortified with vitamins A and D.",
    "price": 290,
    "originalPrice": 330,
    "discount": "12% OFF",
    "badge": "Organic",
    "isDeal": true,
    "unit": "1 Litre Tetra Pak",
    "category": "Dairy & Eggs",
    "brand": "RuralHarvest",
    "gender": "N/A",
    "size": [
      "1 Litre Tetra Pak"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 52,
    "images": [
      "https://images.openfoodfacts.org/images/products/000/400/000/1203/front_en.4.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 118
  },
  {
    "title": "Low-Fat Toned Milk",
    "description": "Light calcium-rich skimmed milk for fitness-conscious daily routines.",
    "price": 270,
    "originalPrice": null,
    "discount": null,
    "badge": "High Protein",
    "isDeal": false,
    "unit": "1 Litre Tetra Pak",
    "category": "Dairy & Eggs",
    "brand": "FarmCream",
    "gender": "N/A",
    "size": [
      "1 Litre Tetra Pak"
    ],
    "color": [
      "Cream"
    ],
    "stockLevel": 71,
    "images": [
      "https://images.openfoodfacts.org/images/products/00357500/front_en.7.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 165
  },
  {
    "title": "Skimmed Zero-Fat Milk",
    "description": "Cholesterol-free fat-free milk with smooth fresh dairy flavor.",
    "price": 280,
    "originalPrice": null,
    "discount": null,
    "badge": "Pasteurized",
    "isDeal": false,
    "unit": "1 Litre Tetra Pak",
    "category": "Dairy & Eggs",
    "brand": "MeadowGold",
    "gender": "N/A",
    "size": [
      "1 Litre Tetra Pak"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 90,
    "images": [
      "https://images.openfoodfacts.org/images/products/00403771/front_en.3.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 212
  },
  {
    "title": "Lactose-Free Fresh Milk",
    "description": "Easy-to-digest real cow milk with lactase added for sensitive stomachs.",
    "price": 390,
    "originalPrice": 490,
    "discount": "20% OFF",
    "badge": "Farm Fresh",
    "isDeal": true,
    "unit": "1 Litre Tetra Pak",
    "category": "Dairy & Eggs",
    "brand": "BudgetMart Dairy",
    "gender": "N/A",
    "size": [
      "1 Litre Tetra Pak"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 109,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/111/005/4500/front_en.3.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 259
  },
  {
    "title": "Organic Buffalo Whole Milk",
    "description": "Rich, creamy traditional buffalo milk sourced from certified rural farms.",
    "price": 340,
    "originalPrice": null,
    "discount": null,
    "badge": "Daily Essential",
    "isDeal": false,
    "unit": "1 Litre Bottle",
    "category": "Dairy & Eggs",
    "brand": "DairyPure",
    "gender": "N/A",
    "size": [
      "1 Litre Bottle"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 128,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/111/004/9896/front_en.13.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 306
  },
  {
    "title": "Full Cream Milk Family Pack",
    "description": "Convenient pantry bulk carton of fresh full-cream UHT milk.",
    "price": 1690,
    "originalPrice": null,
    "discount": null,
    "badge": "Organic",
    "isDeal": false,
    "unit": "6 x 1 Litre Carton",
    "category": "Dairy & Eggs",
    "brand": "RuralHarvest",
    "gender": "N/A",
    "size": [
      "6 x 1 Litre Carton"
    ],
    "color": [
      "Cream"
    ],
    "stockLevel": 147,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/570/014/6019/front_en.11.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 353
  },
  {
    "title": "Chocolate Flavored Milk",
    "description": "Rich cocoa-blended fresh milk snack loved by kids and teens.",
    "price": 95,
    "originalPrice": 110,
    "discount": "15% OFF",
    "badge": "High Protein",
    "isDeal": true,
    "unit": "250 ml pack",
    "category": "Dairy & Eggs",
    "brand": "FarmCream",
    "gender": "N/A",
    "size": [
      "250 ml pack"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 166,
    "images": [
      "https://images.openfoodfacts.org/images/products/019/010/406/0519/front_en.3.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 400
  },
  {
    "title": "Strawberry Flavored Milk",
    "description": "Sweet creamy strawberry milk shake drink ready to sip chilled.",
    "price": 95,
    "originalPrice": null,
    "discount": null,
    "badge": "Pasteurized",
    "isDeal": false,
    "unit": "250 ml pack",
    "category": "Dairy & Eggs",
    "brand": "MeadowGold",
    "gender": "N/A",
    "size": [
      "250 ml pack"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 185,
    "images": [
      "https://images.openfoodfacts.org/images/products/003/573/300/0195/front_en.9.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 447
  },
  {
    "title": "Mango Flavored Milk Drink",
    "description": "Tropical mango blended milk beverage for quick energy on the go.",
    "price": 95,
    "originalPrice": null,
    "discount": null,
    "badge": "Farm Fresh",
    "isDeal": false,
    "unit": "250 ml pack",
    "category": "Dairy & Eggs",
    "brand": "BudgetMart Dairy",
    "gender": "N/A",
    "size": [
      "250 ml pack"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 204,
    "images": [
      "https://images.openfoodfacts.org/images/products/471/087/370/0285/front_en.3.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 494
  },
  {
    "title": "White Farm Fresh Eggs",
    "description": "Clean graded large white eggs rich in daily protein and nutrients.",
    "price": 340,
    "originalPrice": null,
    "discount": null,
    "badge": "High Protein",
    "isDeal": false,
    "unit": "12 Eggs Tray",
    "category": "Dairy & Eggs",
    "brand": "FarmCream",
    "gender": "N/A",
    "size": [
      "12 Eggs Tray"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 51,
    "images": [
      "https://images.openfoodfacts.org/images/products/890/606/451/1297/front_en.3.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 635
  },
  {
    "title": "Economy Egg Bulk Crate",
    "description": "Family-value crate of fresh graded poultry eggs for weekly baking and meals.",
    "price": 820,
    "originalPrice": 1000,
    "discount": "18% OFF",
    "badge": "Pasteurized",
    "isDeal": true,
    "unit": "30 Eggs Crate",
    "category": "Dairy & Eggs",
    "brand": "MeadowGold",
    "gender": "N/A",
    "size": [
      "30 Eggs Crate"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 70,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/111/013/7371/front_en.10.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 682
  },
  {
    "title": "Brown Omega-3 Enriched Eggs",
    "description": "Nutrient-dense brown shell eggs from flax-fed free-range hens.",
    "price": 290,
    "originalPrice": null,
    "discount": null,
    "badge": "Farm Fresh",
    "isDeal": false,
    "unit": "6 Eggs Pack",
    "category": "Dairy & Eggs",
    "brand": "BudgetMart Dairy",
    "gender": "N/A",
    "size": [
      "6 Eggs Pack"
    ],
    "color": [
      "Cream"
    ],
    "stockLevel": 89,
    "images": [
      "https://images.openfoodfacts.org/images/products/006/565/100/3268/front_ca.4.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 729
  },
  {
    "title": "Fresh Quail Eggs Pack",
    "description": "Delicate specialty quail eggs packed with vitamins and minerals.",
    "price": 380,
    "originalPrice": null,
    "discount": null,
    "badge": "Daily Essential",
    "isDeal": false,
    "unit": "18 Eggs Pack",
    "category": "Dairy & Eggs",
    "brand": "DairyPure",
    "gender": "N/A",
    "size": [
      "18 Eggs Pack"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 108,
    "images": [
      "https://images.openfoodfacts.org/images/products/007/627/710/6301/front_en.3.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 776
  },
  {
    "title": "Plain Natural Set Yogurt",
    "description": "Thick probiotic-rich homemade-style plain dahi with balanced tanginess.",
    "price": 180,
    "originalPrice": 200,
    "discount": "12% OFF",
    "badge": "Organic",
    "isDeal": true,
    "unit": "400 g cup",
    "category": "Dairy & Eggs",
    "brand": "RuralHarvest",
    "gender": "N/A",
    "size": [
      "400 g cup"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 127,
    "images": [
      "https://images.openfoodfacts.org/images/products/005/916/170/1509/front_fr.23.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 823
  },
  {
    "title": "Full Cream Family Yogurt Tub",
    "description": "Velvety creamy dahi ideal for raita, lassi, and savory marinades.",
    "price": 390,
    "originalPrice": null,
    "discount": null,
    "badge": "High Protein",
    "isDeal": false,
    "unit": "1 kg tub",
    "category": "Dairy & Eggs",
    "brand": "FarmCream",
    "gender": "N/A",
    "size": [
      "1 kg tub"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 146,
    "images": [
      "https://images.openfoodfacts.org/images/products/062/845/192/6726/front_en.3.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 870
  },
  {
    "title": "Greek Strained Plain Yogurt",
    "description": "Ultra-thick high-protein Greek yogurt perfect for bowls and smoothies.",
    "price": 460,
    "originalPrice": null,
    "discount": null,
    "badge": "Pasteurized",
    "isDeal": false,
    "unit": "400 g tub",
    "category": "Dairy & Eggs",
    "brand": "MeadowGold",
    "gender": "N/A",
    "size": [
      "400 g tub"
    ],
    "color": [
      "Cream"
    ],
    "stockLevel": 165,
    "images": [
      "https://images.openfoodfacts.org/images/products/931/065/310/3609/front_en.62.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 67
  },
  {
    "title": "Greek Honey Vanilla Yogurt",
    "description": "Creamy Greek yogurt lightly sweetened with natural honey and vanilla.",
    "price": 260,
    "originalPrice": 330,
    "discount": "20% OFF",
    "badge": "Farm Fresh",
    "isDeal": true,
    "unit": "200 g cup",
    "category": "Dairy & Eggs",
    "brand": "BudgetMart Dairy",
    "gender": "N/A",
    "size": [
      "200 g cup"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 184,
    "images": [
      "https://images.openfoodfacts.org/images/products/000/603/830/5646/front_en.3.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 114
  },
  {
    "title": "Greek Strawberry Yogurt Cup",
    "description": "Smooth high-protein yogurt swirled with real ripe strawberry compote.",
    "price": 260,
    "originalPrice": null,
    "discount": null,
    "badge": "Daily Essential",
    "isDeal": false,
    "unit": "200 g cup",
    "category": "Dairy & Eggs",
    "brand": "DairyPure",
    "gender": "N/A",
    "size": [
      "200 g cup"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 203,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/113/032/8307/front_en.26.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 161
  },
  {
    "title": "Blueberry Stirred Fruit Yogurt",
    "description": "Refreshing probiotic fruit yogurt loaded with blueberry flavor.",
    "price": 190,
    "originalPrice": null,
    "discount": null,
    "badge": "Organic",
    "isDeal": false,
    "unit": "150 g cup",
    "category": "Dairy & Eggs",
    "brand": "RuralHarvest",
    "gender": "N/A",
    "size": [
      "150 g cup"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 222,
    "images": [
      "https://images.openfoodfacts.org/images/products/007/544/540/9848/front_en.3.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 208
  },
  {
    "title": "Sweet Traditional Lassi",
    "description": "Chilled frothy sweet yogurt drink made with pure Punjabi dahi.",
    "price": 210,
    "originalPrice": 250,
    "discount": "15% OFF",
    "badge": "High Protein",
    "isDeal": true,
    "unit": "500 ml bottle",
    "category": "Dairy & Eggs",
    "brand": "FarmCream",
    "gender": "N/A",
    "size": [
      "500 ml bottle"
    ],
    "color": [
      "Cream"
    ],
    "stockLevel": 31,
    "images": [
      "https://images.openfoodfacts.org/images/products/20224820/front_de.39.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 255
  },
  {
    "title": "Salted Mint Zeera Lassi",
    "description": "Cooling roasted cumin and mint yogurt beverage for summer afternoons.",
    "price": 210,
    "originalPrice": null,
    "discount": null,
    "badge": "Pasteurized",
    "isDeal": false,
    "unit": "500 ml bottle",
    "category": "Dairy & Eggs",
    "brand": "MeadowGold",
    "gender": "N/A",
    "size": [
      "500 ml bottle"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 50,
    "images": [
      "https://images.openfoodfacts.org/images/products/761/326/915/4969/front_en.6.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 302
  },
  {
    "title": "Salted Creamy Table Butter",
    "description": "Rich smooth pasteurized cow milk butter perfect for warm toast.",
    "price": 460,
    "originalPrice": null,
    "discount": null,
    "badge": "Farm Fresh",
    "isDeal": false,
    "unit": "200 g block",
    "category": "Dairy & Eggs",
    "brand": "BudgetMart Dairy",
    "gender": "N/A",
    "size": [
      "200 g block"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 69,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/111/500/0953/front_en.17.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 349
  },
  {
    "title": "Unsalted Baking Butter",
    "description": "Pure unsalted creamery butter ideal for pastries, cakes, and sauces.",
    "price": 480,
    "originalPrice": 530,
    "discount": "10% OFF",
    "badge": "Daily Essential",
    "isDeal": true,
    "unit": "200 g block",
    "category": "Dairy & Eggs",
    "brand": "DairyPure",
    "gender": "N/A",
    "size": [
      "200 g block"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 88,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/558/691/1021/front_en.3.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 396
  },
  {
    "title": "Garlic Herb Compound Butter",
    "description": "Whipped savory butter infused with roasted garlic and parsley.",
    "price": 420,
    "originalPrice": null,
    "discount": null,
    "badge": "Organic",
    "isDeal": false,
    "unit": "150 g tub",
    "category": "Dairy & Eggs",
    "brand": "RuralHarvest",
    "gender": "N/A",
    "size": [
      "150 g tub"
    ],
    "color": [
      "Cream"
    ],
    "stockLevel": 107,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/988/289/9021/front_en.3.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 443
  },
  {
    "title": "Traditional Pure Desi Ghee",
    "description": "Aromatic slow-clarified butter crafted from fresh rural milk cream.",
    "price": 1350,
    "originalPrice": null,
    "discount": null,
    "badge": "High Protein",
    "isDeal": false,
    "unit": "500 g jar",
    "category": "Dairy & Eggs",
    "brand": "FarmCream",
    "gender": "N/A",
    "size": [
      "500 g jar"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 126,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/119/007/1203/front_en.3.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 490
  },
  {
    "title": "Organic Cow Desi Ghee",
    "description": "Golden granular cow ghee prized for rich flavor and traditional cooking.",
    "price": 2590,
    "originalPrice": 3160,
    "discount": "18% OFF",
    "badge": "Pasteurized",
    "isDeal": true,
    "unit": "1 kg tin",
    "category": "Dairy & Eggs",
    "brand": "MeadowGold",
    "gender": "N/A",
    "size": [
      "1 kg tin"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 145,
    "images": [
      "https://images.openfoodfacts.org/images/products/008/068/703/2501/front_en.3.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 537
  },
  {
    "title": "Fresh Heavy Whipping Cream",
    "description": "High-fat dairy cream that whips to fluffy peaks for cakes and desserts.",
    "price": 240,
    "originalPrice": null,
    "discount": null,
    "badge": "Farm Fresh",
    "isDeal": false,
    "unit": "200 ml pack",
    "category": "Dairy & Eggs",
    "brand": "BudgetMart Dairy",
    "gender": "N/A",
    "size": [
      "200 ml pack"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 164,
    "images": [
      "https://images.openfoodfacts.org/images/products/00132053/front_en.3.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 584
  },
  {
    "title": "Light Cooking Dairy Cream",
    "description": "Silky pourable cream designed for pastas, soups, and karahi dishes.",
    "price": 220,
    "originalPrice": null,
    "discount": null,
    "badge": "Daily Essential",
    "isDeal": false,
    "unit": "200 ml pack",
    "category": "Dairy & Eggs",
    "brand": "DairyPure",
    "gender": "N/A",
    "size": [
      "200 ml pack"
    ],
    "color": [
      "Cream"
    ],
    "stockLevel": 183,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/119/045/4693/front_en.4.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 631
  },
  {
    "title": "Sweetened Condensed Milk",
    "description": "Thick caramelized sweet milk essential for kheer, tea, and bakery treats.",
    "price": 360,
    "originalPrice": 410,
    "discount": "12% OFF",
    "badge": "Organic",
    "isDeal": true,
    "unit": "397 g tin",
    "category": "Dairy & Eggs",
    "brand": "RuralHarvest",
    "gender": "N/A",
    "size": [
      "397 g tin"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 202,
    "images": [
      "https://images.openfoodfacts.org/images/products/789/100/010/0103/front_pt.56.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 678
  },
  {
    "title": "Evaporated Full Cream Milk",
    "description": "Rich unsweetened concentrated milk for creamy tea and savory soups.",
    "price": 310,
    "originalPrice": null,
    "discount": null,
    "badge": "High Protein",
    "isDeal": false,
    "unit": "410 g tin",
    "category": "Dairy & Eggs",
    "brand": "FarmCream",
    "gender": "N/A",
    "size": [
      "410 g tin"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 221,
    "images": [
      "https://images.openfoodfacts.org/images/products/00187213/front_en.3.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 725
  },
  {
    "title": "Instant Full Cream Milk Powder",
    "description": "Quick-dissolving milk powder ideal for tea, baking, and travel.",
    "price": 890,
    "originalPrice": null,
    "discount": null,
    "badge": "Pasteurized",
    "isDeal": false,
    "unit": "400 g pouch",
    "category": "Dairy & Eggs",
    "brand": "MeadowGold",
    "gender": "N/A",
    "size": [
      "400 g pouch"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 30,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/133/381/6205/front_en.3.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 772
  },
  {
    "title": "Shredded Mozzarella Cheese",
    "description": "Stretchy melt-perfect mozzarella crafted for pizzas and baked pastas.",
    "price": 620,
    "originalPrice": 780,
    "discount": "20% OFF",
    "badge": "Farm Fresh",
    "isDeal": true,
    "unit": "250 g pack",
    "category": "Dairy & Eggs",
    "brand": "BudgetMart Dairy",
    "gender": "N/A",
    "size": [
      "250 g pack"
    ],
    "color": [
      "Cream"
    ],
    "stockLevel": 49,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/100/005/4602/front_en.4.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 819
  },
  {
    "title": "Mild Cheddar Cheese Block",
    "description": "Classic smooth cheddar cheese ideal for grating, sandwiches, and sauces.",
    "price": 590,
    "originalPrice": null,
    "discount": null,
    "badge": "Daily Essential",
    "isDeal": false,
    "unit": "200 g block",
    "category": "Dairy & Eggs",
    "brand": "DairyPure",
    "gender": "N/A",
    "size": [
      "200 g block"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 68,
    "images": [
      "https://images.openfoodfacts.org/images/products/005/193/402/9216/front_en.3.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 866
  },
  {
    "title": "Aged Sharp Cheddar Block",
    "description": "Richly matured tangy cheddar with bold flavor for cheese boards.",
    "price": 780,
    "originalPrice": null,
    "discount": null,
    "badge": "Organic",
    "isDeal": false,
    "unit": "200 g block",
    "category": "Dairy & Eggs",
    "brand": "RuralHarvest",
    "gender": "N/A",
    "size": [
      "200 g block"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 87,
    "images": [
      "https://images.openfoodfacts.org/images/products/003/003/496/0339/front_en.3.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 63
  },
  {
    "title": "Cheddar Sandwich Cheese Slices",
    "description": "Individually wrapped easy-melt cheese slices for burgers and grilled toast.",
    "price": 430,
    "originalPrice": 510,
    "discount": "15% OFF",
    "badge": "High Protein",
    "isDeal": true,
    "unit": "10 slices pack",
    "category": "Dairy & Eggs",
    "brand": "FarmCream",
    "gender": "N/A",
    "size": [
      "10 slices pack"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 106,
    "images": [
      "https://images.openfoodfacts.org/images/products/019/551/502/3535/front_en.4.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 110
  },
  {
    "title": "Original Spreadable Cream Cheese",
    "description": "Velvety smooth cream cheese for bagels, dips, and cheesecakes.",
    "price": 540,
    "originalPrice": null,
    "discount": null,
    "badge": "Pasteurized",
    "isDeal": false,
    "unit": "200 g tub",
    "category": "Dairy & Eggs",
    "brand": "MeadowGold",
    "gender": "N/A",
    "size": [
      "200 g tub"
    ],
    "color": [
      "Cream"
    ],
    "stockLevel": 125,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/214/237/0477/front_en.3.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 157
  },
  {
    "title": "Fresh Ricotta Soft Cheese",
    "description": "Light fluffy Italian-style ricotta for lasagna and sweet cannoli.",
    "price": 680,
    "originalPrice": null,
    "discount": null,
    "badge": "Farm Fresh",
    "isDeal": false,
    "unit": "250 g tub",
    "category": "Dairy & Eggs",
    "brand": "BudgetMart Dairy",
    "gender": "N/A",
    "size": [
      "250 g tub"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 144,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/119/047/3946/front_en.3.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 204
  },
  {
    "title": "Crumbled Feta Cheese",
    "description": "Tangy brined Mediterranean feta ideal for Greek salads and wraps.",
    "price": 720,
    "originalPrice": 800,
    "discount": "10% OFF",
    "badge": "Daily Essential",
    "isDeal": true,
    "unit": "200 g pack",
    "category": "Dairy & Eggs",
    "brand": "DairyPure",
    "gender": "N/A",
    "size": [
      "200 g pack"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 163,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/082/298/7011/front_en.3.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 251
  },
  {
    "title": "Grated Parmesan Cheese",
    "description": "Finely aged nutty parmesan cheese perfect for pasta finishing.",
    "price": 640,
    "originalPrice": null,
    "discount": null,
    "badge": "Organic",
    "isDeal": false,
    "unit": "100 g shaker",
    "category": "Dairy & Eggs",
    "brand": "RuralHarvest",
    "gender": "N/A",
    "size": [
      "100 g shaker"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 182,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/100/061/5315/front_en.55.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 298
  },
  {
    "title": "Soft Malai Cottage Cheese (Paneer)",
    "description": "Fresh tender paneer cubes ideal for palak paneer and tikka skewers.",
    "price": 440,
    "originalPrice": null,
    "discount": null,
    "badge": "High Protein",
    "isDeal": false,
    "unit": "250 g block",
    "category": "Dairy & Eggs",
    "brand": "FarmCream",
    "gender": "N/A",
    "size": [
      "250 g block"
    ],
    "color": [
      "Cream"
    ],
    "stockLevel": 201,
    "images": [
      "https://images.openfoodfacts.org/images/products/005/944/118/5678/front_en.18.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 345
  },
  {
    "title": "Dairy Sour Cream Dip",
    "description": "Smooth tangy sour cream perfect for baked potatoes, tacos, and nachos.",
    "price": 350,
    "originalPrice": 430,
    "discount": "18% OFF",
    "badge": "Pasteurized",
    "isDeal": true,
    "unit": "200 g tub",
    "category": "Dairy & Eggs",
    "brand": "MeadowGold",
    "gender": "N/A",
    "size": [
      "200 g tub"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 220,
    "images": [
      "https://images.openfoodfacts.org/images/products/006/442/000/6271/front_en.17.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 392
  },
  {
    "title": "Fresh Buttermilk (Chhach)",
    "description": "Traditional light cultured buttermilk ideal for baking and cooling drinks.",
    "price": 190,
    "originalPrice": null,
    "discount": null,
    "badge": "Farm Fresh",
    "isDeal": false,
    "unit": "1 Litre bottle",
    "category": "Dairy & Eggs",
    "brand": "BudgetMart Dairy",
    "gender": "N/A",
    "size": [
      "1 Litre bottle"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 29,
    "images": [
      "https://images.openfoodfacts.org/images/products/003/450/015/1634/front_en.8.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 439
  },
  {
    "title": "Gouda Mild Cheese Wedges",
    "description": "Creamy semi-hard Dutch-style gouda with subtle nutty sweetness.",
    "price": 760,
    "originalPrice": null,
    "discount": null,
    "badge": "Daily Essential",
    "isDeal": false,
    "unit": "180 g pack",
    "category": "Dairy & Eggs",
    "brand": "DairyPure",
    "gender": "N/A",
    "size": [
      "180 g pack"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 48,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/111/064/1526/front_en.3.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 486
  },
  {
    "title": "Classic Dairy Margarine Spread",
    "description": "Soft easy-spread buttery margarine for everyday breakfast toast.",
    "price": 320,
    "originalPrice": 360,
    "discount": "12% OFF",
    "badge": "Organic",
    "isDeal": true,
    "unit": "250 g tub",
    "category": "Dairy & Eggs",
    "brand": "RuralHarvest",
    "gender": "N/A",
    "size": [
      "250 g tub"
    ],
    "color": [
      "Cream"
    ],
    "stockLevel": 67,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/111/500/1202/front_en.19.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 533
  },
  {
    "title": "Probiotic Kefir Cultured Drink",
    "description": "Tangy fermented dairy kefir rich in live gut-friendly cultures.",
    "price": 390,
    "originalPrice": null,
    "discount": null,
    "badge": "High Protein",
    "isDeal": false,
    "unit": "500 ml bottle",
    "category": "Dairy & Eggs",
    "brand": "FarmCream",
    "gender": "N/A",
    "size": [
      "500 ml bottle"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 86,
    "images": [
      "https://images.openfoodfacts.org/images/products/509/983/969/4899/front_fr.3.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 580
  },
  {
    "title": "Vanilla Mascarpone Dessert Cheese",
    "description": "Rich velvety mascarpone cream essential for classic tiramisu.",
    "price": 890,
    "originalPrice": null,
    "discount": null,
    "badge": "Pasteurized",
    "isDeal": false,
    "unit": "250 g tub",
    "category": "Dairy & Eggs",
    "brand": "MeadowGold",
    "gender": "N/A",
    "size": [
      "250 g tub"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 105,
    "images": [
      "https://images.openfoodfacts.org/images/products/03016954/front_en.19.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 627
  },
  {
    "title": "Creamy Coffee Whitener Powder",
    "description": "Rich non-lumpy creamer that enhances tea and morning coffee texture.",
    "price": 680,
    "originalPrice": 850,
    "discount": "20% OFF",
    "badge": "Farm Fresh",
    "isDeal": true,
    "unit": "400 g jar",
    "category": "Dairy & Eggs",
    "brand": "BudgetMart Dairy",
    "gender": "N/A",
    "size": [
      "400 g jar"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 124,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/111/011/2033/front_en.3.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 674
  },
  {
    "title": "Chilled Chicken Breast Fillets",
    "description": "Antibiotic-free skinless boneless chicken breast cuts for lean cooking.",
    "price": 980,
    "originalPrice": 1150,
    "discount": "15% OFF",
    "badge": "High Protein",
    "isDeal": true,
    "unit": "1 kg pack",
    "category": "Meat & Seafood",
    "brand": "ButcherPrime",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Pink"
    ],
    "stockLevel": 89,
    "images": [
      "https://images.openfoodfacts.org/images/products/931/064/509/2256/front_en.15.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 201
  },
  {
    "title": "Whole Cleaned Farm Chicken",
    "description": "Hygienically dressed whole chicken ideal for roasting or karahi cuts.",
    "price": 860,
    "originalPrice": null,
    "discount": null,
    "badge": "Lean Cut",
    "isDeal": false,
    "unit": "1.4 kg avg",
    "category": "Meat & Seafood",
    "brand": "HalalChoice",
    "gender": "N/A",
    "size": [
      "1.4 kg avg"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 108,
    "images": [
      "https://images.openfoodfacts.org/images/products/501/048/295/4710/front_en.9.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 248
  },
  {
    "title": "Chicken Karahi Cut (With Bone)",
    "description": "Traditional medium bone-in pieces cut specifically for Pakistani karahi.",
    "price": 790,
    "originalPrice": null,
    "discount": null,
    "badge": "Chef Select",
    "isDeal": false,
    "unit": "1 kg pack",
    "category": "Meat & Seafood",
    "brand": "BudgetMart Meats",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Chilled"
    ],
    "stockLevel": 127,
    "images": [
      "https://images.openfoodfacts.org/images/products/019/101/100/2043/front_en.23.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 295
  },
  {
    "title": "Juicy Chicken Drumsticks",
    "description": "Plump meaty chicken legs great for grilling, baking, and frying.",
    "price": 820,
    "originalPrice": 910,
    "discount": "10% OFF",
    "badge": "Fresh Chilled",
    "isDeal": true,
    "unit": "1 kg pack",
    "category": "Meat & Seafood",
    "brand": "FreshCut",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Silver"
    ],
    "stockLevel": 146,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/122/001/7768/front_en.3.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 342
  },
  {
    "title": "Boneless Chicken Thighs",
    "description": "Tender juicy thigh fillets perfect for tikka, stir-fry, and wraps.",
    "price": 920,
    "originalPrice": null,
    "discount": null,
    "badge": "Halal Certified",
    "isDeal": false,
    "unit": "1 kg pack",
    "category": "Meat & Seafood",
    "brand": "OceanCatch",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Pink"
    ],
    "stockLevel": 165,
    "images": [
      "https://images.openfoodfacts.org/images/products/20033491/front_en.19.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 389
  },
  {
    "title": "Chicken Party Wings",
    "description": "Meaty split wings ideal for buffalo glaze, BBQ, and crispy air frying.",
    "price": 680,
    "originalPrice": null,
    "discount": null,
    "badge": "High Protein",
    "isDeal": false,
    "unit": "1 kg pack",
    "category": "Meat & Seafood",
    "brand": "ButcherPrime",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 184,
    "images": [
      "https://images.openfoodfacts.org/images/products/000/031/000/1100/front_en.3.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 436
  },
  {
    "title": "Fresh Lean Chicken Mince (Qeema)",
    "description": "Finely ground chicken mince ready for kebabs, patties, and sauces.",
    "price": 540,
    "originalPrice": 660,
    "discount": "18% OFF",
    "badge": "Lean Cut",
    "isDeal": true,
    "unit": "500 g pack",
    "category": "Meat & Seafood",
    "brand": "HalalChoice",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Chilled"
    ],
    "stockLevel": 203,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/119/041/0712/front_en.3.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 483
  },
  {
    "title": "Chicken Tikka Cubes (Boneless)",
    "description": "Uniform boneless cubes prepped for skewers, handi, and curries.",
    "price": 560,
    "originalPrice": null,
    "discount": null,
    "badge": "Chef Select",
    "isDeal": false,
    "unit": "500 g pack",
    "category": "Meat & Seafood",
    "brand": "BudgetMart Meats",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Silver"
    ],
    "stockLevel": 222,
    "images": [
      "https://images.openfoodfacts.org/images/products/006/148/301/1433/front_en.4.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 530
  },
  {
    "title": "Chicken Lollipops Pack",
    "description": "Frenched wing drumsticks ready for spicy marinade and crispy frying.",
    "price": 490,
    "originalPrice": null,
    "discount": null,
    "badge": "Fresh Chilled",
    "isDeal": false,
    "unit": "500 g pack",
    "category": "Meat & Seafood",
    "brand": "FreshCut",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Pink"
    ],
    "stockLevel": 31,
    "images": [
      "https://images.openfoodfacts.org/images/products/505/655/071/1908/front_en.3.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 577
  },
  {
    "title": "Cleaned Chicken Liver (Kaleji)",
    "description": "Fresh tender poultry liver rich in iron for quick tawa masala.",
    "price": 390,
    "originalPrice": 440,
    "discount": "12% OFF",
    "badge": "Halal Certified",
    "isDeal": true,
    "unit": "500 g pack",
    "category": "Meat & Seafood",
    "brand": "OceanCatch",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 50,
    "images": [
      "https://images.openfoodfacts.org/images/products/003/582/611/2118/front_en.3.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 624
  },
  {
    "title": "Fresh Chicken Neck & Soup Bones",
    "description": "Flavorful soup bones ideal for rich yakhni and homemade broth.",
    "price": 310,
    "originalPrice": null,
    "discount": null,
    "badge": "High Protein",
    "isDeal": false,
    "unit": "1 kg pack",
    "category": "Meat & Seafood",
    "brand": "ButcherPrime",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Chilled"
    ],
    "stockLevel": 69,
    "images": [
      "https://images.openfoodfacts.org/images/products/005/193/336/2017/front_en.3.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 671
  },
  {
    "title": "Peri-Peri Marinated Chicken Breast",
    "description": "Zesty flame-ready marinated fillets crafted for fast skillet dinners.",
    "price": 690,
    "originalPrice": null,
    "discount": null,
    "badge": "Lean Cut",
    "isDeal": false,
    "unit": "500 g pack",
    "category": "Meat & Seafood",
    "brand": "HalalChoice",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Silver"
    ],
    "stockLevel": 88,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/111/013/9207/front_en.5.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 718
  },
  {
    "title": "BBQ Malai Boti Marinated Pack",
    "description": "Creamy mildly spiced boneless chicken ready for oven or charcoal grill.",
    "price": 720,
    "originalPrice": 900,
    "discount": "20% OFF",
    "badge": "Chef Select",
    "isDeal": true,
    "unit": "500 g pack",
    "category": "Meat & Seafood",
    "brand": "BudgetMart Meats",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Pink"
    ],
    "stockLevel": 107,
    "images": [
      "https://images.openfoodfacts.org/images/products/629/100/329/3191/front_en.3.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 765
  },
  {
    "title": "Lean Beef Mince (Qeema)",
    "description": "Freshly ground low-fat beef mince ideal for bolognese and chapli kebab.",
    "price": 790,
    "originalPrice": null,
    "discount": null,
    "badge": "Fresh Chilled",
    "isDeal": false,
    "unit": "500 g pack",
    "category": "Meat & Seafood",
    "brand": "FreshCut",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 126,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/111/060/4200/front_en.3.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 812
  },
  {
    "title": "Beef Boneless Curry Cubes",
    "description": "Tender trimmed beef cubes suited for slow-cooked nihari and korma.",
    "price": 1580,
    "originalPrice": null,
    "discount": null,
    "badge": "Halal Certified",
    "isDeal": false,
    "unit": "1 kg pack",
    "category": "Meat & Seafood",
    "brand": "OceanCatch",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Chilled"
    ],
    "stockLevel": 145,
    "images": [
      "https://images.openfoodfacts.org/images/products/008/523/911/7279/front_en.13.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 859
  },
  {
    "title": "Prime Beef Undercut (Tenderloin)",
    "description": "Ultra-tender premium steak cut prized for juicy pan-seared steaks.",
    "price": 1490,
    "originalPrice": 1750,
    "discount": "15% OFF",
    "badge": "High Protein",
    "isDeal": true,
    "unit": "500 g pack",
    "category": "Meat & Seafood",
    "brand": "ButcherPrime",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Silver"
    ],
    "stockLevel": 164,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/708/200/0033/front_en.53.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 56
  },
  {
    "title": "Beef Ribeye Steak Cut",
    "description": "Well-marbled rich ribeye cut ideal for high-heat grilling.",
    "price": 1350,
    "originalPrice": null,
    "discount": null,
    "badge": "Lean Cut",
    "isDeal": false,
    "unit": "400 g pack",
    "category": "Meat & Seafood",
    "brand": "HalalChoice",
    "gender": "N/A",
    "size": [
      "400 g pack"
    ],
    "color": [
      "Pink"
    ],
    "stockLevel": 183,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/708/200/0446/front_en.20.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 103
  },
  {
    "title": "Beef Sirloin Steak Strips",
    "description": "Quick-cooking tender beef strips perfect for fajitas and stir-fries.",
    "price": 1120,
    "originalPrice": null,
    "discount": null,
    "badge": "Chef Select",
    "isDeal": false,
    "unit": "500 g pack",
    "category": "Meat & Seafood",
    "brand": "BudgetMart Meats",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 202,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/708/200/0231/front_en.26.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 150
  },
  {
    "title": "Beef Nihari Shank (Bong)",
    "description": "Traditional marrow-rich shank cuts for authentic slow-simmered nihari.",
    "price": 1640,
    "originalPrice": 1820,
    "discount": "10% OFF",
    "badge": "Fresh Chilled",
    "isDeal": true,
    "unit": "1 kg pack",
    "category": "Meat & Seafood",
    "brand": "FreshCut",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Chilled"
    ],
    "stockLevel": 221,
    "images": [
      "https://images.openfoodfacts.org/images/products/505/717/295/4773/front_en.3.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 197
  },
  {
    "title": "Beef Marrow Soup Bones (Paya)",
    "description": "Selected beef marrow bones to create deep gelatinous rich broths.",
    "price": 980,
    "originalPrice": null,
    "discount": null,
    "badge": "Halal Certified",
    "isDeal": false,
    "unit": "1 kg pack",
    "category": "Meat & Seafood",
    "brand": "OceanCatch",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Silver"
    ],
    "stockLevel": 30,
    "images": [
      "https://images.openfoodfacts.org/images/products/570/038/086/0274/front_en.3.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 244
  },
  {
    "title": "Beef Pasanday Thin Slices",
    "description": "Pounded thin beef escalopes ready for creamy spicy pasanday.",
    "price": 960,
    "originalPrice": null,
    "discount": null,
    "badge": "High Protein",
    "isDeal": false,
    "unit": "500 g pack",
    "category": "Meat & Seafood",
    "brand": "ButcherPrime",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Pink"
    ],
    "stockLevel": 49,
    "images": [
      "https://images.openfoodfacts.org/images/products/761/710/021/8681/front_fr.14.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 291
  },
  {
    "title": "Beef Brisket Slow-Roast Cut",
    "description": "Flavorful beef brisket ideal for smoking, pot roast, or stews.",
    "price": 1520,
    "originalPrice": 1850,
    "discount": "18% OFF",
    "badge": "Lean Cut",
    "isDeal": true,
    "unit": "1 kg pack",
    "category": "Meat & Seafood",
    "brand": "HalalChoice",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 68,
    "images": [
      "https://images.openfoodfacts.org/images/products/506/005/099/8899/front_en.3.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 338
  },
  {
    "title": "Fresh Goat Mutton Mix Cut",
    "description": "Classic bone-in goat mutton selection for biryani, qorma, and karahi.",
    "price": 2390,
    "originalPrice": null,
    "discount": null,
    "badge": "Chef Select",
    "isDeal": false,
    "unit": "1 kg pack",
    "category": "Meat & Seafood",
    "brand": "BudgetMart Meats",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Chilled"
    ],
    "stockLevel": 87,
    "images": [
      "https://images.openfoodfacts.org/images/products/023/899/470/9351/front_en.3.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 385
  },
  {
    "title": "Mutton Leg (Raan) Whole",
    "description": "Whole fresh goat leg perfect for festive slow roasting and dawat.",
    "price": 4200,
    "originalPrice": null,
    "discount": null,
    "badge": "Fresh Chilled",
    "isDeal": false,
    "unit": "1.8 kg avg",
    "category": "Meat & Seafood",
    "brand": "FreshCut",
    "gender": "N/A",
    "size": [
      "1.8 kg avg"
    ],
    "color": [
      "Silver"
    ],
    "stockLevel": 106,
    "images": [
      "https://images.openfoodfacts.org/images/products/028/142/941/0599/front_en.3.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 432
  },
  {
    "title": "Mutton Boneless Cubes",
    "description": "Tender hand-trimmed mutton cubes ideal for creamy handi and skewers.",
    "price": 1450,
    "originalPrice": 1650,
    "discount": "12% OFF",
    "badge": "Halal Certified",
    "isDeal": true,
    "unit": "500 g pack",
    "category": "Meat & Seafood",
    "brand": "OceanCatch",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Pink"
    ],
    "stockLevel": 125,
    "images": [
      "https://images.openfoodfacts.org/images/products/099/031/260/5683/front_en.3.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 479
  },
  {
    "title": "Mutton Shoulder (Dasti) Cut",
    "description": "Succulent bone-in shoulder cuts prized for melt-in-mouth curries.",
    "price": 2480,
    "originalPrice": null,
    "discount": null,
    "badge": "High Protein",
    "isDeal": false,
    "unit": "1 kg pack",
    "category": "Meat & Seafood",
    "brand": "ButcherPrime",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 144,
    "images": [
      "https://images.openfoodfacts.org/images/products/474/022/300/1595/front_en.19.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 526
  },
  {
    "title": "Mutton Rib Chops (Chaamp)",
    "description": "Juicy mutton chops great for spiced pan fry and charcoal BBQ.",
    "price": 1390,
    "originalPrice": null,
    "discount": null,
    "badge": "Lean Cut",
    "isDeal": false,
    "unit": "500 g pack",
    "category": "Meat & Seafood",
    "brand": "HalalChoice",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Chilled"
    ],
    "stockLevel": 163,
    "images": [
      "https://images.openfoodfacts.org/images/products/025/243/040/6901/front_en.3.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 573
  },
  {
    "title": "Lean Mutton Mince (Qeema)",
    "description": "Finely minced fresh mutton for kofta, samosa filling, and seekh kebab.",
    "price": 1380,
    "originalPrice": 1730,
    "discount": "20% OFF",
    "badge": "Chef Select",
    "isDeal": true,
    "unit": "500 g pack",
    "category": "Meat & Seafood",
    "brand": "BudgetMart Meats",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Silver"
    ],
    "stockLevel": 182,
    "images": [
      "https://images.openfoodfacts.org/images/products/073/662/210/4108/front_en.3.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 620
  },
  {
    "title": "Mutton Trotters (Paya) Cleaned",
    "description": "Thoroughly cleaned goat trotters ready for rich overnight paya stew.",
    "price": 1150,
    "originalPrice": null,
    "discount": null,
    "badge": "Fresh Chilled",
    "isDeal": false,
    "unit": "4 pcs pack",
    "category": "Meat & Seafood",
    "brand": "FreshCut",
    "gender": "N/A",
    "size": [
      "4 pcs pack"
    ],
    "color": [
      "Pink"
    ],
    "stockLevel": 201,
    "images": [
      "https://images.openfoodfacts.org/images/products/026/301/650/9992/front_en.3.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 667
  },
  {
    "title": "Mutton Liver (Kaleji)",
    "description": "Fresh tender goat liver ideal for quick peppery breakfast fry.",
    "price": 1290,
    "originalPrice": null,
    "discount": null,
    "badge": "Halal Certified",
    "isDeal": false,
    "unit": "500 g pack",
    "category": "Meat & Seafood",
    "brand": "OceanCatch",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 220,
    "images": [
      "https://images.openfoodfacts.org/images/products/040/239/714/6840/front_en.3.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 714
  },
  {
    "title": "Fresh Lamb Shoulder Cubes",
    "description": "Rich tender lamb cubes suited for hearty stews and pulao.",
    "price": 1520,
    "originalPrice": null,
    "discount": null,
    "badge": "Lean Cut",
    "isDeal": false,
    "unit": "500 g pack",
    "category": "Meat & Seafood",
    "brand": "HalalChoice",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Silver"
    ],
    "stockLevel": 48,
    "images": [
      "https://images.openfoodfacts.org/images/products/026/301/650/7493/front_en.3.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 808
  },
  {
    "title": "Fresh Rohu Fish Steaks",
    "description": "Local river Rohu steaks cleaned and cut for classic crispy masala fry.",
    "price": 1180,
    "originalPrice": null,
    "discount": null,
    "badge": "Chef Select",
    "isDeal": false,
    "unit": "1 kg pack",
    "category": "Meat & Seafood",
    "brand": "BudgetMart Meats",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Pink"
    ],
    "stockLevel": 67,
    "images": [
      "https://images.openfoodfacts.org/images/products/872/019/557/2015/front_en.3.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 855
  },
  {
    "title": "Boneless Surmai (Kingfish) Fillets",
    "description": "Firm meaty kingfish steaks ideal for grilling, baking, and curries.",
    "price": 1490,
    "originalPrice": 1660,
    "discount": "10% OFF",
    "badge": "Fresh Chilled",
    "isDeal": true,
    "unit": "500 g pack",
    "category": "Meat & Seafood",
    "brand": "FreshCut",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 86,
    "images": [
      "https://images.openfoodfacts.org/images/products/406/145/972/0402/front_en.9.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 52
  },
  {
    "title": "Fresh Pomfret (Paplet) Whole",
    "description": "Delicate white-flesh pomfret prized for light pan-searing and steaming.",
    "price": 1650,
    "originalPrice": null,
    "discount": null,
    "badge": "Halal Certified",
    "isDeal": false,
    "unit": "500 g pack",
    "category": "Meat & Seafood",
    "brand": "OceanCatch",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Chilled"
    ],
    "stockLevel": 105,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/971/418/0136/front_en.3.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 99
  },
  {
    "title": "Fresh Rahu Whole Cleaned",
    "description": "Cleaned freshwater whole Rohu fish ready for stuffing or steak slicing.",
    "price": 1590,
    "originalPrice": null,
    "discount": null,
    "badge": "High Protein",
    "isDeal": false,
    "unit": "1.5 kg avg",
    "category": "Meat & Seafood",
    "brand": "ButcherPrime",
    "gender": "N/A",
    "size": [
      "1.5 kg avg"
    ],
    "color": [
      "Silver"
    ],
    "stockLevel": 124,
    "images": [
      "https://images.openfoodfacts.org/images/products/629/400/860/8694/front_en.3.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 146
  },
  {
    "title": "Fresh Salmon Fillet Skin-On",
    "description": "Omega-3 rich Atlantic salmon fillet with flaky buttery texture.",
    "price": 2250,
    "originalPrice": 2740,
    "discount": "18% OFF",
    "badge": "Lean Cut",
    "isDeal": true,
    "unit": "350 g pack",
    "category": "Meat & Seafood",
    "brand": "HalalChoice",
    "gender": "N/A",
    "size": [
      "350 g pack"
    ],
    "color": [
      "Pink"
    ],
    "stockLevel": 143,
    "images": [
      "https://images.openfoodfacts.org/images/products/00196260/front_en.3.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 193
  },
  {
    "title": "Fresh White Snapper Fillets",
    "description": "Mild sweet white snapper ideal for herb lemon oven baking.",
    "price": 1420,
    "originalPrice": null,
    "discount": null,
    "badge": "Chef Select",
    "isDeal": false,
    "unit": "500 g pack",
    "category": "Meat & Seafood",
    "brand": "BudgetMart Meats",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 162,
    "images": [
      "https://images.openfoodfacts.org/images/products/630/090/022/0190/front_en.3.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 240
  },
  {
    "title": "Cleaned Medium Tiger Prawns",
    "description": "Deveined firm coastal prawns ready for garlic butter pasta and karahi.",
    "price": 1790,
    "originalPrice": null,
    "discount": null,
    "badge": "Fresh Chilled",
    "isDeal": false,
    "unit": "500 g pack",
    "category": "Meat & Seafood",
    "brand": "FreshCut",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Chilled"
    ],
    "stockLevel": 181,
    "images": [
      "https://images.openfoodfacts.org/images/products/433/561/943/2253/front_de.3.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 287
  },
  {
    "title": "Fresh Red Tilapia Fillets",
    "description": "Mild lean boneless tilapia fillets perfect for quick weekday tacos.",
    "price": 990,
    "originalPrice": null,
    "discount": null,
    "badge": "High Protein",
    "isDeal": false,
    "unit": "500 g pack",
    "category": "Meat & Seafood",
    "brand": "ButcherPrime",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Pink"
    ],
    "stockLevel": 219,
    "images": [
      "https://images.openfoodfacts.org/images/products/025/127/150/7631/front_en.6.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 381
  },
  {
    "title": "Mackerel (Bangra) Cleaned Fish",
    "description": "Flavorful oil-rich mackerel great for grilled lemon spice recipes.",
    "price": 890,
    "originalPrice": null,
    "discount": null,
    "badge": "Lean Cut",
    "isDeal": false,
    "unit": "500 g pack",
    "category": "Meat & Seafood",
    "brand": "HalalChoice",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 28,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/050/216/1177/front_en.3.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 428
  },
  {
    "title": "Fresh Finger Fish Strips",
    "description": "Boneless white fish batons ready for battering and crispy frying.",
    "price": 1050,
    "originalPrice": 1310,
    "discount": "20% OFF",
    "badge": "Chef Select",
    "isDeal": true,
    "unit": "500 g pack",
    "category": "Meat & Seafood",
    "brand": "BudgetMart Meats",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Chilled"
    ],
    "stockLevel": 47,
    "images": [
      "https://images.openfoodfacts.org/images/products/900/869/542/1323/front_en.4.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 475
  },
  {
    "title": "Cleaned Squid Calamari Rings",
    "description": "Tender prepped calamari rings ideal for crispy starters and seafood pasta.",
    "price": 1350,
    "originalPrice": null,
    "discount": null,
    "badge": "Fresh Chilled",
    "isDeal": false,
    "unit": "400 g pack",
    "category": "Meat & Seafood",
    "brand": "FreshCut",
    "gender": "N/A",
    "size": [
      "400 g pack"
    ],
    "color": [
      "Silver"
    ],
    "stockLevel": 66,
    "images": [
      "https://images.openfoodfacts.org/images/products/007/573/029/3633/front_en.3.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 522
  },
  {
    "title": "Fresh Blue Crab Halves",
    "description": "Sweet coastal crab halves cleaned for aromatic pepper crab curry.",
    "price": 1190,
    "originalPrice": null,
    "discount": null,
    "badge": "Halal Certified",
    "isDeal": false,
    "unit": "500 g pack",
    "category": "Meat & Seafood",
    "brand": "OceanCatch",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Pink"
    ],
    "stockLevel": 85,
    "images": [
      "https://images.openfoodfacts.org/images/products/003/621/796/9007/front_en.3.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 569
  },
  {
    "title": "Beef Breakfast Sausages",
    "description": "Seasoned smoked beef sausages ideal for hearty skillet breakfasts.",
    "price": 590,
    "originalPrice": 690,
    "discount": "15% OFF",
    "badge": "High Protein",
    "isDeal": true,
    "unit": "250 g pack",
    "category": "Meat & Seafood",
    "brand": "ButcherPrime",
    "gender": "N/A",
    "size": [
      "250 g pack"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 104,
    "images": [
      "https://images.openfoodfacts.org/images/products/085/323/400/1066/front_en.5.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 616
  },
  {
    "title": "Chicken Garlic Sausages",
    "description": "Savory mildly spiced chicken sausages ready to pan sear or grill.",
    "price": 480,
    "originalPrice": null,
    "discount": null,
    "badge": "Lean Cut",
    "isDeal": false,
    "unit": "250 g pack",
    "category": "Meat & Seafood",
    "brand": "HalalChoice",
    "gender": "N/A",
    "size": [
      "250 g pack"
    ],
    "color": [
      "Chilled"
    ],
    "stockLevel": 123,
    "images": [
      "https://images.openfoodfacts.org/images/products/003/318/606/1138/front_en.3.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 663
  },
  {
    "title": "Smoked Chicken Deli Slices",
    "description": "Thinly sliced tender deli breast ready for club sandwiches and wraps.",
    "price": 520,
    "originalPrice": null,
    "discount": null,
    "badge": "Chef Select",
    "isDeal": false,
    "unit": "200 g pack",
    "category": "Meat & Seafood",
    "brand": "BudgetMart Meats",
    "gender": "N/A",
    "size": [
      "200 g pack"
    ],
    "color": [
      "Silver"
    ],
    "stockLevel": 142,
    "images": [
      "https://images.openfoodfacts.org/images/products/505/754/586/4302/front_en.59.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 710
  },
  {
    "title": "Beef Pepperoni Deli Slices",
    "description": "Classic spiced halal beef pepperoni slices perfect for homemade pizza.",
    "price": 640,
    "originalPrice": 710,
    "discount": "10% OFF",
    "badge": "Fresh Chilled",
    "isDeal": true,
    "unit": "150 g pack",
    "category": "Meat & Seafood",
    "brand": "FreshCut",
    "gender": "N/A",
    "size": [
      "150 g pack"
    ],
    "color": [
      "Pink"
    ],
    "stockLevel": 161,
    "images": [
      "https://images.openfoodfacts.org/images/products/019/190/795/3503/front_en.3.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 757
  },
  {
    "title": "Smoked Turkey Breast Slices",
    "description": "Lean slow-smoked turkey cold cuts ideal for wholesome lunch wraps.",
    "price": 780,
    "originalPrice": null,
    "discount": null,
    "badge": "Halal Certified",
    "isDeal": false,
    "unit": "200 g pack",
    "category": "Meat & Seafood",
    "brand": "OceanCatch",
    "gender": "N/A",
    "size": [
      "200 g pack"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 180,
    "images": [
      "https://images.openfoodfacts.org/images/products/931/064/535/1339/front_en.3.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 804
  },
  {
    "title": "Golden Crust Multigrain Bread",
    "description": "Slow-fermented sandwich bread with flaxseed, chia, oats, and sunflower seeds.",
    "price": 210,
    "originalPrice": 260,
    "discount": "18% OFF",
    "badge": "Soft & Fresh",
    "isDeal": true,
    "unit": "750 g loaf",
    "category": "Bakery",
    "brand": "FlourCraft",
    "gender": "N/A",
    "size": [
      "750 g loaf"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 126,
    "images": [
      "https://images.openfoodfacts.org/images/products/000/992/400/0080/front_en.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 284
  },
  {
    "title": "Classic White Sandwich Bread",
    "description": "Fluffy everyday white loaf baked soft for toast and school lunches.",
    "price": 180,
    "originalPrice": null,
    "discount": null,
    "badge": "Chef Recipe",
    "isDeal": false,
    "unit": "700 g loaf",
    "category": "Bakery",
    "brand": "BudgetMart Bakery",
    "gender": "N/A",
    "size": [
      "700 g loaf"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 145,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/111/015/2909/front_en.5.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 331
  },
  {
    "title": "Whole Wheat Brown Bread",
    "description": "High-fiber 100% chakki whole wheat bread with hearty nutty taste.",
    "price": 195,
    "originalPrice": null,
    "discount": null,
    "badge": "Baked Today",
    "isDeal": false,
    "unit": "700 g loaf",
    "category": "Bakery",
    "brand": "Golden Crust",
    "gender": "N/A",
    "size": [
      "700 g loaf"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 164,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/412/600/8931/front_en.9.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 378
  },
  {
    "title": "Thick Cut Milky Bread",
    "description": "Extra-soft milk-enriched thick slices perfect for French toast.",
    "price": 220,
    "originalPrice": 250,
    "discount": "12% OFF",
    "badge": "Whole Grain",
    "isDeal": true,
    "unit": "750 g loaf",
    "category": "Bakery",
    "brand": "ArtisanOven",
    "gender": "N/A",
    "size": [
      "750 g loaf"
    ],
    "color": [
      "Cream"
    ],
    "stockLevel": 183,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/113/012/0048/front_en.8.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 425
  },
  {
    "title": "Low-Carb Bran Diet Bread",
    "description": "Light wheat-bran loaf crafted for high-fiber balanced breakfasts.",
    "price": 230,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "500 g loaf",
    "category": "Bakery",
    "brand": "DailyBake",
    "gender": "N/A",
    "size": [
      "500 g loaf"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 202,
    "images": [
      "https://images.openfoodfacts.org/images/products/503/554/010/0021/front_en.3.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 472
  },
  {
    "title": "Sugar-Free Diabetic Bread",
    "description": "No-added-sugar whole grain bread formulated for controlled glycemic diets.",
    "price": 250,
    "originalPrice": null,
    "discount": null,
    "badge": "Soft & Fresh",
    "isDeal": false,
    "unit": "500 g loaf",
    "category": "Bakery",
    "brand": "FlourCraft",
    "gender": "N/A",
    "size": [
      "500 g loaf"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 221,
    "images": [
      "https://images.openfoodfacts.org/images/products/007/131/400/1854/front_en.6.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 519
  },
  {
    "title": "Soft Garlic Herb Baguette",
    "description": "Crusty French baguette brushed with aromatic garlic herb butter.",
    "price": 240,
    "originalPrice": 300,
    "discount": "20% OFF",
    "badge": "Chef Recipe",
    "isDeal": true,
    "unit": "250 g loaf",
    "category": "Bakery",
    "brand": "BudgetMart Bakery",
    "gender": "N/A",
    "size": [
      "250 g loaf"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 30,
    "images": [
      "https://images.openfoodfacts.org/images/products/005/100/007/5468/front_en.8.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 566
  },
  {
    "title": "Classic French Baguette",
    "description": "Crisp golden crust with airy soft crumb for soups and bruschetta.",
    "price": 220,
    "originalPrice": null,
    "discount": null,
    "badge": "Baked Today",
    "isDeal": false,
    "unit": "300 g loaf",
    "category": "Bakery",
    "brand": "Golden Crust",
    "gender": "N/A",
    "size": [
      "300 g loaf"
    ],
    "color": [
      "Cream"
    ],
    "stockLevel": 49,
    "images": [
      "https://images.openfoodfacts.org/images/products/008/500/138/1211/front_en.3.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 613
  },
  {
    "title": "Artisan Sourdough Boule",
    "description": "Naturally leavened 24-hour fermented sourdough with tangy crust.",
    "price": 490,
    "originalPrice": null,
    "discount": null,
    "badge": "Whole Grain",
    "isDeal": false,
    "unit": "500 g loaf",
    "category": "Bakery",
    "brand": "ArtisanOven",
    "gender": "N/A",
    "size": [
      "500 g loaf"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 68,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/410/007/4410/front_en.3.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 660
  },
  {
    "title": "Ciabatta Olive Oil Loaf",
    "description": "Rustic Italian ciabatta loaf with open crumb perfect for paninis.",
    "price": 340,
    "originalPrice": 400,
    "discount": "15% OFF",
    "badge": "Bestseller",
    "isDeal": true,
    "unit": "350 g loaf",
    "category": "Bakery",
    "brand": "DailyBake",
    "gender": "N/A",
    "size": [
      "350 g loaf"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 87,
    "images": [
      "https://images.openfoodfacts.org/images/products/00267953/front_en.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 707
  },
  {
    "title": "Sesame Burger Buns",
    "description": "Pillow-soft toasted sesame buns built to hold juicy burger patties.",
    "price": 180,
    "originalPrice": null,
    "discount": null,
    "badge": "Soft & Fresh",
    "isDeal": false,
    "unit": "4 pcs pack",
    "category": "Bakery",
    "brand": "FlourCraft",
    "gender": "N/A",
    "size": [
      "4 pcs pack"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 106,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/412/601/8220/front_en.11.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 754
  },
  {
    "title": "Brioche Gourmet Burger Buns",
    "description": "Rich buttery golden brioche buns for café-style burgers at home.",
    "price": 290,
    "originalPrice": null,
    "discount": null,
    "badge": "Chef Recipe",
    "isDeal": false,
    "unit": "4 pcs pack",
    "category": "Bakery",
    "brand": "BudgetMart Bakery",
    "gender": "N/A",
    "size": [
      "4 pcs pack"
    ],
    "color": [
      "Cream"
    ],
    "stockLevel": 125,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/939/693/4929/front_en.4.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 801
  },
  {
    "title": "Soft Hot Dog Sub Rolls",
    "description": "Tender elongated sub rolls ideal for sausages and chicken rolls.",
    "price": 175,
    "originalPrice": 190,
    "discount": "10% OFF",
    "badge": "Baked Today",
    "isDeal": true,
    "unit": "4 pcs pack",
    "category": "Bakery",
    "brand": "Golden Crust",
    "gender": "N/A",
    "size": [
      "4 pcs pack"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 144,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/111/003/3871/front_en.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 848
  },
  {
    "title": "Whole Wheat Pita Bread",
    "description": "Soft pocket pita flatbread ideal for shawarma, hummus, and wraps.",
    "price": 210,
    "originalPrice": null,
    "discount": null,
    "badge": "Whole Grain",
    "isDeal": false,
    "unit": "5 pcs pack",
    "category": "Bakery",
    "brand": "ArtisanOven",
    "gender": "N/A",
    "size": [
      "5 pcs pack"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 163,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/412/600/9006/front_en.3.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 45
  },
  {
    "title": "Classic Arabic Pita Bread",
    "description": "Freshly baked soft flatbread pockets suited for Mediterranean dips.",
    "price": 195,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "6 pcs pack",
    "category": "Bakery",
    "brand": "DailyBake",
    "gender": "N/A",
    "size": [
      "6 pcs pack"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 182,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/591/103/1028/front_en.6.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 92
  },
  {
    "title": "Flour Tortilla Wraps Large",
    "description": "Soft pliable wheat tortillas perfect for quesadillas and roll wraps.",
    "price": 360,
    "originalPrice": 440,
    "discount": "18% OFF",
    "badge": "Soft & Fresh",
    "isDeal": true,
    "unit": "8 pcs pack",
    "category": "Bakery",
    "brand": "FlourCraft",
    "gender": "N/A",
    "size": [
      "8 pcs pack"
    ],
    "color": [
      "Cream"
    ],
    "stockLevel": 201,
    "images": [
      "https://images.openfoodfacts.org/images/products/501/025/159/0972/front_en.24.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 139
  },
  {
    "title": "Whole Wheat Tortilla Wraps",
    "description": "Wholesome fiber-rich wraps ideal for healthy grilled chicken rolls.",
    "price": 390,
    "originalPrice": null,
    "discount": null,
    "badge": "Chef Recipe",
    "isDeal": false,
    "unit": "8 pcs pack",
    "category": "Bakery",
    "brand": "BudgetMart Bakery",
    "gender": "N/A",
    "size": [
      "8 pcs pack"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 220,
    "images": [
      "https://images.openfoodfacts.org/images/products/20501396/front_pl.61.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 186
  },
  {
    "title": "Plain New York Bagels",
    "description": "Chewy boiled-and-baked bagels delicious toasted with cream cheese.",
    "price": 380,
    "originalPrice": null,
    "discount": null,
    "badge": "Baked Today",
    "isDeal": false,
    "unit": "4 pcs pack",
    "category": "Bakery",
    "brand": "Golden Crust",
    "gender": "N/A",
    "size": [
      "4 pcs pack"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 29,
    "images": [
      "https://images.openfoodfacts.org/images/products/000/612/127/7079/front_en.3.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 233
  },
  {
    "title": "Sesame Seed Bagels",
    "description": "Classic bagels generously coated with toasted sesame seeds.",
    "price": 410,
    "originalPrice": 470,
    "discount": "12% OFF",
    "badge": "Whole Grain",
    "isDeal": true,
    "unit": "4 pcs pack",
    "category": "Bakery",
    "brand": "ArtisanOven",
    "gender": "N/A",
    "size": [
      "4 pcs pack"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 48,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/410/007/8081/front_en.10.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 280
  },
  {
    "title": "Traditional Tandoori Kulcha Pack",
    "description": "Soft pillowy tandoor-style kulchas ready to warm with channay.",
    "price": 220,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "4 pcs pack",
    "category": "Bakery",
    "brand": "DailyBake",
    "gender": "N/A",
    "size": [
      "4 pcs pack"
    ],
    "color": [
      "Cream"
    ],
    "stockLevel": 67,
    "images": [
      "https://images.openfoodfacts.org/images/products/070/046/164/9618/front_en.11.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 327
  },
  {
    "title": "Garlic Coriander Naan Pack",
    "description": "Soft blistered flatbreads brushed with fresh garlic and coriander.",
    "price": 260,
    "originalPrice": null,
    "discount": null,
    "badge": "Soft & Fresh",
    "isDeal": false,
    "unit": "4 pcs pack",
    "category": "Bakery",
    "brand": "FlourCraft",
    "gender": "N/A",
    "size": [
      "4 pcs pack"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 86,
    "images": [
      "https://images.openfoodfacts.org/images/products/405/648/904/6769/front_en.3.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 374
  },
  {
    "title": "All-Butter Flaky Croissants",
    "description": "Golden multi-layered French butter croissants baked crisp and airy.",
    "price": 480,
    "originalPrice": 600,
    "discount": "20% OFF",
    "badge": "Chef Recipe",
    "isDeal": true,
    "unit": "4 pcs pack",
    "category": "Bakery",
    "brand": "BudgetMart Bakery",
    "gender": "N/A",
    "size": [
      "4 pcs pack"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 105,
    "images": [
      "https://images.openfoodfacts.org/images/products/003/450/015/2204/front_en.7.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 421
  },
  {
    "title": "Chocolate Filled Croissants",
    "description": "Tender flaky pain au chocolat filled with rich dark chocolate batons.",
    "price": 320,
    "originalPrice": null,
    "discount": null,
    "badge": "Baked Today",
    "isDeal": false,
    "unit": "2 pcs pack",
    "category": "Bakery",
    "brand": "Golden Crust",
    "gender": "N/A",
    "size": [
      "2 pcs pack"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 124,
    "images": [
      "https://images.openfoodfacts.org/images/products/327/016/082/2065/front_nl.49.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 468
  },
  {
    "title": "Almond Frangipane Croissant",
    "description": "Twice-baked butter croissant topped with sweet toasted almond cream.",
    "price": 420,
    "originalPrice": null,
    "discount": null,
    "badge": "Whole Grain",
    "isDeal": false,
    "unit": "2 pcs pack",
    "category": "Bakery",
    "brand": "ArtisanOven",
    "gender": "N/A",
    "size": [
      "2 pcs pack"
    ],
    "color": [
      "Cream"
    ],
    "stockLevel": 143,
    "images": [
      "https://images.openfoodfacts.org/images/products/005/254/806/6666/front_en.8.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 515
  },
  {
    "title": "Cinnamon Sugar Swirl Rolls",
    "description": "Soft brioche rolls swirled with cinnamon spice and cream glaze.",
    "price": 460,
    "originalPrice": 540,
    "discount": "15% OFF",
    "badge": "Bestseller",
    "isDeal": true,
    "unit": "4 pcs pack",
    "category": "Bakery",
    "brand": "DailyBake",
    "gender": "N/A",
    "size": [
      "4 pcs pack"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 162,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/308/780/3204/front_en.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 562
  },
  {
    "title": "Double Chocolate Muffins",
    "description": "Moist cocoa muffins studded generously with dark chocolate chips.",
    "price": 390,
    "originalPrice": null,
    "discount": null,
    "badge": "Soft & Fresh",
    "isDeal": false,
    "unit": "4 pcs pack",
    "category": "Bakery",
    "brand": "FlourCraft",
    "gender": "N/A",
    "size": [
      "4 pcs pack"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 181,
    "images": [
      "https://images.openfoodfacts.org/images/products/10232781/front_en.6.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 609
  },
  {
    "title": "Fresh Blueberry Bakery Muffins",
    "description": "Fluffy vanilla muffins bursting with sweet juicy blueberries.",
    "price": 420,
    "originalPrice": null,
    "discount": null,
    "badge": "Chef Recipe",
    "isDeal": false,
    "unit": "4 pcs pack",
    "category": "Bakery",
    "brand": "BudgetMart Bakery",
    "gender": "N/A",
    "size": [
      "4 pcs pack"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 200,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/398/711/1430/front_en.3.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 656
  },
  {
    "title": "Banana Walnut Loaf Cake",
    "description": "Tender spiced banana bread packed with crunchy toasted walnuts.",
    "price": 490,
    "originalPrice": 540,
    "discount": "10% OFF",
    "badge": "Baked Today",
    "isDeal": true,
    "unit": "400 g loaf",
    "category": "Bakery",
    "brand": "Golden Crust",
    "gender": "N/A",
    "size": [
      "400 g loaf"
    ],
    "color": [
      "Cream"
    ],
    "stockLevel": 219,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/157/171/1257/front_en.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 703
  },
  {
    "title": "Classic Marble Tea Cake",
    "description": "Soft buttery vanilla and cocoa swirled cake perfect for evening chai.",
    "price": 380,
    "originalPrice": null,
    "discount": null,
    "badge": "Whole Grain",
    "isDeal": false,
    "unit": "350 g loaf",
    "category": "Bakery",
    "brand": "ArtisanOven",
    "gender": "N/A",
    "size": [
      "350 g loaf"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 28,
    "images": [
      "https://images.openfoodfacts.org/images/products/20476137/front_en.3.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 750
  },
  {
    "title": "Fruit & Almond Pound Cake",
    "description": "Rich dense tea-time loaf dotted with candied fruit and almonds.",
    "price": 460,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "400 g loaf",
    "category": "Bakery",
    "brand": "DailyBake",
    "gender": "N/A",
    "size": [
      "400 g loaf"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 47,
    "images": [
      "https://images.openfoodfacts.org/images/products/089/353/600/2750/front_en.3.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 797
  },
  {
    "title": "Lemon Glazed Drizzle Cake",
    "description": "Zesty moist citrus sponge topped with tangy sweet lemon icing.",
    "price": 440,
    "originalPrice": 540,
    "discount": "18% OFF",
    "badge": "Soft & Fresh",
    "isDeal": true,
    "unit": "350 g loaf",
    "category": "Bakery",
    "brand": "FlourCraft",
    "gender": "N/A",
    "size": [
      "350 g loaf"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 66,
    "images": [
      "https://images.openfoodfacts.org/images/products/081/001/960/3662/front_en.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 844
  },
  {
    "title": "Chocolate Fudge Brownie Box",
    "description": "Chewy crinkle-top dark chocolate brownies rich with fudgy center.",
    "price": 650,
    "originalPrice": null,
    "discount": null,
    "badge": "Chef Recipe",
    "isDeal": false,
    "unit": "6 pcs box",
    "category": "Bakery",
    "brand": "BudgetMart Bakery",
    "gender": "N/A",
    "size": [
      "6 pcs box"
    ],
    "color": [
      "Cream"
    ],
    "stockLevel": 85,
    "images": [
      "https://images.openfoodfacts.org/images/products/00273116/front_en.6.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 41
  },
  {
    "title": "Assorted Glazed Donuts Box",
    "description": "Freshly glazed ring donuts in chocolate, vanilla, and strawberry.",
    "price": 690,
    "originalPrice": null,
    "discount": null,
    "badge": "Baked Today",
    "isDeal": false,
    "unit": "6 pcs box",
    "category": "Bakery",
    "brand": "Golden Crust",
    "gender": "N/A",
    "size": [
      "6 pcs box"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 104,
    "images": [
      "https://images.openfoodfacts.org/images/products/003/582/620/4097/front_en.3.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 88
  },
  {
    "title": "Classic Red Velvet Cupcakes",
    "description": "Soft cocoa-tinted red velvet cupcakes crowned with cream frosting.",
    "price": 580,
    "originalPrice": 660,
    "discount": "12% OFF",
    "badge": "Whole Grain",
    "isDeal": true,
    "unit": "4 pcs box",
    "category": "Bakery",
    "brand": "ArtisanOven",
    "gender": "N/A",
    "size": [
      "4 pcs box"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 123,
    "images": [
      "https://images.openfoodfacts.org/images/products/00500241/front_en.5.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 135
  },
  {
    "title": "Salted Butter Shortbread",
    "description": "Melt-in-mouth crumbly butter biscuits baked golden brown.",
    "price": 360,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "250 g box",
    "category": "Bakery",
    "brand": "DailyBake",
    "gender": "N/A",
    "size": [
      "250 g box"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 142,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/123/100/0117/front_en.12.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 182
  },
  {
    "title": "Traditional Bakery Fruit Rusk",
    "description": "Crisp twice-baked cardamom tea rusks ideal for dipping in doodh patti.",
    "price": 290,
    "originalPrice": null,
    "discount": null,
    "badge": "Soft & Fresh",
    "isDeal": false,
    "unit": "400 g pack",
    "category": "Bakery",
    "brand": "FlourCraft",
    "gender": "N/A",
    "size": [
      "400 g pack"
    ],
    "color": [
      "Cream"
    ],
    "stockLevel": 161,
    "images": [
      "https://images.openfoodfacts.org/images/products/067/099/900/2387/front_fr.3.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 229
  },
  {
    "title": "Sugar-Free Crispy Tea Rusk",
    "description": "Crunchy whole-wheat diet rusks baked with zero refined sugar.",
    "price": 320,
    "originalPrice": 400,
    "discount": "20% OFF",
    "badge": "Chef Recipe",
    "isDeal": true,
    "unit": "350 g pack",
    "category": "Bakery",
    "brand": "BudgetMart Bakery",
    "gender": "N/A",
    "size": [
      "350 g pack"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 180,
    "images": [
      "https://images.openfoodfacts.org/images/products/507/000/371/6319/front_en.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 276
  },
  {
    "title": "Bakery Zeera Salt Biscuits",
    "description": "Flaky savory cumin butter cookies baked fresh every morning.",
    "price": 270,
    "originalPrice": null,
    "discount": null,
    "badge": "Baked Today",
    "isDeal": false,
    "unit": "250 g pack",
    "category": "Bakery",
    "brand": "Golden Crust",
    "gender": "N/A",
    "size": [
      "250 g pack"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 199,
    "images": [
      "https://images.openfoodfacts.org/images/products/749/181/080/1773/front_en.3.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 323
  },
  {
    "title": "Sweet Coconut Macaroons",
    "description": "Golden chewy toasted coconut bites lightly crisp outside.",
    "price": 340,
    "originalPrice": null,
    "discount": null,
    "badge": "Whole Grain",
    "isDeal": false,
    "unit": "200 g pack",
    "category": "Bakery",
    "brand": "ArtisanOven",
    "gender": "N/A",
    "size": [
      "200 g pack"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 218,
    "images": [
      "https://images.openfoodfacts.org/images/products/00976732/front_en.8.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 370
  },
  {
    "title": "Thin-Crust Pizza Bases",
    "description": "Pre-baked crispy dough bases ready for quick 10-minute home pizza.",
    "price": 240,
    "originalPrice": 280,
    "discount": "15% OFF",
    "badge": "Bestseller",
    "isDeal": true,
    "unit": "2 pcs pack",
    "category": "Bakery",
    "brand": "DailyBake",
    "gender": "N/A",
    "size": [
      "2 pcs pack"
    ],
    "color": [
      "Cream"
    ],
    "stockLevel": 27,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/570/200/0073/front_en.8.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 417
  },
  {
    "title": "Thick Pan Pizza Bases",
    "description": "Fluffy golden pan bases ideal for cheesy deep-dish family nights.",
    "price": 260,
    "originalPrice": null,
    "discount": null,
    "badge": "Soft & Fresh",
    "isDeal": false,
    "unit": "2 pcs pack",
    "category": "Bakery",
    "brand": "FlourCraft",
    "gender": "N/A",
    "size": [
      "2 pcs pack"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 46,
    "images": [
      "https://images.openfoodfacts.org/images/products/00336208/front_en.18.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 464
  },
  {
    "title": "Fresh Golden Breadcrumbs",
    "description": "Fine dried bakery crumbs perfect for crispy cutlets and nuggets.",
    "price": 180,
    "originalPrice": null,
    "discount": null,
    "badge": "Chef Recipe",
    "isDeal": false,
    "unit": "250 g pack",
    "category": "Bakery",
    "brand": "BudgetMart Bakery",
    "gender": "N/A",
    "size": [
      "250 g pack"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 65,
    "images": [
      "https://images.openfoodfacts.org/images/products/500/016/905/5885/front_en.3.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 511
  },
  {
    "title": "Japanese Panko Breadcrumbs",
    "description": "Coarse light crispy breadcrumbs for extra crunchy fried coatings.",
    "price": 290,
    "originalPrice": 320,
    "discount": "10% OFF",
    "badge": "Baked Today",
    "isDeal": true,
    "unit": "200 g pack",
    "category": "Bakery",
    "brand": "Golden Crust",
    "gender": "N/A",
    "size": [
      "200 g pack"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 84,
    "images": [
      "https://images.openfoodfacts.org/images/products/501/102/301/0001/front_en.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 558
  },
  {
    "title": "Puff Pastry Ready Sheets",
    "description": "Flaky laminated butter pastry sheets for patties, pies, and tarts.",
    "price": 380,
    "originalPrice": null,
    "discount": null,
    "badge": "Whole Grain",
    "isDeal": false,
    "unit": "400 g pack",
    "category": "Bakery",
    "brand": "ArtisanOven",
    "gender": "N/A",
    "size": [
      "400 g pack"
    ],
    "color": [
      "Cream"
    ],
    "stockLevel": 103,
    "images": [
      "https://images.openfoodfacts.org/images/products/00664363/front_en.10.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 605
  },
  {
    "title": "Sweet Dinner Milk Rolls",
    "description": "Soft pull-apart glazed dinner rolls ideal for sliders and soups.",
    "price": 210,
    "originalPrice": 260,
    "discount": "18% OFF",
    "badge": "Soft & Fresh",
    "isDeal": true,
    "unit": "6 pcs pack",
    "category": "Bakery",
    "brand": "FlourCraft",
    "gender": "N/A",
    "size": [
      "6 pcs pack"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 141,
    "images": [
      "https://images.openfoodfacts.org/images/products/006/872/100/2086/front_en.8.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 699
  },
  {
    "title": "Oat & Honey Breakfast Cookies",
    "description": "Hearty wholesome baked cookies sweetened naturally with honey.",
    "price": 350,
    "originalPrice": null,
    "discount": null,
    "badge": "Chef Recipe",
    "isDeal": false,
    "unit": "250 g pack",
    "category": "Bakery",
    "brand": "BudgetMart Bakery",
    "gender": "N/A",
    "size": [
      "250 g pack"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 160,
    "images": [
      "https://images.openfoodfacts.org/images/products/356/007/115/1423/front_en.110.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 746
  },
  {
    "title": "Chocolate Chip Soft Cookies",
    "description": "Thick chewy bakery cookies packed with semi-sweet chocolate chunks.",
    "price": 430,
    "originalPrice": null,
    "discount": null,
    "badge": "Baked Today",
    "isDeal": false,
    "unit": "6 pcs pack",
    "category": "Bakery",
    "brand": "Golden Crust",
    "gender": "N/A",
    "size": [
      "6 pcs pack"
    ],
    "color": [
      "Cream"
    ],
    "stockLevel": 179,
    "images": [
      "https://images.openfoodfacts.org/images/products/007/874/203/8520/front_en.3.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 793
  },
  {
    "title": "Classic Vanilla Swiss Roll",
    "description": "Light sponge sheet rolled smoothly with whipped vanilla cream.",
    "price": 310,
    "originalPrice": 350,
    "discount": "12% OFF",
    "badge": "Whole Grain",
    "isDeal": true,
    "unit": "250 g roll",
    "category": "Bakery",
    "brand": "ArtisanOven",
    "gender": "N/A",
    "size": [
      "250 g roll"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 198,
    "images": [
      "https://images.openfoodfacts.org/images/products/428/204/930/1010/front_en.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 840
  },
  {
    "title": "Black Forest Celebration Pastry",
    "description": "Layered chocolate sponge with whipped cream and sour cherry filling.",
    "price": 490,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "2 pcs pack",
    "category": "Bakery",
    "brand": "DailyBake",
    "gender": "N/A",
    "size": [
      "2 pcs pack"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 217,
    "images": [
      "https://images.openfoodfacts.org/images/products/626/973/170/0694/front_en.3.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 37
  },
  {
    "title": "Strong Danedar Black Tea",
    "description": "Full-bodied Kenyan blend black tea crafted for rich aromatic chai.",
    "price": 740,
    "originalPrice": 930,
    "discount": "20% OFF",
    "badge": "Family Pack",
    "isDeal": true,
    "unit": "450 g pouch",
    "category": "Beverages",
    "brand": "BudgetMart Drinks",
    "gender": "N/A",
    "size": [
      "450 g pouch"
    ],
    "color": [
      "Amber"
    ],
    "stockLevel": 163,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/960/611/0201/front_en.3.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 367
  },
  {
    "title": "Cardamom Flavored Black Tea",
    "description": "Classic loose leaf tea infused with fragrant green cardamom pods.",
    "price": 490,
    "originalPrice": null,
    "discount": null,
    "badge": "Refreshing",
    "isDeal": false,
    "unit": "250 g box",
    "category": "Beverages",
    "brand": "ChaiMaster",
    "gender": "N/A",
    "size": [
      "250 g box"
    ],
    "color": [
      "Green"
    ],
    "stockLevel": 182,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/122/034/2631/front_en.3.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 414
  },
  {
    "title": "Classic Black Tea Bags",
    "description": "Convenient quick-brew tea bags for crisp morning and office tea.",
    "price": 690,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "100 bags box",
    "category": "Beverages",
    "brand": "PureSip",
    "gender": "N/A",
    "size": [
      "100 bags box"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 201,
    "images": [
      "https://images.openfoodfacts.org/images/products/000/410/042/0553/front_en.3.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 461
  },
  {
    "title": "Pure Green Tea Bags",
    "description": "Light antioxidant-rich green tea leaves with smooth clean finish.",
    "price": 420,
    "originalPrice": 490,
    "discount": "15% OFF",
    "badge": "Zero Sugar",
    "isDeal": true,
    "unit": "50 bags box",
    "category": "Beverages",
    "brand": "TropicalMist",
    "gender": "N/A",
    "size": [
      "50 bags box"
    ],
    "color": [
      "Clear"
    ],
    "stockLevel": 220,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/200/001/2754/front_en.20.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 508
  },
  {
    "title": "Lemon Mint Green Tea Bags",
    "description": "Refreshing digestive green tea blended with natural lemon and mint.",
    "price": 290,
    "originalPrice": null,
    "discount": null,
    "badge": "Natural Brew",
    "isDeal": false,
    "unit": "25 bags box",
    "category": "Beverages",
    "brand": "RoastCraft",
    "gender": "N/A",
    "size": [
      "25 bags box"
    ],
    "color": [
      "Dark"
    ],
    "stockLevel": 29,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/200/001/7216/front_en.6.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 555
  },
  {
    "title": "Kashmiri Pink Chai Mix",
    "description": "Traditional green tea base for velvety pink Kashmiri chai at home.",
    "price": 580,
    "originalPrice": null,
    "discount": null,
    "badge": "Family Pack",
    "isDeal": false,
    "unit": "200 g box",
    "category": "Beverages",
    "brand": "BudgetMart Drinks",
    "gender": "N/A",
    "size": [
      "200 g box"
    ],
    "color": [
      "Amber"
    ],
    "stockLevel": 48,
    "images": [
      "https://images.openfoodfacts.org/images/products/896/100/821/7277/front_en.3.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 602
  },
  {
    "title": "Instant Classic Coffee Jar",
    "description": "Rich freeze-dried soluble coffee with bold aroma and smooth crema.",
    "price": 980,
    "originalPrice": 1090,
    "discount": "10% OFF",
    "badge": "Refreshing",
    "isDeal": true,
    "unit": "100 g jar",
    "category": "Beverages",
    "brand": "ChaiMaster",
    "gender": "N/A",
    "size": [
      "100 g jar"
    ],
    "color": [
      "Green"
    ],
    "stockLevel": 67,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/800/046/2987/front_en.24.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 649
  },
  {
    "title": "Gold Roast Instant Coffee",
    "description": "Premium Arabica-Robusta blend with balanced golden roasted notes.",
    "price": 1290,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "100 g jar",
    "category": "Beverages",
    "brand": "PureSip",
    "gender": "N/A",
    "size": [
      "100 g jar"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 86,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/656/700/6178/front_en.3.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 696
  },
  {
    "title": "3-in-1 Coffee Premix Sachets",
    "description": "Convenient single-serve coffee, creamer, and sugar sticks.",
    "price": 650,
    "originalPrice": null,
    "discount": null,
    "badge": "Zero Sugar",
    "isDeal": false,
    "unit": "20 sachets box",
    "category": "Beverages",
    "brand": "TropicalMist",
    "gender": "N/A",
    "size": [
      "20 sachets box"
    ],
    "color": [
      "Clear"
    ],
    "stockLevel": 105,
    "images": [
      "https://images.openfoodfacts.org/images/products/007/989/315/9089/front_en.3.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 743
  },
  {
    "title": "Roasted Arabica Coffee Beans",
    "description": "Freshly medium-roasted whole beans with chocolate and caramel aroma.",
    "price": 1490,
    "originalPrice": 1820,
    "discount": "18% OFF",
    "badge": "Natural Brew",
    "isDeal": true,
    "unit": "250 g bag",
    "category": "Beverages",
    "brand": "RoastCraft",
    "gender": "N/A",
    "size": [
      "250 g bag"
    ],
    "color": [
      "Dark"
    ],
    "stockLevel": 124,
    "images": [
      "https://images.openfoodfacts.org/images/products/089/672/200/2336/front_en.3.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 790
  },
  {
    "title": "Espresso Ground Coffee",
    "description": "Finely ground dark roast coffee perfect for moka pots and espresso.",
    "price": 1350,
    "originalPrice": null,
    "discount": null,
    "badge": "Family Pack",
    "isDeal": false,
    "unit": "250 g bag",
    "category": "Beverages",
    "brand": "BudgetMart Drinks",
    "gender": "N/A",
    "size": [
      "250 g bag"
    ],
    "color": [
      "Amber"
    ],
    "stockLevel": 143,
    "images": [
      "https://images.openfoodfacts.org/images/products/007/447/120/1013/front_en.3.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 837
  },
  {
    "title": "Chilled Iced Latte Can",
    "description": "Ready-to-drink silky cold brew espresso blended with chilled milk.",
    "price": 210,
    "originalPrice": null,
    "discount": null,
    "badge": "Refreshing",
    "isDeal": false,
    "unit": "250 ml can",
    "category": "Beverages",
    "brand": "ChaiMaster",
    "gender": "N/A",
    "size": [
      "250 ml can"
    ],
    "color": [
      "Green"
    ],
    "stockLevel": 162,
    "images": [
      "https://images.openfoodfacts.org/images/products/003/570/097/0773/front_en.8.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 884
  },
  {
    "title": "Pure Mineral Drinking Water",
    "description": "Balanced natural mineral water purified and bottled at source.",
    "price": 90,
    "originalPrice": 100,
    "discount": "12% OFF",
    "badge": "Bestseller",
    "isDeal": true,
    "unit": "1.5 Litre bottle",
    "category": "Beverages",
    "brand": "PureSip",
    "gender": "N/A",
    "size": [
      "1.5 Litre bottle"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 181,
    "images": [
      "https://images.openfoodfacts.org/images/products/000/211/361/8073/front_en.3.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 81
  },
  {
    "title": "Mineral Water Family Case",
    "description": "Convenient six-bottle shrink pack of crisp daily drinking water.",
    "price": 490,
    "originalPrice": null,
    "discount": null,
    "badge": "Zero Sugar",
    "isDeal": false,
    "unit": "6 x 1.5 Litre",
    "category": "Beverages",
    "brand": "TropicalMist",
    "gender": "N/A",
    "size": [
      "6 x 1.5 Litre"
    ],
    "color": [
      "Clear"
    ],
    "stockLevel": 200,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/113/601/0985/front_en.3.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 128
  },
  {
    "title": "Sparkling Carbonated Water",
    "description": "Crisp refreshing effervescent mineral water with zero calories.",
    "price": 140,
    "originalPrice": null,
    "discount": null,
    "badge": "Natural Brew",
    "isDeal": false,
    "unit": "500 ml bottle",
    "category": "Beverages",
    "brand": "RoastCraft",
    "gender": "N/A",
    "size": [
      "500 ml bottle"
    ],
    "color": [
      "Dark"
    ],
    "stockLevel": 219,
    "images": [
      "https://images.openfoodfacts.org/images/products/842/437/200/1526/front_en.5.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 175
  },
  {
    "title": "Lemon Sparkling Soda Water",
    "description": "Light citrus-infused sparkling water with no added sugar.",
    "price": 130,
    "originalPrice": 160,
    "discount": "20% OFF",
    "badge": "Family Pack",
    "isDeal": true,
    "unit": "330 ml can",
    "category": "Beverages",
    "brand": "BudgetMart Drinks",
    "gender": "N/A",
    "size": [
      "330 ml can"
    ],
    "color": [
      "Amber"
    ],
    "stockLevel": 28,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/299/311/2042/front_en.4.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 222
  },
  {
    "title": "100% Pure Orange Juice",
    "description": "No-added-sugar pressed Valencia orange juice rich in vitamin C.",
    "price": 420,
    "originalPrice": null,
    "discount": null,
    "badge": "Refreshing",
    "isDeal": false,
    "unit": "1 Litre Tetra Pak",
    "category": "Beverages",
    "brand": "ChaiMaster",
    "gender": "N/A",
    "size": [
      "1 Litre Tetra Pak"
    ],
    "color": [
      "Green"
    ],
    "stockLevel": 47,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/630/022/0307/front_en.10.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 269
  },
  {
    "title": "Fresh Apple Nectar Juice",
    "description": "Crisp orchard apple juice bottled without artificial preservatives.",
    "price": 360,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "1 Litre Tetra Pak",
    "category": "Beverages",
    "brand": "PureSip",
    "gender": "N/A",
    "size": [
      "1 Litre Tetra Pak"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 66,
    "images": [
      "https://images.openfoodfacts.org/images/products/02505901/front_en.14.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 316
  },
  {
    "title": "Sindhri Mango Nectar Juice",
    "description": "Thick velvety mango juice crafted from sweet ripe Pakistani mangoes.",
    "price": 350,
    "originalPrice": 410,
    "discount": "15% OFF",
    "badge": "Zero Sugar",
    "isDeal": true,
    "unit": "1 Litre Tetra Pak",
    "category": "Beverages",
    "brand": "TropicalMist",
    "gender": "N/A",
    "size": [
      "1 Litre Tetra Pak"
    ],
    "color": [
      "Clear"
    ],
    "stockLevel": 85,
    "images": [
      "https://images.openfoodfacts.org/images/products/406/644/721/8541/front_de.25.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 363
  },
  {
    "title": "Tropical Guava Fruit Drink",
    "description": "Sweet fragrant pink guava nectar packed with fresh orchard flavor.",
    "price": 330,
    "originalPrice": null,
    "discount": null,
    "badge": "Natural Brew",
    "isDeal": false,
    "unit": "1 Litre Tetra Pak",
    "category": "Beverages",
    "brand": "RoastCraft",
    "gender": "N/A",
    "size": [
      "1 Litre Tetra Pak"
    ],
    "color": [
      "Dark"
    ],
    "stockLevel": 104,
    "images": [
      "https://images.openfoodfacts.org/images/products/085/006/059/8388/front_en.11.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 410
  },
  {
    "title": "Mixed Berry Antioxidant Juice",
    "description": "Vibrant blend of blueberry, raspberry, and pomegranate juices.",
    "price": 490,
    "originalPrice": null,
    "discount": null,
    "badge": "Family Pack",
    "isDeal": false,
    "unit": "1 Litre Tetra Pak",
    "category": "Beverages",
    "brand": "BudgetMart Drinks",
    "gender": "N/A",
    "size": [
      "1 Litre Tetra Pak"
    ],
    "color": [
      "Amber"
    ],
    "stockLevel": 123,
    "images": [
      "https://images.openfoodfacts.org/images/products/006/731/107/4335/front_fr.18.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 457
  },
  {
    "title": "Red Grape Pure Juice",
    "description": "Sweet rich dark grape juice ideal for brunch tables and mocktails.",
    "price": 450,
    "originalPrice": 500,
    "discount": "10% OFF",
    "badge": "Refreshing",
    "isDeal": true,
    "unit": "1 Litre Tetra Pak",
    "category": "Beverages",
    "brand": "ChaiMaster",
    "gender": "N/A",
    "size": [
      "1 Litre Tetra Pak"
    ],
    "color": [
      "Green"
    ],
    "stockLevel": 142,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/133/330/5075/front_en.5.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 504
  },
  {
    "title": "Pineapple Tropical Juice",
    "description": "Golden tangy pineapple juice refreshing served chilled over ice.",
    "price": 390,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "1 Litre Tetra Pak",
    "category": "Beverages",
    "brand": "PureSip",
    "gender": "N/A",
    "size": [
      "1 Litre Tetra Pak"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 161,
    "images": [
      "https://images.openfoodfacts.org/images/products/003/890/000/2558/front_en.3.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 551
  },
  {
    "title": "Cranberry Classic Juice",
    "description": "Crisp tart cranberry drink ideal for mocktails and wellness hydration.",
    "price": 540,
    "originalPrice": null,
    "discount": null,
    "badge": "Zero Sugar",
    "isDeal": false,
    "unit": "1 Litre Tetra Pak",
    "category": "Beverages",
    "brand": "TropicalMist",
    "gender": "N/A",
    "size": [
      "1 Litre Tetra Pak"
    ],
    "color": [
      "Clear"
    ],
    "stockLevel": 180,
    "images": [
      "https://images.openfoodfacts.org/images/products/008/768/400/1097/front_en.5.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 598
  },
  {
    "title": "Pomegranate 100% Juice",
    "description": "Deep ruby antioxidant-rich pomegranate juice pressed from ripe arils.",
    "price": 620,
    "originalPrice": 760,
    "discount": "18% OFF",
    "badge": "Natural Brew",
    "isDeal": true,
    "unit": "1 Litre Tetra Pak",
    "category": "Beverages",
    "brand": "RoastCraft",
    "gender": "N/A",
    "size": [
      "1 Litre Tetra Pak"
    ],
    "color": [
      "Dark"
    ],
    "stockLevel": 199,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/917/508/4005/front_en.3.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 645
  },
  {
    "title": "Classic Cola Soft Drink",
    "description": "Crisp fizzy classic cola refreshment ideal for family dinners.",
    "price": 220,
    "originalPrice": null,
    "discount": null,
    "badge": "Family Pack",
    "isDeal": false,
    "unit": "1.5 Litre bottle",
    "category": "Beverages",
    "brand": "BudgetMart Drinks",
    "gender": "N/A",
    "size": [
      "1.5 Litre bottle"
    ],
    "color": [
      "Amber"
    ],
    "stockLevel": 218,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/114/061/4346/front_en.5.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 692
  },
  {
    "title": "Zero-Sugar Cola Soda",
    "description": "Bold refreshing cola flavor with zero sugar and zero calories.",
    "price": 220,
    "originalPrice": null,
    "discount": null,
    "badge": "Refreshing",
    "isDeal": false,
    "unit": "1.5 Litre bottle",
    "category": "Beverages",
    "brand": "ChaiMaster",
    "gender": "N/A",
    "size": [
      "1.5 Litre bottle"
    ],
    "color": [
      "Green"
    ],
    "stockLevel": 27,
    "images": [
      "https://images.openfoodfacts.org/images/products/401/109/410/6789/front_en.3.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 739
  },
  {
    "title": "Lime Lemon Fizz Drink",
    "description": "Zesty sparkling lemon-lime soda perfect for hot sunny days.",
    "price": 210,
    "originalPrice": 240,
    "discount": "12% OFF",
    "badge": "Bestseller",
    "isDeal": true,
    "unit": "1.5 Litre bottle",
    "category": "Beverages",
    "brand": "PureSip",
    "gender": "N/A",
    "size": [
      "1.5 Litre bottle"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 46,
    "images": [
      "https://images.openfoodfacts.org/images/products/007/874/222/6552/front_en.7.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 786
  },
  {
    "title": "Orange Fizzy Soda Bottle",
    "description": "Bright bubbly citrus orange soda loved at parties and gatherings.",
    "price": 210,
    "originalPrice": null,
    "discount": null,
    "badge": "Zero Sugar",
    "isDeal": false,
    "unit": "1.5 Litre bottle",
    "category": "Beverages",
    "brand": "TropicalMist",
    "gender": "N/A",
    "size": [
      "1.5 Litre bottle"
    ],
    "color": [
      "Clear"
    ],
    "stockLevel": 65,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/900/006/1031/front_en.34.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 833
  },
  {
    "title": "Classic Ginger Ale Can",
    "description": "Refreshing spiced ginger soda ideal chilled solo or as a mixer.",
    "price": 190,
    "originalPrice": null,
    "discount": null,
    "badge": "Natural Brew",
    "isDeal": false,
    "unit": "330 ml can",
    "category": "Beverages",
    "brand": "RoastCraft",
    "gender": "N/A",
    "size": [
      "330 ml can"
    ],
    "color": [
      "Dark"
    ],
    "stockLevel": 84,
    "images": [
      "https://images.openfoodfacts.org/images/products/29841042/front_de.10.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 880
  },
  {
    "title": "Classic Tonic Water Bottle",
    "description": "Crisp lightly bitter effervescent tonic water for citrus mocktails.",
    "price": 220,
    "originalPrice": 280,
    "discount": "20% OFF",
    "badge": "Family Pack",
    "isDeal": true,
    "unit": "500 ml bottle",
    "category": "Beverages",
    "brand": "BudgetMart Drinks",
    "gender": "N/A",
    "size": [
      "500 ml bottle"
    ],
    "color": [
      "Amber"
    ],
    "stockLevel": 103,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/141/509/6363/front_en.3.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 77
  },
  {
    "title": "Traditional Rose Rooh Syrup",
    "description": "Iconic cooling herbal red rose syrup for milkshakes and sharbat.",
    "price": 480,
    "originalPrice": null,
    "discount": null,
    "badge": "Refreshing",
    "isDeal": false,
    "unit": "800 ml bottle",
    "category": "Beverages",
    "brand": "ChaiMaster",
    "gender": "N/A",
    "size": [
      "800 ml bottle"
    ],
    "color": [
      "Green"
    ],
    "stockLevel": 122,
    "images": [
      "https://images.openfoodfacts.org/images/products/692/487/220/0129/front_en.3.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 124
  },
  {
    "title": "Mint Margarita Mocktail Mix",
    "description": "Zesty lime and mint concentrate for instant café-style mocktails.",
    "price": 440,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "750 ml bottle",
    "category": "Beverages",
    "brand": "PureSip",
    "gender": "N/A",
    "size": [
      "750 ml bottle"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 141,
    "images": [
      "https://images.openfoodfacts.org/images/products/18435870/front_en.3.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 171
  },
  {
    "title": "Lemon Barley Concentrates",
    "description": "Soothing traditional summer lemon barley cordial drink mix.",
    "price": 410,
    "originalPrice": 480,
    "discount": "15% OFF",
    "badge": "Zero Sugar",
    "isDeal": true,
    "unit": "750 ml bottle",
    "category": "Beverages",
    "brand": "TropicalMist",
    "gender": "N/A",
    "size": [
      "750 ml bottle"
    ],
    "color": [
      "Clear"
    ],
    "stockLevel": 160,
    "images": [
      "https://images.openfoodfacts.org/images/products/955/615/604/0212/front_en.6.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 218
  },
  {
    "title": "Natural Almond Milk Unsweetened",
    "description": "Light dairy-free roasted almond beverage fortified with calcium.",
    "price": 690,
    "originalPrice": null,
    "discount": null,
    "badge": "Natural Brew",
    "isDeal": false,
    "unit": "1 Litre Tetra Pak",
    "category": "Beverages",
    "brand": "RoastCraft",
    "gender": "N/A",
    "size": [
      "1 Litre Tetra Pak"
    ],
    "color": [
      "Dark"
    ],
    "stockLevel": 179,
    "images": [
      "https://images.openfoodfacts.org/images/products/00148214/front_en.50.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 265
  },
  {
    "title": "Creamy Oat Milk Barista",
    "description": "Smooth velvety oat milk crafted to steam perfectly for lattes.",
    "price": 760,
    "originalPrice": null,
    "discount": null,
    "badge": "Family Pack",
    "isDeal": false,
    "unit": "1 Litre Tetra Pak",
    "category": "Beverages",
    "brand": "BudgetMart Drinks",
    "gender": "N/A",
    "size": [
      "1 Litre Tetra Pak"
    ],
    "color": [
      "Amber"
    ],
    "stockLevel": 198,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/800/067/8098/front_en.3.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 312
  },
  {
    "title": "Soy Milk Original Plain",
    "description": "Protein-rich plant-based soy milk with clean mild flavor.",
    "price": 580,
    "originalPrice": 640,
    "discount": "10% OFF",
    "badge": "Refreshing",
    "isDeal": true,
    "unit": "1 Litre Tetra Pak",
    "category": "Beverages",
    "brand": "ChaiMaster",
    "gender": "N/A",
    "size": [
      "1 Litre Tetra Pak"
    ],
    "color": [
      "Green"
    ],
    "stockLevel": 217,
    "images": [
      "https://images.openfoodfacts.org/images/products/05873346/front_en.3.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 359
  },
  {
    "title": "Natural Coconut Water Pack",
    "description": "Hydrating electrolyte-rich young coconut water with no added sugar.",
    "price": 240,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "330 ml Tetra Pak",
    "category": "Beverages",
    "brand": "PureSip",
    "gender": "N/A",
    "size": [
      "330 ml Tetra Pak"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 26,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/111/001/9479/front_en.3.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 406
  },
  {
    "title": "Isotonic Sports Electrolyte Drink",
    "description": "Rapid-hydration citrus sports drink loaded with essential minerals.",
    "price": 190,
    "originalPrice": null,
    "discount": null,
    "badge": "Zero Sugar",
    "isDeal": false,
    "unit": "500 ml bottle",
    "category": "Beverages",
    "brand": "TropicalMist",
    "gender": "N/A",
    "size": [
      "500 ml bottle"
    ],
    "color": [
      "Clear"
    ],
    "stockLevel": 45,
    "images": [
      "https://images.openfoodfacts.org/images/products/019/396/890/1875/front_en.8.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 453
  },
  {
    "title": "Energy Booster Can Original",
    "description": "Sparkling taurine and B-vitamin energy drink for focus and stamina.",
    "price": 290,
    "originalPrice": 350,
    "discount": "18% OFF",
    "badge": "Natural Brew",
    "isDeal": true,
    "unit": "250 ml can",
    "category": "Beverages",
    "brand": "RoastCraft",
    "gender": "N/A",
    "size": [
      "250 ml can"
    ],
    "color": [
      "Dark"
    ],
    "stockLevel": 64,
    "images": [
      "https://images.openfoodfacts.org/images/products/061/126/918/2460/front_en.54.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 500
  },
  {
    "title": "Peach Iced Tea Bottle",
    "description": "Chilled brewed black tea lightly sweetened with juicy peach flavor.",
    "price": 180,
    "originalPrice": null,
    "discount": null,
    "badge": "Family Pack",
    "isDeal": false,
    "unit": "500 ml bottle",
    "category": "Beverages",
    "brand": "BudgetMart Drinks",
    "gender": "N/A",
    "size": [
      "500 ml bottle"
    ],
    "color": [
      "Amber"
    ],
    "stockLevel": 83,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/073/509/2736/front_en.6.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 547
  },
  {
    "title": "Lemon Iced Tea Bottle",
    "description": "Crisp tangy lemon black iced tea with refreshing light finish.",
    "price": 180,
    "originalPrice": null,
    "discount": null,
    "badge": "Refreshing",
    "isDeal": false,
    "unit": "500 ml bottle",
    "category": "Beverages",
    "brand": "ChaiMaster",
    "gender": "N/A",
    "size": [
      "500 ml bottle"
    ],
    "color": [
      "Green"
    ],
    "stockLevel": 102,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/725/905/3144/front_en.3.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 594
  },
  {
    "title": "Hot Chocolate Cocoa Drink Mix",
    "description": "Rich velvety Dutch-process cocoa powder for comforting hot mugs.",
    "price": 680,
    "originalPrice": 770,
    "discount": "12% OFF",
    "badge": "Bestseller",
    "isDeal": true,
    "unit": "400 g tin",
    "category": "Beverages",
    "brand": "PureSip",
    "gender": "N/A",
    "size": [
      "400 g tin"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 121,
    "images": [
      "https://images.openfoodfacts.org/images/products/000/100/540/0031/front_en.3.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 641
  },
  {
    "title": "Apple Cider Fizz Non-Alcoholic",
    "description": "Sparkling golden apple celebration drink for family occasions.",
    "price": 590,
    "originalPrice": null,
    "discount": null,
    "badge": "Natural Brew",
    "isDeal": false,
    "unit": "750 ml bottle",
    "category": "Beverages",
    "brand": "RoastCraft",
    "gender": "N/A",
    "size": [
      "750 ml bottle"
    ],
    "color": [
      "Dark"
    ],
    "stockLevel": 159,
    "images": [
      "https://images.openfoodfacts.org/images/products/085/004/120/1092/front_en.3.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 735
  },
  {
    "title": "Fresh Sugarcane Cooler Can",
    "description": "Traditional chilled sugarcane juice lightly accented with lemon.",
    "price": 160,
    "originalPrice": 200,
    "discount": "20% OFF",
    "badge": "Family Pack",
    "isDeal": true,
    "unit": "250 ml can",
    "category": "Beverages",
    "brand": "BudgetMart Drinks",
    "gender": "N/A",
    "size": [
      "250 ml can"
    ],
    "color": [
      "Amber"
    ],
    "stockLevel": 178,
    "images": [
      "https://images.openfoodfacts.org/images/products/040/587/363/9638/front_en.3.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 782
  },
  {
    "title": "Aloe Vera Pulp Health Drink",
    "description": "Soothing grape-flavored aloe beverage packed with soft aloe pulp.",
    "price": 280,
    "originalPrice": null,
    "discount": null,
    "badge": "Refreshing",
    "isDeal": false,
    "unit": "500 ml bottle",
    "category": "Beverages",
    "brand": "ChaiMaster",
    "gender": "N/A",
    "size": [
      "500 ml bottle"
    ],
    "color": [
      "Green"
    ],
    "stockLevel": 197,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/111/087/7284/front_en.4.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 829
  },
  {
    "title": "Chamomile Herbal Sleep Tea",
    "description": "Caffeine-free whole chamomile blossoms to unwind before bedtime.",
    "price": 410,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "25 bags box",
    "category": "Beverages",
    "brand": "PureSip",
    "gender": "N/A",
    "size": [
      "25 bags box"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 216,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/122/088/0355/front_en.3.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 876
  },
  {
    "title": "Ginger Honey Herbal Infusion",
    "description": "Warming soothing ginger and honey herbal tea for cold evenings.",
    "price": 360,
    "originalPrice": 420,
    "discount": "15% OFF",
    "badge": "Zero Sugar",
    "isDeal": true,
    "unit": "25 bags box",
    "category": "Beverages",
    "brand": "TropicalMist",
    "gender": "N/A",
    "size": [
      "25 bags box"
    ],
    "color": [
      "Clear"
    ],
    "stockLevel": 25,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/877/531/8190/front_en.3.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 73
  },
  {
    "title": "Tangy Mango Instant Drink Mix",
    "description": "Vitamin C enriched powdered mango drink mix making 20 glasses.",
    "price": 390,
    "originalPrice": null,
    "discount": null,
    "badge": "Natural Brew",
    "isDeal": false,
    "unit": "500 g pouch",
    "category": "Beverages",
    "brand": "RoastCraft",
    "gender": "N/A",
    "size": [
      "500 g pouch"
    ],
    "color": [
      "Dark"
    ],
    "stockLevel": 44,
    "images": [
      "https://images.openfoodfacts.org/images/products/383/894/561/1589/front_sl.3.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 120
  },
  {
    "title": "Classic Salted Potato Chips",
    "description": "Thin kettle-style crispy potato chips lightly dusted with sea salt.",
    "price": 180,
    "originalPrice": 200,
    "discount": "10% OFF",
    "badge": "Crispy Treat",
    "isDeal": true,
    "unit": "150 g bag",
    "category": "Snacks",
    "brand": "CrunchBox",
    "gender": "N/A",
    "size": [
      "150 g bag"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 200,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/190/098/2371/front_en.6.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 450
  },
  {
    "title": "Masala Spice Potato Crisps",
    "description": "Crunchy golden potato chips seasoned with tangy South Asian spices.",
    "price": 185,
    "originalPrice": null,
    "discount": null,
    "badge": "Party Pack",
    "isDeal": false,
    "unit": "150 g bag",
    "category": "Snacks",
    "brand": "NutriBite",
    "gender": "N/A",
    "size": [
      "150 g bag"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 219,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/068/500/3097/front_en.4.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 497
  },
  {
    "title": "Sour Cream & Onion Chips",
    "description": "Savory ridge-cut chips tossed in creamy chive and onion seasoning.",
    "price": 195,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "150 g bag",
    "category": "Snacks",
    "brand": "GoldenCrisp",
    "gender": "N/A",
    "size": [
      "150 g bag"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 28,
    "images": [
      "https://images.openfoodfacts.org/images/products/400/083/299/5204/front_en.3.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 544
  },
  {
    "title": "Fiery Flaming Chili Chips",
    "description": "Bold spicy chili-lime crisps with satisfying crunch and heat.",
    "price": 190,
    "originalPrice": 230,
    "discount": "18% OFF",
    "badge": "Roasted",
    "isDeal": true,
    "unit": "140 g bag",
    "category": "Snacks",
    "brand": "SweetHaven",
    "gender": "N/A",
    "size": [
      "140 g bag"
    ],
    "color": [
      "Mixed"
    ],
    "stockLevel": 47,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/133/305/0159/front_en.3.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 591
  },
  {
    "title": "Sea Salt & Vinegar Crisps",
    "description": "Zesty sharp vinegar potato chips balanced with crisp sea salt.",
    "price": 210,
    "originalPrice": null,
    "discount": null,
    "badge": "Family Size",
    "isDeal": false,
    "unit": "150 g bag",
    "category": "Snacks",
    "brand": "BudgetMart Snacks",
    "gender": "N/A",
    "size": [
      "150 g bag"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 66,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/300/029/3081/front_en.3.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 638
  },
  {
    "title": "Cheddar Cheese Tortilla Chips",
    "description": "Crunchy corn tortilla triangles coated in rich nacho cheddar cheese.",
    "price": 280,
    "originalPrice": null,
    "discount": null,
    "badge": "Crispy Treat",
    "isDeal": false,
    "unit": "175 g bag",
    "category": "Snacks",
    "brand": "CrunchBox",
    "gender": "N/A",
    "size": [
      "175 g bag"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 85,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/122/019/6852/front_en.3.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 685
  },
  {
    "title": "Salted Corn Nacho Chips",
    "description": "Classic crispy restaurant-style tortilla chips ideal for salsa dipping.",
    "price": 250,
    "originalPrice": 280,
    "discount": "12% OFF",
    "badge": "Party Pack",
    "isDeal": true,
    "unit": "200 g bag",
    "category": "Snacks",
    "brand": "NutriBite",
    "gender": "N/A",
    "size": [
      "200 g bag"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 104,
    "images": [
      "https://images.openfoodfacts.org/images/products/509/983/931/0157/front_en.14.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 732
  },
  {
    "title": "Butter Movie Theater Popcorn",
    "description": "Fluffy popped corn kernels glazed lightly with savory golden butter.",
    "price": 150,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "100 g bag",
    "category": "Snacks",
    "brand": "GoldenCrisp",
    "gender": "N/A",
    "size": [
      "100 g bag"
    ],
    "color": [
      "Mixed"
    ],
    "stockLevel": 123,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/151/201/0408/front_en.3.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 779
  },
  {
    "title": "Caramel Crunch Gourmet Popcorn",
    "description": "Sweet crispy popcorn evenly coated in rich buttery caramel.",
    "price": 260,
    "originalPrice": null,
    "discount": null,
    "badge": "Roasted",
    "isDeal": false,
    "unit": "150 g pouch",
    "category": "Snacks",
    "brand": "SweetHaven",
    "gender": "N/A",
    "size": [
      "150 g pouch"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 142,
    "images": [
      "https://images.openfoodfacts.org/images/products/00415712/front_en.12.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 826
  },
  {
    "title": "Salted Pretzel Mini Twists",
    "description": "Baked golden crunchy pretzel knots lightly topped with coarse salt.",
    "price": 240,
    "originalPrice": 300,
    "discount": "20% OFF",
    "badge": "Family Size",
    "isDeal": true,
    "unit": "200 g bag",
    "category": "Snacks",
    "brand": "BudgetMart Snacks",
    "gender": "N/A",
    "size": [
      "200 g bag"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 161,
    "images": [
      "https://images.openfoodfacts.org/images/products/000/898/200/0797/front_fr.4.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 873
  },
  {
    "title": "Classic Nimco Mix Savory",
    "description": "Traditional spicy lentil, peanut, and gram flour crispy tea-time mix.",
    "price": 290,
    "originalPrice": null,
    "discount": null,
    "badge": "Crispy Treat",
    "isDeal": false,
    "unit": "250 g pack",
    "category": "Snacks",
    "brand": "CrunchBox",
    "gender": "N/A",
    "size": [
      "250 g pack"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 180,
    "images": [
      "https://images.openfoodfacts.org/images/products/506/043/626/3016/front_en.3.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 70
  },
  {
    "title": "Spicy Daal Moth Crunch",
    "description": "Crisp fried spiced lentils tossed with roasted crunchy nuts.",
    "price": 310,
    "originalPrice": null,
    "discount": null,
    "badge": "Party Pack",
    "isDeal": false,
    "unit": "250 g pack",
    "category": "Snacks",
    "brand": "NutriBite",
    "gender": "N/A",
    "size": [
      "250 g pack"
    ],
    "color": [
      "Mixed"
    ],
    "stockLevel": 199,
    "images": [
      "https://images.openfoodfacts.org/images/products/506/005/098/0894/front_en.3.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 117
  },
  {
    "title": "Salted Aloo Bhujia Sev",
    "description": "Fine crispy spiced potato noodle snack perfect for chaat topping.",
    "price": 240,
    "originalPrice": 280,
    "discount": "15% OFF",
    "badge": "Bestseller",
    "isDeal": true,
    "unit": "200 g pack",
    "category": "Snacks",
    "brand": "GoldenCrisp",
    "gender": "N/A",
    "size": [
      "200 g pack"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 218,
    "images": [
      "https://images.openfoodfacts.org/images/products/628/808/462/4860/front_en.14.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 164
  },
  {
    "title": "Masala Roasted Chickpeas",
    "description": "High-protein dry-roasted crunchy chana tossed in light spices.",
    "price": 210,
    "originalPrice": null,
    "discount": null,
    "badge": "Roasted",
    "isDeal": false,
    "unit": "200 g pack",
    "category": "Snacks",
    "brand": "SweetHaven",
    "gender": "N/A",
    "size": [
      "200 g pack"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 27,
    "images": [
      "https://images.openfoodfacts.org/images/products/506/018/679/0831/front_en.3.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 211
  },
  {
    "title": "Salted Roasted Peanuts",
    "description": "Crunchy oven-roasted peanuts lightly salted for healthy snacking.",
    "price": 260,
    "originalPrice": null,
    "discount": null,
    "badge": "Family Size",
    "isDeal": false,
    "unit": "250 g pack",
    "category": "Snacks",
    "brand": "BudgetMart Snacks",
    "gender": "N/A",
    "size": [
      "250 g pack"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 46,
    "images": [
      "https://images.openfoodfacts.org/images/products/505/737/398/2988/front_en.23.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 258
  },
  {
    "title": "Honey Roasted Almonds",
    "description": "Whole crunchy almonds glazed with pure golden honey and sea salt.",
    "price": 690,
    "originalPrice": 770,
    "discount": "10% OFF",
    "badge": "Crispy Treat",
    "isDeal": true,
    "unit": "150 g pouch",
    "category": "Snacks",
    "brand": "CrunchBox",
    "gender": "N/A",
    "size": [
      "150 g pouch"
    ],
    "color": [
      "Mixed"
    ],
    "stockLevel": 65,
    "images": [
      "https://images.openfoodfacts.org/images/products/000/734/091/0280/front_en.3.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 305
  },
  {
    "title": "Raw California Almonds",
    "description": "Nutrient-dense unroasted sweet almonds rich in vitamin E and healthy fats.",
    "price": 890,
    "originalPrice": null,
    "discount": null,
    "badge": "Party Pack",
    "isDeal": false,
    "unit": "250 g pack",
    "category": "Snacks",
    "brand": "NutriBite",
    "gender": "N/A",
    "size": [
      "250 g pack"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 84,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/411/323/0131/front_en.7.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 352
  },
  {
    "title": "Roasted Salted Cashews (Kaju)",
    "description": "Creamy jumbo cashew nuts lightly roasted to crisp golden perfection.",
    "price": 940,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "200 g pack",
    "category": "Snacks",
    "brand": "GoldenCrisp",
    "gender": "N/A",
    "size": [
      "200 g pack"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 103,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/182/252/3462/front_en.3.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 399
  },
  {
    "title": "Roasted Pistachios in Shell",
    "description": "Naturally split crunchy green pistachios seasoned with sea salt.",
    "price": 860,
    "originalPrice": 1050,
    "discount": "18% OFF",
    "badge": "Roasted",
    "isDeal": true,
    "unit": "200 g pack",
    "category": "Snacks",
    "brand": "SweetHaven",
    "gender": "N/A",
    "size": [
      "200 g pack"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 122,
    "images": [
      "https://images.openfoodfacts.org/images/products/00085144/front_en.3.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 446
  },
  {
    "title": "Fresh Kashmiri Walnut Halves",
    "description": "Brain-boosting raw walnut halves great for baking and trail mix.",
    "price": 790,
    "originalPrice": null,
    "discount": null,
    "badge": "Family Size",
    "isDeal": false,
    "unit": "250 g pack",
    "category": "Snacks",
    "brand": "BudgetMart Snacks",
    "gender": "N/A",
    "size": [
      "250 g pack"
    ],
    "color": [
      "Mixed"
    ],
    "stockLevel": 141,
    "images": [
      "https://images.openfoodfacts.org/images/products/505/737/354/6791/front_en.3.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 493
  },
  {
    "title": "Golden Kishmish Raisins",
    "description": "Sweet plump seedless golden raisins for snacking, kheer, and pulao.",
    "price": 340,
    "originalPrice": null,
    "discount": null,
    "badge": "Crispy Treat",
    "isDeal": false,
    "unit": "250 g pack",
    "category": "Snacks",
    "brand": "CrunchBox",
    "gender": "N/A",
    "size": [
      "250 g pack"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 160,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/114/312/8701/front_en.58.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 540
  },
  {
    "title": "Energy Trail Mix Pouch",
    "description": "Balanced blend of almonds, cashews, walnuts, raisins, and pumpkin seeds.",
    "price": 620,
    "originalPrice": 700,
    "discount": "12% OFF",
    "badge": "Party Pack",
    "isDeal": true,
    "unit": "250 g pouch",
    "category": "Snacks",
    "brand": "NutriBite",
    "gender": "N/A",
    "size": [
      "250 g pouch"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 179,
    "images": [
      "https://images.openfoodfacts.org/images/products/003/495/282/6227/front_en.7.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 587
  },
  {
    "title": "Roasted Pumpkin Seeds",
    "description": "Crunchy zinc-rich green pepitas lightly toasted for salads and snacks.",
    "price": 390,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "150 g pack",
    "category": "Snacks",
    "brand": "GoldenCrisp",
    "gender": "N/A",
    "size": [
      "150 g pack"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 198,
    "images": [
      "https://images.openfoodfacts.org/images/products/505/290/962/5346/front_en.7.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 634
  },
  {
    "title": "Milk Chocolate Family Bar",
    "description": "Smooth creamy milk chocolate bar crafted from fine roasted cocoa.",
    "price": 420,
    "originalPrice": null,
    "discount": null,
    "badge": "Roasted",
    "isDeal": false,
    "unit": "150 g bar",
    "category": "Snacks",
    "brand": "SweetHaven",
    "gender": "N/A",
    "size": [
      "150 g bar"
    ],
    "color": [
      "Mixed"
    ],
    "stockLevel": 217,
    "images": [
      "https://images.openfoodfacts.org/images/products/00204682/front_en.5.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 681
  },
  {
    "title": "70% Dark Chocolate Bar",
    "description": "Rich intense bittersweet dark chocolate packed with antioxidants.",
    "price": 480,
    "originalPrice": 600,
    "discount": "20% OFF",
    "badge": "Family Size",
    "isDeal": true,
    "unit": "100 g bar",
    "category": "Snacks",
    "brand": "BudgetMart Snacks",
    "gender": "N/A",
    "size": [
      "100 g bar"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 26,
    "images": [
      "https://images.openfoodfacts.org/images/products/003/129/003/5410/front_en.4.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 728
  },
  {
    "title": "Hazelnut Praline Chocolate Bar",
    "description": "Velvety milk chocolate loaded with crunchy roasted hazelnut bits.",
    "price": 460,
    "originalPrice": null,
    "discount": null,
    "badge": "Crispy Treat",
    "isDeal": false,
    "unit": "100 g bar",
    "category": "Snacks",
    "brand": "CrunchBox",
    "gender": "N/A",
    "size": [
      "100 g bar"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 45,
    "images": [
      "https://images.openfoodfacts.org/images/products/007/092/047/6612/front_en.5.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 775
  },
  {
    "title": "Crispy Wafer Chocolate Rolls",
    "description": "Delicate rolled wafer sticks filled with rich hazelnut chocolate cream.",
    "price": 390,
    "originalPrice": null,
    "discount": null,
    "badge": "Party Pack",
    "isDeal": false,
    "unit": "200 g tin",
    "category": "Snacks",
    "brand": "NutriBite",
    "gender": "N/A",
    "size": [
      "200 g tin"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 64,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/427/210/0702/front_en.3.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 822
  },
  {
    "title": "Digestive Whole Wheat Biscuits",
    "description": "Wholesome crunchy fiber-rich wheat biscuits ideal for tea breaks.",
    "price": 340,
    "originalPrice": 400,
    "discount": "15% OFF",
    "badge": "Bestseller",
    "isDeal": true,
    "unit": "400 g pack",
    "category": "Snacks",
    "brand": "GoldenCrisp",
    "gender": "N/A",
    "size": [
      "400 g pack"
    ],
    "color": [
      "Mixed"
    ],
    "stockLevel": 83,
    "images": [
      "https://images.openfoodfacts.org/images/products/01149630/front_en.4.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 869
  },
  {
    "title": "Dark Chocolate Digestive Pack",
    "description": "Classic digestive biscuits half-coated in smooth dark chocolate.",
    "price": 390,
    "originalPrice": null,
    "discount": null,
    "badge": "Roasted",
    "isDeal": false,
    "unit": "300 g pack",
    "category": "Snacks",
    "brand": "SweetHaven",
    "gender": "N/A",
    "size": [
      "300 g pack"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 102,
    "images": [
      "https://images.openfoodfacts.org/images/products/072/576/571/1113/front_fr.4.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 66
  },
  {
    "title": "Cream Filled Sandwich Cookies",
    "description": "Crisp dark cocoa cookies layered with sweet vanilla cream filling.",
    "price": 220,
    "originalPrice": null,
    "discount": null,
    "badge": "Family Size",
    "isDeal": false,
    "unit": "240 g pack",
    "category": "Snacks",
    "brand": "BudgetMart Snacks",
    "gender": "N/A",
    "size": [
      "240 g pack"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 121,
    "images": [
      "https://images.openfoodfacts.org/images/products/007/667/710/0145/front_en.55.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 113
  },
  {
    "title": "Butter Marie Tea Biscuits",
    "description": "Light crisp subtly sweet Marie biscuits loved with afternoon chai.",
    "price": 180,
    "originalPrice": 200,
    "discount": "10% OFF",
    "badge": "Crispy Treat",
    "isDeal": true,
    "unit": "250 g pack",
    "category": "Snacks",
    "brand": "CrunchBox",
    "gender": "N/A",
    "size": [
      "250 g pack"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 140,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/218/702/0808/front_en.3.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 160
  },
  {
    "title": "Savory Cheese Crackers Box",
    "description": "Baked crisp bite-sized crackers bursting with real cheddar flavor.",
    "price": 290,
    "originalPrice": null,
    "discount": null,
    "badge": "Party Pack",
    "isDeal": false,
    "unit": "200 g box",
    "category": "Snacks",
    "brand": "NutriBite",
    "gender": "N/A",
    "size": [
      "200 g box"
    ],
    "color": [
      "Mixed"
    ],
    "stockLevel": 159,
    "images": [
      "https://images.openfoodfacts.org/images/products/003/680/047/6042/front_en.3.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 207
  },
  {
    "title": "Salted Soda Water Crackers",
    "description": "Flaky light plain crackers ideal for cheese boards and tuna spread.",
    "price": 220,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "250 g pack",
    "category": "Snacks",
    "brand": "GoldenCrisp",
    "gender": "N/A",
    "size": [
      "250 g pack"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 178,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/299/344/1074/front_en.14.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 254
  },
  {
    "title": "Protein Oat Energy Bars",
    "description": "Wholesome rolled-oat bars packed with peanut butter and dark cocoa.",
    "price": 780,
    "originalPrice": 950,
    "discount": "18% OFF",
    "badge": "Roasted",
    "isDeal": true,
    "unit": "6 bars box",
    "category": "Snacks",
    "brand": "SweetHaven",
    "gender": "N/A",
    "size": [
      "6 bars box"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 197,
    "images": [
      "https://images.openfoodfacts.org/images/products/005/200/010/4301/front_en.38.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 301
  },
  {
    "title": "Honey Almond Granola Bar",
    "description": "Crunchy grab-and-go granola bars sweetened naturally with honey.",
    "price": 690,
    "originalPrice": null,
    "discount": null,
    "badge": "Family Size",
    "isDeal": false,
    "unit": "6 bars box",
    "category": "Snacks",
    "brand": "BudgetMart Snacks",
    "gender": "N/A",
    "size": [
      "6 bars box"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 216,
    "images": [
      "https://images.openfoodfacts.org/images/products/03040801/front_en.43.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 348
  },
  {
    "title": "Classic Peanut Butter Cups",
    "description": "Rich milk chocolate shells filled with creamy roasted peanut butter.",
    "price": 490,
    "originalPrice": null,
    "discount": null,
    "badge": "Crispy Treat",
    "isDeal": false,
    "unit": "150 g pack",
    "category": "Snacks",
    "brand": "CrunchBox",
    "gender": "N/A",
    "size": [
      "150 g pack"
    ],
    "color": [
      "Mixed"
    ],
    "stockLevel": 25,
    "images": [
      "https://images.openfoodfacts.org/images/products/007/366/110/0327/front_en.3.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 395
  },
  {
    "title": "Mixed Fruit Gummy Bears",
    "description": "Soft chewy fruity gummy candies bursting with berry and citrus flavors.",
    "price": 260,
    "originalPrice": 300,
    "discount": "12% OFF",
    "badge": "Party Pack",
    "isDeal": true,
    "unit": "200 g bag",
    "category": "Snacks",
    "brand": "NutriBite",
    "gender": "N/A",
    "size": [
      "200 g bag"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 44,
    "images": [
      "https://images.openfoodfacts.org/images/products/003/401/744/1686/front_en.7.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 442
  },
  {
    "title": "Assorted Sour Candy Belts",
    "description": "Tangy sugar-dusted sweet-and-sour gummy candy ribbons.",
    "price": 240,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "180 g bag",
    "category": "Snacks",
    "brand": "GoldenCrisp",
    "gender": "N/A",
    "size": [
      "180 g bag"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 63,
    "images": [
      "https://images.openfoodfacts.org/images/products/007/446/000/7770/front_en.3.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 489
  },
  {
    "title": "Creamy Caramel Toffees Jar",
    "description": "Individually wrapped rich buttery milk caramel chews.",
    "price": 380,
    "originalPrice": null,
    "discount": null,
    "badge": "Roasted",
    "isDeal": false,
    "unit": "300 g jar",
    "category": "Snacks",
    "brand": "SweetHaven",
    "gender": "N/A",
    "size": [
      "300 g jar"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 82,
    "images": [
      "https://images.openfoodfacts.org/images/products/085/002/795/9153/front_en.13.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 536
  },
  {
    "title": "Peppermint Breath Mints Pack",
    "description": "Cool refreshing sugar-free peppermint lozenges in pocket tin.",
    "price": 180,
    "originalPrice": 230,
    "discount": "20% OFF",
    "badge": "Family Size",
    "isDeal": true,
    "unit": "50 g tin",
    "category": "Snacks",
    "brand": "BudgetMart Snacks",
    "gender": "N/A",
    "size": [
      "50 g tin"
    ],
    "color": [
      "Mixed"
    ],
    "stockLevel": 101,
    "images": [
      "https://images.openfoodfacts.org/images/products/007/339/000/5887/front_en.3.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 583
  },
  {
    "title": "Spicy Wasabi Green Peas",
    "description": "Crunchy roasted green peas glazed with sharp tingling wasabi coating.",
    "price": 310,
    "originalPrice": null,
    "discount": null,
    "badge": "Crispy Treat",
    "isDeal": false,
    "unit": "140 g pack",
    "category": "Snacks",
    "brand": "CrunchBox",
    "gender": "N/A",
    "size": [
      "140 g pack"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 120,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/111/466/2787/front_en.3.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 630
  },
  {
    "title": "Baked Pita Chips Sea Salt",
    "description": "Hearty twice-baked crispy pita crisps designed for hummus dipping.",
    "price": 340,
    "originalPrice": null,
    "discount": null,
    "badge": "Party Pack",
    "isDeal": false,
    "unit": "180 g bag",
    "category": "Snacks",
    "brand": "NutriBite",
    "gender": "N/A",
    "size": [
      "180 g bag"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 139,
    "images": [
      "https://images.openfoodfacts.org/images/products/19358000/front_en.695.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 677
  },
  {
    "title": "Rice Cakes Unsalted Plain",
    "description": "Low-calorie puffed whole grain brown rice cakes for light snacking.",
    "price": 290,
    "originalPrice": 340,
    "discount": "15% OFF",
    "badge": "Bestseller",
    "isDeal": true,
    "unit": "130 g pack",
    "category": "Snacks",
    "brand": "GoldenCrisp",
    "gender": "N/A",
    "size": [
      "130 g pack"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 158,
    "images": [
      "https://images.openfoodfacts.org/images/products/00111002/front_en.3.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 724
  },
  {
    "title": "White Cheddar Rice Cakes",
    "description": "Airy crunchy popped rice cakes dusted with savory white cheddar.",
    "price": 320,
    "originalPrice": null,
    "discount": null,
    "badge": "Roasted",
    "isDeal": false,
    "unit": "130 g pack",
    "category": "Snacks",
    "brand": "SweetHaven",
    "gender": "N/A",
    "size": [
      "130 g pack"
    ],
    "color": [
      "Mixed"
    ],
    "stockLevel": 177,
    "images": [
      "https://images.openfoodfacts.org/images/products/890/408/330/4036/front_en.4.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 771
  },
  {
    "title": "Freeze-Dried Apple Crisps",
    "description": "100% pure fruit apple slices gently dried to a naturally sweet crunch.",
    "price": 350,
    "originalPrice": null,
    "discount": null,
    "badge": "Family Size",
    "isDeal": false,
    "unit": "60 g bag",
    "category": "Snacks",
    "brand": "BudgetMart Snacks",
    "gender": "N/A",
    "size": [
      "60 g bag"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 196,
    "images": [
      "https://images.openfoodfacts.org/images/products/20690168/front_pl.22.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 818
  },
  {
    "title": "Crispy Dried Mango Slices",
    "description": "Chewy naturally sweet sun-dried ripe mango strips with no added dye.",
    "price": 480,
    "originalPrice": 530,
    "discount": "10% OFF",
    "badge": "Crispy Treat",
    "isDeal": true,
    "unit": "150 g pack",
    "category": "Snacks",
    "brand": "CrunchBox",
    "gender": "N/A",
    "size": [
      "150 g pack"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 215,
    "images": [
      "https://images.openfoodfacts.org/images/products/007/417/513/1227/front_en.4.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 865
  },
  {
    "title": "Mini Sesame Chikki Bars",
    "description": "Traditional crunchy jaggery and toasted white sesame energy bars.",
    "price": 250,
    "originalPrice": null,
    "discount": null,
    "badge": "Party Pack",
    "isDeal": false,
    "unit": "200 g pack",
    "category": "Snacks",
    "brand": "NutriBite",
    "gender": "N/A",
    "size": [
      "200 g pack"
    ],
    "color": [
      "Red"
    ],
    "stockLevel": 24,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/863/380/8198/front_en.3.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 62
  },
  {
    "title": "Peanut Brittle Crunch Bar",
    "description": "Classic caramelized jaggery crunch packed with roasted peanuts.",
    "price": 240,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "200 g pack",
    "category": "Snacks",
    "brand": "GoldenCrisp",
    "gender": "N/A",
    "size": [
      "200 g pack"
    ],
    "color": [
      "Mixed"
    ],
    "stockLevel": 43,
    "images": [
      "https://images.openfoodfacts.org/images/products/040/000/001/5798/front_en.3.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 109
  },
  {
    "title": "Creamy Nacho Cheese Dip",
    "description": "Smooth warm-or-chilled spiced cheddar cheese sauce for tortilla snacks.",
    "price": 520,
    "originalPrice": null,
    "discount": null,
    "badge": "Family Size",
    "isDeal": false,
    "unit": "280 g jar",
    "category": "Snacks",
    "brand": "BudgetMart Snacks",
    "gender": "N/A",
    "size": [
      "280 g jar"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 81,
    "images": [
      "https://images.openfoodfacts.org/images/products/063/927/750/3275/front_en.7.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 203
  },
  {
    "title": "Crispy Chicken Nuggets",
    "description": "Tender juicy minced chicken nuggets in golden seasoned breadcrumb crust.",
    "price": 680,
    "originalPrice": 770,
    "discount": "12% OFF",
    "badge": "Quick Meal",
    "isDeal": true,
    "unit": "500 g pack",
    "category": "Frozen Foods",
    "brand": "QuickMeal",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 27,
    "images": [
      "https://images.openfoodfacts.org/images/products/003/100/067/0900/front_en.28.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 533
  },
  {
    "title": "Hot & Spicy Chicken Wings",
    "description": "Marinated frozen wings ready to crisp up in oven or air fryer.",
    "price": 720,
    "originalPrice": null,
    "discount": null,
    "badge": "Family Pack",
    "isDeal": false,
    "unit": "500 g pack",
    "category": "Frozen Foods",
    "brand": "ArcticFresh",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Frozen"
    ],
    "stockLevel": 46,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/370/004/3931/front_en.7.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 580
  },
  {
    "title": "Crispy Chicken Tender Strips",
    "description": "Whole-muscle boneless chicken strips coated in crunchy garlic batter.",
    "price": 740,
    "originalPrice": null,
    "discount": null,
    "badge": "Air-Fry Ready",
    "isDeal": false,
    "unit": "450 g pack",
    "category": "Frozen Foods",
    "brand": "BudgetMart Frozen",
    "gender": "N/A",
    "size": [
      "450 g pack"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 65,
    "images": [
      "https://images.openfoodfacts.org/images/products/003/582/610/5677/front_en.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 627
  },
  {
    "title": "Chicken Popcorn Bites",
    "description": "Bite-sized seasoned crispy chicken poppers ideal for snack platters.",
    "price": 590,
    "originalPrice": 740,
    "discount": "20% OFF",
    "badge": "Bestseller",
    "isDeal": true,
    "unit": "400 g pack",
    "category": "Frozen Foods",
    "brand": "ChefFreeze",
    "gender": "N/A",
    "size": [
      "400 g pack"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 84,
    "images": [
      "https://images.openfoodfacts.org/images/products/731/053/216/0459/front_en.17.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 674
  },
  {
    "title": "Grilled Beef Burger Patties",
    "description": "Prime seasoned halal beef patties frozen fresh for flame grilling.",
    "price": 890,
    "originalPrice": null,
    "discount": null,
    "badge": "Quick Meal",
    "isDeal": false,
    "unit": "6 pcs pack",
    "category": "Frozen Foods",
    "brand": "QuickMeal",
    "gender": "N/A",
    "size": [
      "6 pcs pack"
    ],
    "color": [
      "Frozen"
    ],
    "stockLevel": 122,
    "images": [
      "https://images.openfoodfacts.org/images/products/570/525/016/3158/front_en.5.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 768
  },
  {
    "title": "Chicken Seekh Kabab Pack",
    "description": "Smoky herb-spiced skewered chicken kebabs ready to pan sear.",
    "price": 760,
    "originalPrice": 890,
    "discount": "15% OFF",
    "badge": "Family Pack",
    "isDeal": true,
    "unit": "12 pcs pack",
    "category": "Frozen Foods",
    "brand": "ArcticFresh",
    "gender": "N/A",
    "size": [
      "12 pcs pack"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 141,
    "images": [
      "https://images.openfoodfacts.org/images/products/408/870/010/2428/front_en.4.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 815
  },
  {
    "title": "Beef Gola Kabab Frozen",
    "description": "Authentic spiced tender beef kebabs crafted for quick dawat sides.",
    "price": 880,
    "originalPrice": null,
    "discount": null,
    "badge": "Air-Fry Ready",
    "isDeal": false,
    "unit": "12 pcs pack",
    "category": "Frozen Foods",
    "brand": "BudgetMart Frozen",
    "gender": "N/A",
    "size": [
      "12 pcs pack"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 160,
    "images": [
      "https://images.openfoodfacts.org/images/products/842/540/249/0181/front_es.19.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 862
  },
  {
    "title": "Chicken Malai Boti Frozen",
    "description": "Mild creamy marinated boneless cubes pre-cooked for fast heating.",
    "price": 740,
    "originalPrice": null,
    "discount": null,
    "badge": "Family Pack",
    "isDeal": false,
    "unit": "400 g pack",
    "category": "Frozen Foods",
    "brand": "ArcticFresh",
    "gender": "N/A",
    "size": [
      "400 g pack"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 26,
    "images": [
      "https://images.openfoodfacts.org/images/products/008/685/400/9475/front_en.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 200
  },
  {
    "title": "Chicken Alfredo Pasta Meal",
    "description": "Creamy garlic parmesan fettuccine tossed with grilled chicken strips.",
    "price": 790,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "400 g tray",
    "category": "Frozen Foods",
    "brand": "ChefFreeze",
    "gender": "N/A",
    "size": [
      "400 g tray"
    ],
    "color": [
      "Frozen"
    ],
    "stockLevel": 64,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/060/140/3437/front_en.3.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 294
  },
  {
    "title": "Pepperoni Frozen Pizza",
    "description": "Stone-baked crust topped with tangy tomato sauce, mozzarella, and pepperoni.",
    "price": 890,
    "originalPrice": null,
    "discount": null,
    "badge": "Ready in 5 Min",
    "isDeal": false,
    "unit": "400 g box",
    "category": "Frozen Foods",
    "brand": "FrostKitchen",
    "gender": "N/A",
    "size": [
      "400 g box"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 83,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/960/004/6103/front_en.13.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 341
  },
  {
    "title": "Chicken Tikka Frozen Pizza",
    "description": "Smoky chicken tikka, onions, jalapenos, and stretchy mozzarella cheese.",
    "price": 860,
    "originalPrice": 980,
    "discount": "12% OFF",
    "badge": "Quick Meal",
    "isDeal": true,
    "unit": "420 g box",
    "category": "Frozen Foods",
    "brand": "QuickMeal",
    "gender": "N/A",
    "size": [
      "420 g box"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 102,
    "images": [
      "https://images.openfoodfacts.org/images/products/067/763/600/0003/front_en.4.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 388
  },
  {
    "title": "Mini Chicken Pizza Bites",
    "description": "Fun bite-sized cheesy pizza snacks ready for quick party baking.",
    "price": 620,
    "originalPrice": null,
    "discount": null,
    "badge": "Air-Fry Ready",
    "isDeal": false,
    "unit": "12 pcs box",
    "category": "Frozen Foods",
    "brand": "BudgetMart Frozen",
    "gender": "N/A",
    "size": [
      "12 pcs box"
    ],
    "color": [
      "Frozen"
    ],
    "stockLevel": 140,
    "images": [
      "https://images.openfoodfacts.org/images/products/085/355/200/3414/front_en.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 482
  },
  {
    "title": "Whole Wheat Chakki Parathas",
    "description": "Wholesome fiber-rich flaky whole-wheat frozen parathas.",
    "price": 330,
    "originalPrice": null,
    "discount": null,
    "badge": "Ready in 5 Min",
    "isDeal": false,
    "unit": "5 pcs pack",
    "category": "Frozen Foods",
    "brand": "FrostKitchen",
    "gender": "N/A",
    "size": [
      "5 pcs pack"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 178,
    "images": [
      "https://images.openfoodfacts.org/images/products/955/658/798/8121/front_en.3.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 576
  },
  {
    "title": "Aloo Stuffed Frozen Parathas",
    "description": "Spiced mashed potato filled flatbreads for effortless breakfasts.",
    "price": 360,
    "originalPrice": null,
    "discount": null,
    "badge": "Quick Meal",
    "isDeal": false,
    "unit": "4 pcs pack",
    "category": "Frozen Foods",
    "brand": "QuickMeal",
    "gender": "N/A",
    "size": [
      "4 pcs pack"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 197,
    "images": [
      "https://images.openfoodfacts.org/images/products/084/116/513/8920/front_en.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 623
  },
  {
    "title": "Qeema Stuffed Frozen Parathas",
    "description": "Hearty minced-meat filled flaky parathas spiced with green chili.",
    "price": 480,
    "originalPrice": 560,
    "discount": "15% OFF",
    "badge": "Family Pack",
    "isDeal": true,
    "unit": "4 pcs pack",
    "category": "Frozen Foods",
    "brand": "ArcticFresh",
    "gender": "N/A",
    "size": [
      "4 pcs pack"
    ],
    "color": [
      "Frozen"
    ],
    "stockLevel": 216,
    "images": [
      "https://images.openfoodfacts.org/images/products/060/945/673/4912/front_en.3.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 670
  },
  {
    "title": "Crispy Chicken Vegetable Samosas",
    "description": "Golden triangular pastry pockets filled with spiced minced chicken.",
    "price": 540,
    "originalPrice": null,
    "discount": null,
    "badge": "Air-Fry Ready",
    "isDeal": false,
    "unit": "12 pcs pack",
    "category": "Frozen Foods",
    "brand": "BudgetMart Frozen",
    "gender": "N/A",
    "size": [
      "12 pcs pack"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 25,
    "images": [
      "https://images.openfoodfacts.org/images/products/040/000/117/2834/front_es.3.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 717
  },
  {
    "title": "Crispy Potato Punjabi Samosas",
    "description": "Flaky authentic street-style potato and green pea stuffed samosas.",
    "price": 390,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "12 pcs pack",
    "category": "Frozen Foods",
    "brand": "ChefFreeze",
    "gender": "N/A",
    "size": [
      "12 pcs pack"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 44,
    "images": [
      "https://images.openfoodfacts.org/images/products/376/025/709/1691/front_en.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 764
  },
  {
    "title": "Vegetable Spring Rolls",
    "description": "Crispy golden rolls packed with shredded cabbage, carrot, and noodles.",
    "price": 430,
    "originalPrice": 480,
    "discount": "10% OFF",
    "badge": "Ready in 5 Min",
    "isDeal": true,
    "unit": "12 pcs pack",
    "category": "Frozen Foods",
    "brand": "FrostKitchen",
    "gender": "N/A",
    "size": [
      "12 pcs pack"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 63,
    "images": [
      "https://images.openfoodfacts.org/images/products/062/879/000/1542/front_en.7.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 811
  },
  {
    "title": "Chicken Cheese Spring Rolls",
    "description": "Crunchy golden rolls stuffed with shredded chicken and melted cheese.",
    "price": 590,
    "originalPrice": null,
    "discount": null,
    "badge": "Quick Meal",
    "isDeal": false,
    "unit": "12 pcs pack",
    "category": "Frozen Foods",
    "brand": "QuickMeal",
    "gender": "N/A",
    "size": [
      "12 pcs pack"
    ],
    "color": [
      "Frozen"
    ],
    "stockLevel": 82,
    "images": [
      "https://images.openfoodfacts.org/images/products/405/648/997/8831/front_en.3.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 858
  },
  {
    "title": "Chicken Steamed Momos Dumplings",
    "description": "Soft delicate dumpling wrappers filled with juicy ginger-garlic chicken.",
    "price": 640,
    "originalPrice": null,
    "discount": null,
    "badge": "Family Pack",
    "isDeal": false,
    "unit": "16 pcs pack",
    "category": "Frozen Foods",
    "brand": "ArcticFresh",
    "gender": "N/A",
    "size": [
      "16 pcs pack"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 101,
    "images": [
      "https://images.openfoodfacts.org/images/products/066/181/502/4492/front_en.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 55
  },
  {
    "title": "Golden French Fries Straight Cut",
    "description": "Classic crispy cut potato fries pre-blanched for light golden crunch.",
    "price": 520,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "1 kg bag",
    "category": "Frozen Foods",
    "brand": "ChefFreeze",
    "gender": "N/A",
    "size": [
      "1 kg bag"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 139,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/119/040/0553/front_en.3.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 149
  },
  {
    "title": "Crinkle Cut Potato Fries",
    "description": "Fun wavy crinkle-cut fries built to hold extra ketchup and dips.",
    "price": 480,
    "originalPrice": null,
    "discount": null,
    "badge": "Ready in 5 Min",
    "isDeal": false,
    "unit": "750 g bag",
    "category": "Frozen Foods",
    "brand": "FrostKitchen",
    "gender": "N/A",
    "size": [
      "750 g bag"
    ],
    "color": [
      "Frozen"
    ],
    "stockLevel": 158,
    "images": [
      "https://images.openfoodfacts.org/images/products/312/588/931/2277/front_en.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 196
  },
  {
    "title": "Seasoned Curly Masala Fries",
    "description": "Spicy battered spiral fries bringing café crunch to your kitchen.",
    "price": 440,
    "originalPrice": 500,
    "discount": "12% OFF",
    "badge": "Quick Meal",
    "isDeal": true,
    "unit": "500 g bag",
    "category": "Frozen Foods",
    "brand": "QuickMeal",
    "gender": "N/A",
    "size": [
      "500 g bag"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 177,
    "images": [
      "https://images.openfoodfacts.org/images/products/19969022/front_en.4.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 243
  },
  {
    "title": "Crispy Potato Smiles",
    "description": "Golden mashed potato smiles kids love baked or air fried.",
    "price": 410,
    "originalPrice": null,
    "discount": null,
    "badge": "Family Pack",
    "isDeal": false,
    "unit": "500 g pack",
    "category": "Frozen Foods",
    "brand": "ArcticFresh",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 196,
    "images": [
      "https://images.openfoodfacts.org/images/products/890/600/061/0077/front_en.3.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 290
  },
  {
    "title": "Potato Hash Brown Patties",
    "description": "Crispy shredded golden potato patties ideal for morning fry-ups.",
    "price": 490,
    "originalPrice": null,
    "discount": null,
    "badge": "Air-Fry Ready",
    "isDeal": false,
    "unit": "10 pcs pack",
    "category": "Frozen Foods",
    "brand": "BudgetMart Frozen",
    "gender": "N/A",
    "size": [
      "10 pcs pack"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 215,
    "images": [
      "https://images.openfoodfacts.org/images/products/003/272/981/3357/front_en.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 337
  },
  {
    "title": "Breaded Onion Rings",
    "description": "Sweet crispy battered onion rings ready in minutes as burger sides.",
    "price": 460,
    "originalPrice": 580,
    "discount": "20% OFF",
    "badge": "Bestseller",
    "isDeal": true,
    "unit": "400 g pack",
    "category": "Frozen Foods",
    "brand": "ChefFreeze",
    "gender": "N/A",
    "size": [
      "400 g pack"
    ],
    "color": [
      "Frozen"
    ],
    "stockLevel": 24,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/719/900/6088/front_en.9.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 384
  },
  {
    "title": "Mozzarella Cheese Sticks",
    "description": "Golden herb-breaded gooey mozzarella sticks served hot with marinara.",
    "price": 690,
    "originalPrice": null,
    "discount": null,
    "badge": "Ready in 5 Min",
    "isDeal": false,
    "unit": "300 g pack",
    "category": "Frozen Foods",
    "brand": "FrostKitchen",
    "gender": "N/A",
    "size": [
      "300 g pack"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 43,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/654/205/8422/front_en.4.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 431
  },
  {
    "title": "Frozen Sweet Green Peas",
    "description": "Flash-frozen tender garden peas locking in sweetness year-round.",
    "price": 260,
    "originalPrice": null,
    "discount": null,
    "badge": "Quick Meal",
    "isDeal": false,
    "unit": "500 g bag",
    "category": "Frozen Foods",
    "brand": "QuickMeal",
    "gender": "N/A",
    "size": [
      "500 g bag"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 62,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/354/504/1451/front_en.8.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 478
  },
  {
    "title": "Frozen Sweet Corn Kernels",
    "description": "Crisp golden corn kernels ready for soups, salads, and fried rice.",
    "price": 280,
    "originalPrice": 330,
    "discount": "15% OFF",
    "badge": "Family Pack",
    "isDeal": true,
    "unit": "500 g bag",
    "category": "Frozen Foods",
    "brand": "ArcticFresh",
    "gender": "N/A",
    "size": [
      "500 g bag"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 81,
    "images": [
      "https://images.openfoodfacts.org/images/products/066/916/900/0964/front_en.3.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 525
  },
  {
    "title": "Frozen Mixed Vegetables",
    "description": "Convenient diced carrots, peas, beans, and corn for fast stir-fries.",
    "price": 290,
    "originalPrice": null,
    "discount": null,
    "badge": "Air-Fry Ready",
    "isDeal": false,
    "unit": "500 g bag",
    "category": "Frozen Foods",
    "brand": "BudgetMart Frozen",
    "gender": "N/A",
    "size": [
      "500 g bag"
    ],
    "color": [
      "Frozen"
    ],
    "stockLevel": 100,
    "images": [
      "https://images.openfoodfacts.org/images/products/500/011/612/9157/front_en.4.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 572
  },
  {
    "title": "Frozen Broccoli Florets",
    "description": "Hand-trimmed green broccoli florets flash-frozen at peak nutrition.",
    "price": 440,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "500 g bag",
    "category": "Frozen Foods",
    "brand": "ChefFreeze",
    "gender": "N/A",
    "size": [
      "500 g bag"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 119,
    "images": [
      "https://images.openfoodfacts.org/images/products/003/003/493/2510/front_en.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 619
  },
  {
    "title": "Frozen Spinach Chopped Cubes",
    "description": "Pre-washed chopped spinach portioned cleanly for curries and pasta.",
    "price": 240,
    "originalPrice": 270,
    "discount": "10% OFF",
    "badge": "Ready in 5 Min",
    "isDeal": true,
    "unit": "450 g pack",
    "category": "Frozen Foods",
    "brand": "FrostKitchen",
    "gender": "N/A",
    "size": [
      "450 g pack"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 138,
    "images": [
      "https://images.openfoodfacts.org/images/products/20859909/front_en.11.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 666
  },
  {
    "title": "Frozen Mixed Berries Blend",
    "description": "Strawberries, blueberries, and raspberries ideal for smoothies and bowls.",
    "price": 890,
    "originalPrice": null,
    "discount": null,
    "badge": "Quick Meal",
    "isDeal": false,
    "unit": "400 g bag",
    "category": "Frozen Foods",
    "brand": "QuickMeal",
    "gender": "N/A",
    "size": [
      "400 g bag"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 157,
    "images": [
      "https://images.openfoodfacts.org/images/products/26341880/front_en.13.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 713
  },
  {
    "title": "Frozen Mango Chunks",
    "description": "Sweet ripe Pakistani mango cubes ready for instant thick smoothies.",
    "price": 490,
    "originalPrice": null,
    "discount": null,
    "badge": "Family Pack",
    "isDeal": false,
    "unit": "500 g bag",
    "category": "Frozen Foods",
    "brand": "ArcticFresh",
    "gender": "N/A",
    "size": [
      "500 g bag"
    ],
    "color": [
      "Frozen"
    ],
    "stockLevel": 176,
    "images": [
      "https://images.openfoodfacts.org/images/products/00263207/front_en.5.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 760
  },
  {
    "title": "Frozen Breaded Fish Fillets",
    "description": "Flaky white fish coated in crunchy herb breadcrumbs.",
    "price": 790,
    "originalPrice": 960,
    "discount": "18% OFF",
    "badge": "Air-Fry Ready",
    "isDeal": true,
    "unit": "400 g pack",
    "category": "Frozen Foods",
    "brand": "BudgetMart Frozen",
    "gender": "N/A",
    "size": [
      "400 g pack"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 195,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/113/007/6497/front_en.3.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 807
  },
  {
    "title": "Belgian Chocolate Ice Cream Tub",
    "description": "Rich velvety double-chocolate dairy ice cream swirled with fudge.",
    "price": 980,
    "originalPrice": null,
    "discount": null,
    "badge": "Ready in 5 Min",
    "isDeal": false,
    "unit": "1 Litre tub",
    "category": "Frozen Foods",
    "brand": "FrostKitchen",
    "gender": "N/A",
    "size": [
      "1 Litre tub"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 23,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/111/050/7129/front_en.10.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 51
  },
  {
    "title": "Kulfa Pistachio Family Ice Cream",
    "description": "Traditional cardamom milk frozen dessert packed with crushed pistachios.",
    "price": 940,
    "originalPrice": null,
    "discount": null,
    "badge": "Family Pack",
    "isDeal": false,
    "unit": "1 Litre tub",
    "category": "Frozen Foods",
    "brand": "ArcticFresh",
    "gender": "N/A",
    "size": [
      "1 Litre tub"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 61,
    "images": [
      "https://images.openfoodfacts.org/images/products/007/457/095/0034/front_en.9.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 145
  },
  {
    "title": "Mango Delight Ice Cream Tub",
    "description": "Silky tropical mango cream swirled with ripe fruit puree.",
    "price": 890,
    "originalPrice": null,
    "discount": null,
    "badge": "Air-Fry Ready",
    "isDeal": false,
    "unit": "1 Litre tub",
    "category": "Frozen Foods",
    "brand": "BudgetMart Frozen",
    "gender": "N/A",
    "size": [
      "1 Litre tub"
    ],
    "color": [
      "Fresh"
    ],
    "stockLevel": 80,
    "images": [
      "https://images.openfoodfacts.org/images/products/007/457/046/2032/front_en.4.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 192
  },
  {
    "title": "Strawberry Cheesecake Ice Cream",
    "description": "Creamy cheesecake ice cream laced with berry ribbon and biscuit crumbs.",
    "price": 680,
    "originalPrice": 850,
    "discount": "20% OFF",
    "badge": "Bestseller",
    "isDeal": true,
    "unit": "500 ml pint",
    "category": "Frozen Foods",
    "brand": "ChefFreeze",
    "gender": "N/A",
    "size": [
      "500 ml pint"
    ],
    "color": [
      "Golden"
    ],
    "stockLevel": 99,
    "images": [
      "https://images.openfoodfacts.org/images/products/501/025/156/1262/front_en.3.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 239
  },
  {
    "title": "Mixed Fruit Sorbet Tub",
    "description": "Refreshing dairy-free frozen fruit sorbet bursting with berry flavor.",
    "price": 590,
    "originalPrice": null,
    "discount": null,
    "badge": "Ready in 5 Min",
    "isDeal": false,
    "unit": "500 ml pint",
    "category": "Frozen Foods",
    "brand": "FrostKitchen",
    "gender": "N/A",
    "size": [
      "500 ml pint"
    ],
    "color": [
      "Frozen"
    ],
    "stockLevel": 118,
    "images": [
      "https://images.openfoodfacts.org/images/products/007/064/002/3127/front_en.3.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 286
  },
  {
    "title": "Super Kernel Basmati Rice",
    "description": "Long-grain fragrant Basmati from Chenab basin with non-sticky texture.",
    "price": 1950,
    "originalPrice": 2290,
    "discount": "15% OFF",
    "badge": "Pantry Staple",
    "isDeal": true,
    "unit": "5 kg bag",
    "category": "Pantry Essentials",
    "brand": "SpiceRoute",
    "gender": "N/A",
    "size": [
      "5 kg bag"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 64,
    "images": [
      "https://images.openfoodfacts.org/images/products/890/153/706/1019/front_fr.27.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 616
  },
  {
    "title": "Sella Golden Parboiled Rice",
    "description": "Extra-long resilient golden rice prized for dum biryani and zarda.",
    "price": 1780,
    "originalPrice": null,
    "discount": null,
    "badge": "Pure & Natural",
    "isDeal": false,
    "unit": "5 kg bag",
    "category": "Pantry Essentials",
    "brand": "PureHarvest",
    "gender": "N/A",
    "size": [
      "5 kg bag"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 102,
    "images": [
      "https://images.openfoodfacts.org/images/products/000/787/423/5204/front_en.3.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 710
  },
  {
    "title": "Organic Brown Wholegrain Rice",
    "description": "Fiber-rich nutty brown rice for wholesome meal prep bowls.",
    "price": 790,
    "originalPrice": 880,
    "discount": "10% OFF",
    "badge": "Aged 2 Years",
    "isDeal": true,
    "unit": "2 kg pack",
    "category": "Pantry Essentials",
    "brand": "Chenab Gold",
    "gender": "N/A",
    "size": [
      "2 kg pack"
    ],
    "color": [
      "Amber"
    ],
    "stockLevel": 121,
    "images": [
      "https://images.openfoodfacts.org/images/products/100/939/018/04904/front_en.6.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 757
  },
  {
    "title": "Chakki Fresh Whole Wheat Atta",
    "description": "Stone-ground fiber-rich wheat flour for soft fluffy daily rotis.",
    "price": 1420,
    "originalPrice": null,
    "discount": null,
    "badge": "Heart Healthy",
    "isDeal": false,
    "unit": "10 kg bag",
    "category": "Pantry Essentials",
    "brand": "HeartCare",
    "gender": "N/A",
    "size": [
      "10 kg bag"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 140,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/133/105/1040/front_en.6.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 804
  },
  {
    "title": "Fine White All-Purpose Flour",
    "description": "Sifted fine maida ideal for baking cakes, naan, and pastries.",
    "price": 310,
    "originalPrice": null,
    "discount": null,
    "badge": "Pantry Staple",
    "isDeal": false,
    "unit": "2 kg pack",
    "category": "Pantry Essentials",
    "brand": "SpiceRoute",
    "gender": "N/A",
    "size": [
      "2 kg pack"
    ],
    "color": [
      "Gold"
    ],
    "stockLevel": 159,
    "images": [
      "https://images.openfoodfacts.org/images/products/560/276/500/1022/front_en.3.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 851
  },
  {
    "title": "Gram Flour (Pure Besan)",
    "description": "Fine ground chickpea flour essential for crispy pakoras and kadhi.",
    "price": 340,
    "originalPrice": 410,
    "discount": "18% OFF",
    "badge": "Value Pack",
    "isDeal": true,
    "unit": "1 kg pack",
    "category": "Pantry Essentials",
    "brand": "BudgetMart Value",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 178,
    "images": [
      "https://images.openfoodfacts.org/images/products/003/997/811/3320/front_en.4.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 48
  },
  {
    "title": "Fine Roasted Semolina (Suji)",
    "description": "Golden granular wheat semolina for halwa, pasta, and crisp coating.",
    "price": 240,
    "originalPrice": null,
    "discount": null,
    "badge": "Pure & Natural",
    "isDeal": false,
    "unit": "1 kg pack",
    "category": "Pantry Essentials",
    "brand": "PureHarvest",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Amber"
    ],
    "stockLevel": 197,
    "images": [
      "https://images.openfoodfacts.org/images/products/085/940/300/6467/front_en.3.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 95
  },
  {
    "title": "Corn Flour Starch Pack",
    "description": "Ultra-fine thickening starch for soups, sauces, and desserts.",
    "price": 190,
    "originalPrice": null,
    "discount": null,
    "badge": "Aged 2 Years",
    "isDeal": false,
    "unit": "400 g box",
    "category": "Pantry Essentials",
    "brand": "Chenab Gold",
    "gender": "N/A",
    "size": [
      "400 g box"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 216,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/990/000/3875/front_en.4.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 142
  },
  {
    "title": "Pure Premium Canola Cooking Oil",
    "description": "Triple-refined low-absorb canola oil rich in Omega-3 and Omega-6.",
    "price": 1650,
    "originalPrice": 1880,
    "discount": "12% OFF",
    "badge": "Heart Healthy",
    "isDeal": true,
    "unit": "3 Litre pouch",
    "category": "Pantry Essentials",
    "brand": "HeartCare",
    "gender": "N/A",
    "size": [
      "3 Litre pouch"
    ],
    "color": [
      "Gold"
    ],
    "stockLevel": 25,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/111/088/6750/front_en.3.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 189
  },
  {
    "title": "Sunflower Heart Cooking Oil",
    "description": "Light cholesterol-free sunflower oil ideal for everyday frying.",
    "price": 2690,
    "originalPrice": null,
    "discount": null,
    "badge": "Pantry Staple",
    "isDeal": false,
    "unit": "5 Litre bottle",
    "category": "Pantry Essentials",
    "brand": "SpiceRoute",
    "gender": "N/A",
    "size": [
      "5 Litre bottle"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 44,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/023/202/7727/front_en.4.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 236
  },
  {
    "title": "Extra Virgin Olive Oil",
    "description": "Cold-pressed Mediterranean olive oil perfect for salads and dipping.",
    "price": 1890,
    "originalPrice": null,
    "discount": null,
    "badge": "Value Pack",
    "isDeal": false,
    "unit": "500 ml bottle",
    "category": "Pantry Essentials",
    "brand": "BudgetMart Value",
    "gender": "N/A",
    "size": [
      "500 ml bottle"
    ],
    "color": [
      "Amber"
    ],
    "stockLevel": 63,
    "images": [
      "https://images.openfoodfacts.org/images/products/25185003/front_en.25.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 283
  },
  {
    "title": "Pomace Cooking Olive Oil",
    "description": "Mild high-smoke-point olive oil suited for roasting and sautéing.",
    "price": 2450,
    "originalPrice": 3060,
    "discount": "20% OFF",
    "badge": "Pure & Natural",
    "isDeal": true,
    "unit": "1 Litre bottle",
    "category": "Pantry Essentials",
    "brand": "PureHarvest",
    "gender": "N/A",
    "size": [
      "1 Litre bottle"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 82,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/111/008/2190/front_en.3.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 330
  },
  {
    "title": "Organic Cold-Pressed Coconut Oil",
    "description": "Unrefined fragrant virgin coconut oil for cooking and wellness.",
    "price": 980,
    "originalPrice": null,
    "discount": null,
    "badge": "Aged 2 Years",
    "isDeal": false,
    "unit": "400 ml jar",
    "category": "Pantry Essentials",
    "brand": "Chenab Gold",
    "gender": "N/A",
    "size": [
      "400 ml jar"
    ],
    "color": [
      "Gold"
    ],
    "stockLevel": 101,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/111/078/6579/front_en.4.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 377
  },
  {
    "title": "Pure Vegetable Cooking Ghee",
    "description": "Rich traditional vanaspati cooking ghee for savory curries and frying.",
    "price": 540,
    "originalPrice": null,
    "discount": null,
    "badge": "Heart Healthy",
    "isDeal": false,
    "unit": "1 kg pouch",
    "category": "Pantry Essentials",
    "brand": "HeartCare",
    "gender": "N/A",
    "size": [
      "1 kg pouch"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 120,
    "images": [
      "https://images.openfoodfacts.org/images/products/086/000/598/4404/front_en.8.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 424
  },
  {
    "title": "White Refined Crystal Sugar",
    "description": "Sparkling clean granulated cane sugar for tea, baking, and desserts.",
    "price": 310,
    "originalPrice": 360,
    "discount": "15% OFF",
    "badge": "Pantry Staple",
    "isDeal": true,
    "unit": "2 kg pack",
    "category": "Pantry Essentials",
    "brand": "SpiceRoute",
    "gender": "N/A",
    "size": [
      "2 kg pack"
    ],
    "color": [
      "Amber"
    ],
    "stockLevel": 139,
    "images": [
      "https://images.openfoodfacts.org/images/products/068/125/005/2119/front_en.3.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 471
  },
  {
    "title": "Natural Brown Cane Sugar",
    "description": "Lightly molasses-kissed soft brown sugar for coffee and cookies.",
    "price": 290,
    "originalPrice": null,
    "discount": null,
    "badge": "Value Pack",
    "isDeal": false,
    "unit": "1 kg pack",
    "category": "Pantry Essentials",
    "brand": "BudgetMart Value",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 158,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/238/304/0008/front_en.3.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 518
  },
  {
    "title": "Raw Organic Desi Gur (Jaggery)",
    "description": "Unrefined earthy sugarcane jaggery blocks packed with minerals.",
    "price": 360,
    "originalPrice": null,
    "discount": null,
    "badge": "Pure & Natural",
    "isDeal": false,
    "unit": "1 kg pack",
    "category": "Pantry Essentials",
    "brand": "PureHarvest",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Gold"
    ],
    "stockLevel": 177,
    "images": [
      "https://images.openfoodfacts.org/images/products/066/370/127/6565/front_en.3.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 565
  },
  {
    "title": "Pure Forest Multiflora Honey",
    "description": "Unprocessed raw golden honey harvested from wild mountain blossoms.",
    "price": 980,
    "originalPrice": 1090,
    "discount": "10% OFF",
    "badge": "Aged 2 Years",
    "isDeal": true,
    "unit": "500 g jar",
    "category": "Pantry Essentials",
    "brand": "Chenab Gold",
    "gender": "N/A",
    "size": [
      "500 g jar"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 196,
    "images": [
      "https://images.openfoodfacts.org/images/products/27029008/front_en.36.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 612
  },
  {
    "title": "Himalayan Pink Rock Salt",
    "description": "Mineral-rich Khewra pink salt finely ground for everyday cooking.",
    "price": 120,
    "originalPrice": null,
    "discount": null,
    "badge": "Heart Healthy",
    "isDeal": false,
    "unit": "800 g pouch",
    "category": "Pantry Essentials",
    "brand": "HeartCare",
    "gender": "N/A",
    "size": [
      "800 g pouch"
    ],
    "color": [
      "Amber"
    ],
    "stockLevel": 215,
    "images": [
      "https://images.openfoodfacts.org/images/products/200/000/016/2174/front_en.8.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 659
  },
  {
    "title": "Iodized Fine Table Salt",
    "description": "Pure refined free-flowing iodized salt for balanced daily nutrition.",
    "price": 80,
    "originalPrice": null,
    "discount": null,
    "badge": "Pantry Staple",
    "isDeal": false,
    "unit": "800 g pack",
    "category": "Pantry Essentials",
    "brand": "SpiceRoute",
    "gender": "N/A",
    "size": [
      "800 g pack"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 24,
    "images": [
      "https://images.openfoodfacts.org/images/products/860/600/221/0038/front_en.5.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 706
  },
  {
    "title": "Split Yellow Lentils (Moong)",
    "description": "Quick-cooking creamy yellow moong daal high in plant protein.",
    "price": 390,
    "originalPrice": 480,
    "discount": "18% OFF",
    "badge": "Value Pack",
    "isDeal": true,
    "unit": "1 kg pack",
    "category": "Pantry Essentials",
    "brand": "BudgetMart Value",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Gold"
    ],
    "stockLevel": 43,
    "images": [
      "https://images.openfoodfacts.org/images/products/406/779/617/5295/front_de.3.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 753
  },
  {
    "title": "Split Red Lentils (Masoor)",
    "description": "Vibrant orange lentils ideal for comforting soups and tadka daal.",
    "price": 360,
    "originalPrice": null,
    "discount": null,
    "badge": "Pure & Natural",
    "isDeal": false,
    "unit": "1 kg pack",
    "category": "Pantry Essentials",
    "brand": "PureHarvest",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 62,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/111/086/2853/front_en.4.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 800
  },
  {
    "title": "Split Bengal Gram (Chana Daal)",
    "description": "Hearty golden split chickpeas prized for daal fry and shami kabab.",
    "price": 340,
    "originalPrice": null,
    "discount": null,
    "badge": "Aged 2 Years",
    "isDeal": false,
    "unit": "1 kg pack",
    "category": "Pantry Essentials",
    "brand": "Chenab Gold",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Amber"
    ],
    "stockLevel": 81,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/111/089/6544/front_en.8.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 847
  },
  {
    "title": "White Chickpeas (Kabuli Chana)",
    "description": "Plump tender chickpeas perfect for lahore cholay and creamy hummus.",
    "price": 420,
    "originalPrice": 480,
    "discount": "12% OFF",
    "badge": "Heart Healthy",
    "isDeal": true,
    "unit": "1 kg pack",
    "category": "Pantry Essentials",
    "brand": "HeartCare",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 100,
    "images": [
      "https://images.openfoodfacts.org/images/products/003/997/811/4228/front_en.4.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 44
  },
  {
    "title": "Black Chickpeas (Kala Chana)",
    "description": "Iron-rich dark chickpeas ideal for chaat and protein-packed stews.",
    "price": 350,
    "originalPrice": null,
    "discount": null,
    "badge": "Pantry Staple",
    "isDeal": false,
    "unit": "1 kg pack",
    "category": "Pantry Essentials",
    "brand": "SpiceRoute",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Gold"
    ],
    "stockLevel": 119,
    "images": [
      "https://images.openfoodfacts.org/images/products/00442084/front_en.3.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 91
  },
  {
    "title": "Red Kidney Beans (Rajma)",
    "description": "Meaty deep-red kidney beans crafted for rich spiced rajma chawal.",
    "price": 490,
    "originalPrice": null,
    "discount": null,
    "badge": "Value Pack",
    "isDeal": false,
    "unit": "1 kg pack",
    "category": "Pantry Essentials",
    "brand": "BudgetMart Value",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 138,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/133/102/0763/front_en.7.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 138
  },
  {
    "title": "Whole Black Lentils (Daal Makhni)",
    "description": "Creamy urad whole lentils essential for buttery slow-cooked makhni.",
    "price": 560,
    "originalPrice": 700,
    "discount": "20% OFF",
    "badge": "Pure & Natural",
    "isDeal": true,
    "unit": "1 kg pack",
    "category": "Pantry Essentials",
    "brand": "PureHarvest",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "Amber"
    ],
    "stockLevel": 157,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/113/050/1359/front_en.7.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 185
  },
  {
    "title": "Whole Green Mung Beans",
    "description": "Wholesome sprouting green beans packed with fiber and protein.",
    "price": 390,
    "originalPrice": null,
    "discount": null,
    "badge": "Aged 2 Years",
    "isDeal": false,
    "unit": "1 kg pack",
    "category": "Pantry Essentials",
    "brand": "Chenab Gold",
    "gender": "N/A",
    "size": [
      "1 kg pack"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 176,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/130/300/3299/front_en.5.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 232
  },
  {
    "title": "Durum Wheat Spaghetti Pasta",
    "description": "Al-dente golden Italian-style spaghetti for classic tomato sauces.",
    "price": 320,
    "originalPrice": null,
    "discount": null,
    "badge": "Heart Healthy",
    "isDeal": false,
    "unit": "500 g pack",
    "category": "Pantry Essentials",
    "brand": "HeartCare",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Gold"
    ],
    "stockLevel": 195,
    "images": [
      "https://images.openfoodfacts.org/images/products/20546281/front_en.21.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 279
  },
  {
    "title": "Elbow Macaroni Family Pack",
    "description": "Classic curved macaroni perfect for mac-and-cheese and chaat.",
    "price": 240,
    "originalPrice": null,
    "discount": null,
    "badge": "Value Pack",
    "isDeal": false,
    "unit": "400 g pack",
    "category": "Pantry Essentials",
    "brand": "BudgetMart Value",
    "gender": "N/A",
    "size": [
      "400 g pack"
    ],
    "color": [
      "Amber"
    ],
    "stockLevel": 23,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/133/340/0503/front_en.3.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 373
  },
  {
    "title": "Egg Hakka Chow Mein Noodles",
    "description": "Springy restaurant-style stir-fry noodles ready in 4 minutes.",
    "price": 280,
    "originalPrice": null,
    "discount": null,
    "badge": "Pure & Natural",
    "isDeal": false,
    "unit": "400 g pack",
    "category": "Pantry Essentials",
    "brand": "PureHarvest",
    "gender": "N/A",
    "size": [
      "400 g pack"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 42,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/960/000/0096/front_en.14.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 420
  },
  {
    "title": "Instant Chicken Ramen Multipack",
    "description": "Quick spicy comforting instant noodles ready for midnight cravings.",
    "price": 360,
    "originalPrice": 400,
    "discount": "10% OFF",
    "badge": "Aged 2 Years",
    "isDeal": true,
    "unit": "5 packs bundle",
    "category": "Pantry Essentials",
    "brand": "Chenab Gold",
    "gender": "N/A",
    "size": [
      "5 packs bundle"
    ],
    "color": [
      "Gold"
    ],
    "stockLevel": 61,
    "images": [
      "https://images.openfoodfacts.org/images/products/003/114/605/8105/front_en.22.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 467
  },
  {
    "title": "Instant Masala Oats Pouch",
    "description": "Wholesome rolled oats blended with savory spices for fast breakfasts.",
    "price": 420,
    "originalPrice": null,
    "discount": null,
    "badge": "Heart Healthy",
    "isDeal": false,
    "unit": "500 g pack",
    "category": "Pantry Essentials",
    "brand": "HeartCare",
    "gender": "N/A",
    "size": [
      "500 g pack"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 80,
    "images": [
      "https://images.openfoodfacts.org/images/products/000/957/000/0069/front_en.3.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 514
  },
  {
    "title": "Rolled Old-Fashioned Oats",
    "description": "100% pure whole grain oat flakes ideal for porridge and smoothies.",
    "price": 690,
    "originalPrice": null,
    "discount": null,
    "badge": "Pantry Staple",
    "isDeal": false,
    "unit": "1 kg tin",
    "category": "Pantry Essentials",
    "brand": "SpiceRoute",
    "gender": "N/A",
    "size": [
      "1 kg tin"
    ],
    "color": [
      "Amber"
    ],
    "stockLevel": 99,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/149/815/0662/front_en.34.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 561
  },
  {
    "title": "Honey Corn Flakes Cereal",
    "description": "Crispy toasted golden corn flakes glazed lightly with sweet honey.",
    "price": 580,
    "originalPrice": 710,
    "discount": "18% OFF",
    "badge": "Value Pack",
    "isDeal": true,
    "unit": "400 g box",
    "category": "Pantry Essentials",
    "brand": "BudgetMart Value",
    "gender": "N/A",
    "size": [
      "400 g box"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 118,
    "images": [
      "https://images.openfoodfacts.org/images/products/082/791/207/5977/front_en.6.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 608
  },
  {
    "title": "Spicy Chili Garlic Sauce",
    "description": "Fiery tangy red chili and crushed garlic dipping sauce.",
    "price": 360,
    "originalPrice": null,
    "discount": null,
    "badge": "Aged 2 Years",
    "isDeal": false,
    "unit": "500 g bottle",
    "category": "Pantry Essentials",
    "brand": "Chenab Gold",
    "gender": "N/A",
    "size": [
      "500 g bottle"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 156,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/111/013/1362/front_en.66.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 702
  },
  {
    "title": "Creamy Real Mayonnaise Jar",
    "description": "Velvety rich egg mayonnaise ideal for coleslaw, sandwiches, and dips.",
    "price": 460,
    "originalPrice": 520,
    "discount": "12% OFF",
    "badge": "Heart Healthy",
    "isDeal": true,
    "unit": "400 g jar",
    "category": "Pantry Essentials",
    "brand": "HeartCare",
    "gender": "N/A",
    "size": [
      "400 g jar"
    ],
    "color": [
      "Amber"
    ],
    "stockLevel": 175,
    "images": [
      "https://images.openfoodfacts.org/images/products/002/300/500/2701/front_en.3.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 749
  },
  {
    "title": "Naturally Brewed Soy Sauce",
    "description": "Savory aged dark soy sauce essential for marinades and fried rice.",
    "price": 290,
    "originalPrice": null,
    "discount": null,
    "badge": "Pantry Staple",
    "isDeal": false,
    "unit": "300 ml bottle",
    "category": "Pantry Essentials",
    "brand": "SpiceRoute",
    "gender": "N/A",
    "size": [
      "300 ml bottle"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 194,
    "images": [
      "https://images.openfoodfacts.org/images/products/001/111/070/2098/front_en.6.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 796
  },
  {
    "title": "White Distilled Vinegar",
    "description": "Clean sharp cooking vinegar for pickling, dressings, and marinades.",
    "price": 140,
    "originalPrice": null,
    "discount": null,
    "badge": "Value Pack",
    "isDeal": false,
    "unit": "500 ml bottle",
    "category": "Pantry Essentials",
    "brand": "BudgetMart Value",
    "gender": "N/A",
    "size": [
      "500 ml bottle"
    ],
    "color": [
      "Gold"
    ],
    "stockLevel": 213,
    "images": [
      "https://images.openfoodfacts.org/images/products/004/228/770/0556/front_en.3.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 843
  },
  {
    "title": "Apple Cider Vinegar Unfiltered",
    "description": "Raw organic ACV with mother culture for wellness and salad vinaigrettes.",
    "price": 690,
    "originalPrice": 860,
    "discount": "20% OFF",
    "badge": "Pure & Natural",
    "isDeal": true,
    "unit": "500 ml bottle",
    "category": "Pantry Essentials",
    "brand": "PureHarvest",
    "gender": "N/A",
    "size": [
      "500 ml bottle"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 22,
    "images": [
      "https://images.openfoodfacts.org/images/products/890/307/100/5337/front_en.3.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 40
  },
  {
    "title": "Pure Red Chili Powder",
    "description": "Vibrant fiery ground red chilies with zero artificial colorants.",
    "price": 290,
    "originalPrice": null,
    "discount": null,
    "badge": "Aged 2 Years",
    "isDeal": false,
    "unit": "200 g pack",
    "category": "Pantry Essentials",
    "brand": "Chenab Gold",
    "gender": "N/A",
    "size": [
      "200 g pack"
    ],
    "color": [
      "Amber"
    ],
    "stockLevel": 41,
    "images": [
      "https://images.openfoodfacts.org/images/products/006/620/000/1865/front_fr.3.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 87
  },
  {
    "title": "Pure Turmeric Powder (Haldi)",
    "description": "Golden earthy aromatic turmeric rich in natural curcumin.",
    "price": 260,
    "originalPrice": null,
    "discount": null,
    "badge": "Heart Healthy",
    "isDeal": false,
    "unit": "200 g pack",
    "category": "Pantry Essentials",
    "brand": "HeartCare",
    "gender": "N/A",
    "size": [
      "200 g pack"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 60,
    "images": [
      "https://images.openfoodfacts.org/images/products/005/117/935/1400/front_en.4.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 134
  },
  {
    "title": "Ground Coriander Powder (Dhania)",
    "description": "Fragrant fresh-milled coriander seeds ideal for curries and rubs.",
    "price": 240,
    "originalPrice": 280,
    "discount": "15% OFF",
    "badge": "Pantry Staple",
    "isDeal": true,
    "unit": "200 g pack",
    "category": "Pantry Essentials",
    "brand": "SpiceRoute",
    "gender": "N/A",
    "size": [
      "200 g pack"
    ],
    "color": [
      "Gold"
    ],
    "stockLevel": 79,
    "images": [
      "https://images.openfoodfacts.org/images/products/933/588/600/3199/front_en.3.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 181
  },
  {
    "title": "Roasted Garam Masala Blend",
    "description": "Classic aromatic blend of cardamom, cinnamon, cloves, and black pepper.",
    "price": 290,
    "originalPrice": null,
    "discount": null,
    "badge": "Value Pack",
    "isDeal": false,
    "unit": "100 g box",
    "category": "Pantry Essentials",
    "brand": "BudgetMart Value",
    "gender": "N/A",
    "size": [
      "100 g box"
    ],
    "color": [
      "Brown"
    ],
    "stockLevel": 98,
    "images": [
      "https://images.openfoodfacts.org/images/products/890/424/693/0515/front_fr.9.400.jpg"
    ],
    "rating": 4.9,
    "soldQuantity": 228
  },
  {
    "title": "Whole Black Peppercorns",
    "description": "Pungent bold Tellicherry peppercorns ideal for freshly cracked seasoning.",
    "price": 390,
    "originalPrice": null,
    "discount": null,
    "badge": "Pure & Natural",
    "isDeal": false,
    "unit": "100 g pouch",
    "category": "Pantry Essentials",
    "brand": "PureHarvest",
    "gender": "N/A",
    "size": [
      "100 g pouch"
    ],
    "color": [
      "Amber"
    ],
    "stockLevel": 117,
    "images": [
      "https://images.openfoodfacts.org/images/products/890/290/542/2418/front_en.3.400.jpg"
    ],
    "rating": 4.3,
    "soldQuantity": 275
  },
  {
    "title": "Roasted Cumin Seeds (Zeera)",
    "description": "Warm aromatic whole white cumin seeds for fragrant tempering.",
    "price": 340,
    "originalPrice": 380,
    "discount": "10% OFF",
    "badge": "Aged 2 Years",
    "isDeal": true,
    "unit": "200 g pack",
    "category": "Pantry Essentials",
    "brand": "Chenab Gold",
    "gender": "N/A",
    "size": [
      "200 g pack"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 136,
    "images": [
      "https://images.openfoodfacts.org/images/products/007/874/230/9477/front_en.3.400.jpg"
    ],
    "rating": 4.6,
    "soldQuantity": 322
  },
  {
    "title": "Matic Front-Load Laundry Powder",
    "description": "Low-suds stain-removing enzymatic detergent formulated for washing machines.",
    "price": 980,
    "originalPrice": 1200,
    "discount": "18% OFF",
    "badge": "Fresh Scent",
    "isDeal": true,
    "unit": "2 kg pack",
    "category": "Household",
    "brand": "BudgetMart Home",
    "gender": "N/A",
    "size": [
      "2 kg pack"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 101,
    "images": [
      "https://images.openproductsfacts.org/images/products/074/917/409/6395/front_en.3.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 699
  },
  {
    "title": "Top-Load Fresh Laundry Powder",
    "description": "Brightening high-efficiency powder removing tough grease and collar grime.",
    "price": 920,
    "originalPrice": null,
    "discount": null,
    "badge": "Daily Essential",
    "isDeal": false,
    "unit": "2 kg pack",
    "category": "Household",
    "brand": "PureGuard",
    "gender": "N/A",
    "size": [
      "2 kg pack"
    ],
    "color": [
      "Blue"
    ],
    "stockLevel": 120,
    "images": [
      "https://images.openproductsfacts.org/images/products/074/917/409/8894/front_en.3.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 746
  },
  {
    "title": "Liquid Color-Care Laundry Detergent",
    "description": "Gentle liquid wash that locks bright colors while lifting stains.",
    "price": 1120,
    "originalPrice": null,
    "discount": null,
    "badge": "Deep Clean",
    "isDeal": false,
    "unit": "1.5 Litre bottle",
    "category": "Household",
    "brand": "CleanHome",
    "gender": "N/A",
    "size": [
      "1.5 Litre bottle"
    ],
    "color": [
      "Green"
    ],
    "stockLevel": 139,
    "images": [
      "https://images.openproductsfacts.org/images/products/062/623/212/0721/front_fr.6.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 793
  },
  {
    "title": "Ocean Breeze Fabric Softener",
    "description": "Silky conditioning rinse leaving laundry soft with long-lasting scent.",
    "price": 590,
    "originalPrice": null,
    "discount": null,
    "badge": "Eco Formula",
    "isDeal": false,
    "unit": "1 Litre bottle",
    "category": "Household",
    "brand": "FreshNest",
    "gender": "N/A",
    "size": [
      "1 Litre bottle"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 177,
    "images": [
      "https://images.openproductsfacts.org/images/products/003/700/068/7504/front_en.7.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 37
  },
  {
    "title": "White Clothes Oxygen Bleach",
    "description": "Chlorine-free color-safe brightener that revives dingy cotton whites.",
    "price": 340,
    "originalPrice": null,
    "discount": null,
    "badge": "Fresh Scent",
    "isDeal": false,
    "unit": "500 ml bottle",
    "category": "Household",
    "brand": "BudgetMart Home",
    "gender": "N/A",
    "size": [
      "500 ml bottle"
    ],
    "color": [
      "Blue"
    ],
    "stockLevel": 196,
    "images": [
      "https://images.openproductsfacts.org/images/products/871/974/340/6124/front_en.4.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 84
  },
  {
    "title": "Heavy-Duty Stain Remover Spray",
    "description": "Fast-acting pre-wash spray tackling ink, tea, oil, and grass marks.",
    "price": 540,
    "originalPrice": 680,
    "discount": "20% OFF",
    "badge": "Daily Essential",
    "isDeal": true,
    "unit": "500 ml bottle",
    "category": "Household",
    "brand": "PureGuard",
    "gender": "N/A",
    "size": [
      "500 ml bottle"
    ],
    "color": [
      "Green"
    ],
    "stockLevel": 215,
    "images": [
      "https://images.openproductsfacts.org/images/products/800/148/002/0603/front_en.5.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 131
  },
  {
    "title": "Laundry Scent Booster Beads",
    "description": "Fragrant fresh-linen beads giving towels weeks of crisp aroma.",
    "price": 690,
    "originalPrice": null,
    "discount": null,
    "badge": "Deep Clean",
    "isDeal": false,
    "unit": "250 g tub",
    "category": "Household",
    "brand": "CleanHome",
    "gender": "N/A",
    "size": [
      "250 g tub"
    ],
    "color": [
      "Clear"
    ],
    "stockLevel": 24,
    "images": [
      "https://images.openproductsfacts.org/images/products/541/253/341/8156/front_en.4.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 178
  },
  {
    "title": "Lemon Liquid Dishwashing Gel",
    "description": "Concentrated grease-cutting lemon gel gentle on everyday hands.",
    "price": 290,
    "originalPrice": null,
    "discount": null,
    "badge": "Value Pack",
    "isDeal": false,
    "unit": "500 ml bottle",
    "category": "Household",
    "brand": "SparklePro",
    "gender": "N/A",
    "size": [
      "500 ml bottle"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 43,
    "images": [
      "https://images.openproductsfacts.org/images/products/931/724/130/0181/front_en.3.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 225
  },
  {
    "title": "Dishwash Gel Jumbo Refill Pouch",
    "description": "Economy kitchen refill pouch packed with tough grease fighters.",
    "price": 690,
    "originalPrice": 810,
    "discount": "15% OFF",
    "badge": "Eco Formula",
    "isDeal": true,
    "unit": "1.5 Litre pouch",
    "category": "Household",
    "brand": "FreshNest",
    "gender": "N/A",
    "size": [
      "1.5 Litre pouch"
    ],
    "color": [
      "Blue"
    ],
    "stockLevel": 62,
    "images": [
      "https://images.openproductsfacts.org/images/products/408/870/011/1000/front_en.3.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 272
  },
  {
    "title": "Antibacterial Dishwashing Bar",
    "description": "Long-lasting scouring soap bar leaving steel cookware sparkling clean.",
    "price": 180,
    "originalPrice": null,
    "discount": null,
    "badge": "Fresh Scent",
    "isDeal": false,
    "unit": "300 g twin pack",
    "category": "Household",
    "brand": "BudgetMart Home",
    "gender": "N/A",
    "size": [
      "300 g twin pack"
    ],
    "color": [
      "Green"
    ],
    "stockLevel": 81,
    "images": [
      "https://images.openproductsfacts.org/images/products/885/000/694/4363/front_en.3.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 319
  },
  {
    "title": "Dishwasher All-in-One Tablets",
    "description": "Power-cleaning rinse-aid tablets preventing cloudy glass spots.",
    "price": 1650,
    "originalPrice": null,
    "discount": null,
    "badge": "Daily Essential",
    "isDeal": false,
    "unit": "30 tabs pack",
    "category": "Household",
    "brand": "PureGuard",
    "gender": "N/A",
    "size": [
      "30 tabs pack"
    ],
    "color": [
      "Clear"
    ],
    "stockLevel": 100,
    "images": [
      "https://images.openproductsfacts.org/images/products/571/287/673/6321/front_de.3.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 366
  },
  {
    "title": "Thick Bleach Toilet Bowl Cleaner",
    "description": "Angled-neck disinfecting gel clinging under rims for deep sanitation.",
    "price": 340,
    "originalPrice": null,
    "discount": null,
    "badge": "Fresh Scent",
    "isDeal": false,
    "unit": "750 ml bottle",
    "category": "Household",
    "brand": "BudgetMart Home",
    "gender": "N/A",
    "size": [
      "750 ml bottle"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 61,
    "images": [
      "https://images.openproductsfacts.org/images/products/506/003/382/0681/front_de.3.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 789
  },
  {
    "title": "Soft 2-Ply Facial Tissue Box",
    "description": "Ultra-soft lint-free virgin pulp tissues gentle on sensitive noses.",
    "price": 210,
    "originalPrice": null,
    "discount": null,
    "badge": "Value Pack",
    "isDeal": false,
    "unit": "150 pulls box",
    "category": "Household",
    "brand": "SparklePro",
    "gender": "N/A",
    "size": [
      "150 pulls box"
    ],
    "color": [
      "Clear"
    ],
    "stockLevel": 118,
    "images": [
      "https://images.openproductsfacts.org/images/products/007/328/662/1092/front_en.3.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 80
  },
  {
    "title": "Facial Tissue Family 4-Pack",
    "description": "Multipack value bundle of soft everyday tissues for every room.",
    "price": 790,
    "originalPrice": 930,
    "discount": "15% OFF",
    "badge": "Eco Formula",
    "isDeal": true,
    "unit": "4 x 150 pulls",
    "category": "Household",
    "brand": "FreshNest",
    "gender": "N/A",
    "size": [
      "4 x 150 pulls"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 137,
    "images": [
      "https://images.openproductsfacts.org/images/products/004/902/299/6243/front_en.3.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 127
  },
  {
    "title": "Kitchen Absorbent Paper Towels",
    "description": "Strong quilted rolls ideal for draining oil and wiping spills.",
    "price": 360,
    "originalPrice": null,
    "discount": null,
    "badge": "Fresh Scent",
    "isDeal": false,
    "unit": "2 jumbo rolls",
    "category": "Household",
    "brand": "BudgetMart Home",
    "gender": "N/A",
    "size": [
      "2 jumbo rolls"
    ],
    "color": [
      "Blue"
    ],
    "stockLevel": 156,
    "images": [
      "https://images.openproductsfacts.org/images/products/005/400/039/9077/front_en.3.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 174
  },
  {
    "title": "Soft Bath Toilet Rolls Pack",
    "description": "Plush 2-ply embossed toilet paper dissolving smoothly and cleanly.",
    "price": 890,
    "originalPrice": null,
    "discount": null,
    "badge": "Daily Essential",
    "isDeal": false,
    "unit": "12 rolls pack",
    "category": "Household",
    "brand": "PureGuard",
    "gender": "N/A",
    "size": [
      "12 rolls pack"
    ],
    "color": [
      "Green"
    ],
    "stockLevel": 175,
    "images": [
      "https://images.openproductsfacts.org/images/products/003/600/047/6224/front_en.3.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 221
  },
  {
    "title": "Microfiber Dusting Cloth Set",
    "description": "Washable lint-free cloths trapping dust and moisture with zero streaks.",
    "price": 340,
    "originalPrice": 390,
    "discount": "12% OFF",
    "badge": "Value Pack",
    "isDeal": true,
    "unit": "4 pcs pack",
    "category": "Household",
    "brand": "SparklePro",
    "gender": "N/A",
    "size": [
      "4 pcs pack"
    ],
    "color": [
      "Blue"
    ],
    "stockLevel": 98,
    "images": [
      "https://images.openproductsfacts.org/images/products/502/800/014/11000000155/front_en.16.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 550
  },
  {
    "title": "Automatic Room Freshener Spray",
    "description": "Refreshing mist spray neutralizing kitchen odors and stale air.",
    "price": 480,
    "originalPrice": null,
    "discount": null,
    "badge": "Fresh Scent",
    "isDeal": false,
    "unit": "250 ml can",
    "category": "Household",
    "brand": "BudgetMart Home",
    "gender": "N/A",
    "size": [
      "250 ml can"
    ],
    "color": [
      "Clear"
    ],
    "stockLevel": 136,
    "images": [
      "https://images.openproductsfacts.org/images/products/871/923/800/1841/front_en.4.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 644
  },
  {
    "title": "Natural Citrus Air Freshener",
    "description": "Uplifting zesty orange room spray creating a welcoming clean home.",
    "price": 340,
    "originalPrice": 430,
    "discount": "20% OFF",
    "badge": "Daily Essential",
    "isDeal": true,
    "unit": "300 ml spray",
    "category": "Household",
    "brand": "PureGuard",
    "gender": "N/A",
    "size": [
      "300 ml spray"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 155,
    "images": [
      "https://images.openproductsfacts.org/images/products/899/274/561/0496/front_en.3.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 691
  },
  {
    "title": "Gel Odor Absorber Beads Jar",
    "description": "Spill-free lavender gel beads quietly freshening bathrooms and closets.",
    "price": 320,
    "originalPrice": null,
    "discount": null,
    "badge": "Deep Clean",
    "isDeal": false,
    "unit": "200 g jar",
    "category": "Household",
    "brand": "CleanHome",
    "gender": "N/A",
    "size": [
      "200 g jar"
    ],
    "color": [
      "Blue"
    ],
    "stockLevel": 174,
    "images": [
      "https://images.openproductsfacts.org/images/products/613/250/740/0565/front_ar.3.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 738
  },
  {
    "title": "Mosquito Repellent Electric Refill",
    "description": "Smokeless vapor liquid refill delivering overnight mosquito protection.",
    "price": 390,
    "originalPrice": null,
    "discount": null,
    "badge": "Value Pack",
    "isDeal": false,
    "unit": "45 ml bottle",
    "category": "Household",
    "brand": "SparklePro",
    "gender": "N/A",
    "size": [
      "45 ml bottle"
    ],
    "color": [
      "Green"
    ],
    "stockLevel": 193,
    "images": [
      "https://images.openproductsfacts.org/images/products/079/000/200/0657/front_de.3.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 785
  },
  {
    "title": "Fast-Action Insect Killer Spray",
    "description": "Multi-insect aerosol formula for rapid control of mosquitoes and flies.",
    "price": 540,
    "originalPrice": 640,
    "discount": "15% OFF",
    "badge": "Eco Formula",
    "isDeal": true,
    "unit": "400 ml can",
    "category": "Household",
    "brand": "FreshNest",
    "gender": "N/A",
    "size": [
      "400 ml can"
    ],
    "color": [
      "Clear"
    ],
    "stockLevel": 212,
    "images": [
      "https://images.openproductsfacts.org/images/products/007/154/902/2136/front_en.3.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 832
  },
  {
    "title": "Ant & Cockroach Chalk Sticks",
    "description": "Easy-draw barrier chalk keeping pantry edges free of crawling pests.",
    "price": 120,
    "originalPrice": null,
    "discount": null,
    "badge": "Fresh Scent",
    "isDeal": false,
    "unit": "2 pcs pack",
    "category": "Household",
    "brand": "BudgetMart Home",
    "gender": "N/A",
    "size": [
      "2 pcs pack"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 21,
    "images": [
      "https://images.openproductsfacts.org/images/products/955/611/622/0876/front_en.3.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 879
  },
  {
    "title": "Alkaline AA Batteries Pack",
    "description": "Long-lasting leak-free AA batteries for remotes, clocks, and toys.",
    "price": 340,
    "originalPrice": 380,
    "discount": "10% OFF",
    "badge": "Deep Clean",
    "isDeal": true,
    "unit": "4 pcs pack",
    "category": "Household",
    "brand": "CleanHome",
    "gender": "N/A",
    "size": [
      "4 pcs pack"
    ],
    "color": [
      "Green"
    ],
    "stockLevel": 59,
    "images": [
      "https://images.openproductsfacts.org/images/products/692/040/316/3697/front_en.6.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 123
  },
  {
    "title": "Alkaline AAA Batteries Pack",
    "description": "Reliable high-capacity AAA cells built for everyday electronics.",
    "price": 320,
    "originalPrice": null,
    "discount": null,
    "badge": "Value Pack",
    "isDeal": false,
    "unit": "4 pcs pack",
    "category": "Household",
    "brand": "SparklePro",
    "gender": "N/A",
    "size": [
      "4 pcs pack"
    ],
    "color": [
      "Clear"
    ],
    "stockLevel": 78,
    "images": [
      "https://images.openproductsfacts.org/images/products/763/890/008/3590/front_en.3.400.jpg"
    ],
    "rating": 4.7,
    "soldQuantity": 170
  },
  {
    "title": "LED Energy-Saver Bulb 12W",
    "description": "Bright flicker-free energy-saving LED bulb lasting up to 15,000 hours.",
    "price": 390,
    "originalPrice": null,
    "discount": null,
    "badge": "Eco Formula",
    "isDeal": false,
    "unit": "1 bulb (Cool)",
    "category": "Household",
    "brand": "FreshNest",
    "gender": "N/A",
    "size": [
      "1 bulb (Cool)"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 97,
    "images": [
      "https://images.openproductsfacts.org/images/products/890/421/651/4004/front_en.3.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 217
  },
  {
    "title": "Multi-Surface Disinfectant Wipes",
    "description": "Convenient pre-moistened sanitizing wipes for counters and doorknobs.",
    "price": 460,
    "originalPrice": null,
    "discount": null,
    "badge": "Deep Clean",
    "isDeal": false,
    "unit": "60 wipes pack",
    "category": "Household",
    "brand": "CleanHome",
    "gender": "N/A",
    "size": [
      "60 wipes pack"
    ],
    "color": [
      "Clear"
    ],
    "stockLevel": 154,
    "images": [
      "https://images.openproductsfacts.org/images/products/930/063/360/8743/front_en.3.400.jpg"
    ],
    "rating": 5,
    "soldQuantity": 358
  },
  {
    "title": "Scented Soy Pillar Candle",
    "description": "Clean-burning warm vanilla soy candle adding cozy ambient fragrance.",
    "price": 690,
    "originalPrice": 780,
    "discount": "12% OFF",
    "badge": "Value Pack",
    "isDeal": true,
    "unit": "1 medium jar",
    "category": "Household",
    "brand": "SparklePro",
    "gender": "N/A",
    "size": [
      "1 medium jar"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 173,
    "images": [
      "https://images.openproductsfacts.org/images/products/019/515/828/2429/front_en.3.400.jpg"
    ],
    "rating": 4.4,
    "soldQuantity": 405
  },
  {
    "title": "Antibacterial Protection Soap Bar",
    "description": "Refreshing germ-defense bath soap protecting family skin every day.",
    "price": 420,
    "originalPrice": null,
    "discount": null,
    "badge": "Dermatologist Tested",
    "isDeal": false,
    "unit": "3 x 125 g pack",
    "category": "Personal Care",
    "brand": "DermaGlow",
    "gender": "N/A",
    "size": [
      "3 x 125 g pack"
    ],
    "color": [
      "Clear"
    ],
    "stockLevel": 157,
    "images": [
      "https://images.openbeautyfacts.org/images/products/070/800/230/0363/front_en.4.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 829
  },
  {
    "title": "Rose & Milk Cream Soap Pack",
    "description": "Rich lathering beauty bars blended with milk cream and rose essence.",
    "price": 440,
    "originalPrice": null,
    "discount": null,
    "badge": "Daily Care",
    "isDeal": false,
    "unit": "3 x 125 g pack",
    "category": "Personal Care",
    "brand": "SilkHair",
    "gender": "N/A",
    "size": [
      "3 x 125 g pack"
    ],
    "color": [
      "Pink"
    ],
    "stockLevel": 176,
    "images": [
      "https://images.openbeautyfacts.org/images/products/001/111/101/2158/front_en.8.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 876
  },
  {
    "title": "Charcoal Detox Body Wash",
    "description": "Purifying activated charcoal shower gel lifting sweat and deep dirt.",
    "price": 690,
    "originalPrice": 810,
    "discount": "15% OFF",
    "badge": "Bestseller",
    "isDeal": true,
    "unit": "400 ml bottle",
    "category": "Personal Care",
    "brand": "PureCare",
    "gender": "N/A",
    "size": [
      "400 ml bottle"
    ],
    "color": [
      "Blue"
    ],
    "stockLevel": 195,
    "images": [
      "https://images.openbeautyfacts.org/images/products/400/590/093/9777/front_en.3.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 73
  },
  {
    "title": "Shea Butter Hydrating Shower Gel",
    "description": "Creamy sulfate-free body wash restoring moisture to dry skin.",
    "price": 720,
    "originalPrice": null,
    "discount": null,
    "badge": "Sulfate Free",
    "isDeal": false,
    "unit": "400 ml bottle",
    "category": "Personal Care",
    "brand": "BudgetMart Care",
    "gender": "N/A",
    "size": [
      "400 ml bottle"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 214,
    "images": [
      "https://images.openbeautyfacts.org/images/products/003/377/601/1703/front_en.41.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 120
  },
  {
    "title": "Fresh Mint Cooling Body Wash",
    "description": "Energizing eucalyptus and mint gel ideal after workouts or summer heat.",
    "price": 640,
    "originalPrice": null,
    "discount": null,
    "badge": "Hydrating",
    "isDeal": false,
    "unit": "400 ml bottle",
    "category": "Personal Care",
    "brand": "FreshSmile",
    "gender": "N/A",
    "size": [
      "400 ml bottle"
    ],
    "color": [
      "Clear"
    ],
    "stockLevel": 23,
    "images": [
      "https://images.openbeautyfacts.org/images/products/370/112/980/3400/front_en.24.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 167
  },
  {
    "title": "Antibacterial Liquid Hand Wash",
    "description": "Hygienic foaming hand soap eliminating germs without drying palms.",
    "price": 340,
    "originalPrice": 380,
    "discount": "10% OFF",
    "badge": "Dermatologist Tested",
    "isDeal": true,
    "unit": "250 ml pump",
    "category": "Personal Care",
    "brand": "DermaGlow",
    "gender": "N/A",
    "size": [
      "250 ml pump"
    ],
    "color": [
      "Pink"
    ],
    "stockLevel": 42,
    "images": [
      "https://images.openbeautyfacts.org/images/products/001/785/401/7542/front_en.5.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 214
  },
  {
    "title": "Lavender Liquid Hand Wash Refill",
    "description": "Soothing floral liquid hand soap refill pouch cutting plastic waste.",
    "price": 460,
    "originalPrice": null,
    "discount": null,
    "badge": "Daily Care",
    "isDeal": false,
    "unit": "500 ml pouch",
    "category": "Personal Care",
    "brand": "SilkHair",
    "gender": "N/A",
    "size": [
      "500 ml pouch"
    ],
    "color": [
      "Blue"
    ],
    "stockLevel": 61,
    "images": [
      "https://images.openbeautyfacts.org/images/products/405/648/988/4378/front_en.15.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 261
  },
  {
    "title": "Instant Hand Sanitizer Gel",
    "description": "70% alcohol quick-dry sanitizer enriched with soothing vitamin E.",
    "price": 190,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "100 ml bottle",
    "category": "Personal Care",
    "brand": "PureCare",
    "gender": "N/A",
    "size": [
      "100 ml bottle"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 80,
    "images": [
      "https://images.openbeautyfacts.org/images/products/068/113/117/6293/front_en.6.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 308
  },
  {
    "title": "Anti-Dandruff Zinc Shampoo",
    "description": "Clarifying anti-flake shampoo soothing itchy scalps from first wash.",
    "price": 790,
    "originalPrice": 960,
    "discount": "18% OFF",
    "badge": "Sulfate Free",
    "isDeal": true,
    "unit": "360 ml bottle",
    "category": "Personal Care",
    "brand": "BudgetMart Care",
    "gender": "N/A",
    "size": [
      "360 ml bottle"
    ],
    "color": [
      "Clear"
    ],
    "stockLevel": 99,
    "images": [
      "https://images.openbeautyfacts.org/images/products/622/115/505/8522/front_en.20.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 355
  },
  {
    "title": "Keratin Smooth Repair Shampoo",
    "description": "Frizz-taming keratin formula restoring silky shine to heat-damaged hair.",
    "price": 860,
    "originalPrice": null,
    "discount": null,
    "badge": "Hydrating",
    "isDeal": false,
    "unit": "360 ml bottle",
    "category": "Personal Care",
    "brand": "FreshSmile",
    "gender": "N/A",
    "size": [
      "360 ml bottle"
    ],
    "color": [
      "Pink"
    ],
    "stockLevel": 118,
    "images": [
      "https://images.openbeautyfacts.org/images/products/405/648/925/4744/front_en.4.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 402
  },
  {
    "title": "Onion & Biotin Hairfall Shampoo",
    "description": "Strengthening botanical shampoo helping reduce breakage and thinning.",
    "price": 940,
    "originalPrice": null,
    "discount": null,
    "badge": "Dermatologist Tested",
    "isDeal": false,
    "unit": "350 ml bottle",
    "category": "Personal Care",
    "brand": "DermaGlow",
    "gender": "N/A",
    "size": [
      "350 ml bottle"
    ],
    "color": [
      "Blue"
    ],
    "stockLevel": 137,
    "images": [
      "https://images.openbeautyfacts.org/images/products/800/109/066/2057/front_en.22.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 449
  },
  {
    "title": "Argan Oil Sulfate-Free Shampoo",
    "description": "Gentle color-safe shampoo infused with pure Moroccan argan oil.",
    "price": 1090,
    "originalPrice": 1240,
    "discount": "12% OFF",
    "badge": "Daily Care",
    "isDeal": true,
    "unit": "350 ml bottle",
    "category": "Personal Care",
    "brand": "SilkHair",
    "gender": "N/A",
    "size": [
      "350 ml bottle"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 156,
    "images": [
      "https://images.openbeautyfacts.org/images/products/840/200/100/6029/front_ar.11.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 496
  },
  {
    "title": "Deep Moisture Silk Conditioner",
    "description": "Detangling creamy conditioner smoothing split ends without heaviness.",
    "price": 820,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "340 ml bottle",
    "category": "Personal Care",
    "brand": "PureCare",
    "gender": "N/A",
    "size": [
      "340 ml bottle"
    ],
    "color": [
      "Clear"
    ],
    "stockLevel": 175,
    "images": [
      "https://images.openbeautyfacts.org/images/products/890/103/086/8719/front_en.21.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 543
  },
  {
    "title": "Keratin Deep Repair Hair Mask",
    "description": "Weekly intensive restorative hair mask reviving dull brittle strands.",
    "price": 980,
    "originalPrice": null,
    "discount": null,
    "badge": "Sulfate Free",
    "isDeal": false,
    "unit": "250 g jar",
    "category": "Personal Care",
    "brand": "BudgetMart Care",
    "gender": "N/A",
    "size": [
      "250 g jar"
    ],
    "color": [
      "Pink"
    ],
    "stockLevel": 194,
    "images": [
      "https://images.openbeautyfacts.org/images/products/360/054/257/2545/front_en.9.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 590
  },
  {
    "title": "Pure Sweet Almond Hair Oil",
    "description": "Nourishing cold-pressed almond oil promoting soft glossy healthy hair.",
    "price": 590,
    "originalPrice": 740,
    "discount": "20% OFF",
    "badge": "Hydrating",
    "isDeal": true,
    "unit": "200 ml bottle",
    "category": "Personal Care",
    "brand": "FreshSmile",
    "gender": "N/A",
    "size": [
      "200 ml bottle"
    ],
    "color": [
      "Blue"
    ],
    "stockLevel": 213,
    "images": [
      "https://images.openbeautyfacts.org/images/products/890/108/821/0577/front_en.4.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 637
  },
  {
    "title": "Pure Herbal Coconut Hair Oil",
    "description": "Classic deeply conditioning coconut oil shielding hair from dryness.",
    "price": 480,
    "originalPrice": null,
    "discount": null,
    "badge": "Dermatologist Tested",
    "isDeal": false,
    "unit": "300 ml bottle",
    "category": "Personal Care",
    "brand": "DermaGlow",
    "gender": "N/A",
    "size": [
      "300 ml bottle"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 22,
    "images": [
      "https://images.openbeautyfacts.org/images/products/000/003/564/7898/front_en.4.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 684
  },
  {
    "title": "Strong-Hold Styling Hair Gel",
    "description": "Alcohol-free flake-free styling gel offering all-day neat hold.",
    "price": 380,
    "originalPrice": null,
    "discount": null,
    "badge": "Daily Care",
    "isDeal": false,
    "unit": "200 ml tub",
    "category": "Personal Care",
    "brand": "SilkHair",
    "gender": "N/A",
    "size": [
      "200 ml tub"
    ],
    "color": [
      "Clear"
    ],
    "stockLevel": 41,
    "images": [
      "https://images.openbeautyfacts.org/images/products/087/897/100/0004/front_en.8.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 731
  },
  {
    "title": "Matte Texture Hair Styling Wax",
    "description": "Remoldable clay wax delivering effortless natural matte volume.",
    "price": 640,
    "originalPrice": 750,
    "discount": "15% OFF",
    "badge": "Bestseller",
    "isDeal": true,
    "unit": "100 g jar",
    "category": "Personal Care",
    "brand": "PureCare",
    "gender": "N/A",
    "size": [
      "100 g jar"
    ],
    "color": [
      "Pink"
    ],
    "stockLevel": 60,
    "images": [
      "https://images.openbeautyfacts.org/images/products/890/108/806/9724/front_en.3.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 778
  },
  {
    "title": "Whitening Mint Toothpaste",
    "description": "Enamel-safe fluoride toothpaste lifting surface stains for bright smiles.",
    "price": 290,
    "originalPrice": null,
    "discount": null,
    "badge": "Sulfate Free",
    "isDeal": false,
    "unit": "150 g tube",
    "category": "Personal Care",
    "brand": "BudgetMart Care",
    "gender": "N/A",
    "size": [
      "150 g tube"
    ],
    "color": [
      "Blue"
    ],
    "stockLevel": 79,
    "images": [
      "https://images.openbeautyfacts.org/images/products/840/200/102/1473/front_en.14.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 825
  },
  {
    "title": "Sensitive Teeth Relief Toothpaste",
    "description": "Gentle desensitizing paste shielding nerves from hot and cold sips.",
    "price": 460,
    "originalPrice": null,
    "discount": null,
    "badge": "Hydrating",
    "isDeal": false,
    "unit": "120 g tube",
    "category": "Personal Care",
    "brand": "FreshSmile",
    "gender": "N/A",
    "size": [
      "120 g tube"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 98,
    "images": [
      "https://images.openbeautyfacts.org/images/products/629/106/970/1951/front_en.3.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 872
  },
  {
    "title": "Herbal Neem & Clove Toothpaste",
    "description": "Natural botanical oral paste strengthening gums and freshening breath.",
    "price": 260,
    "originalPrice": 290,
    "discount": "10% OFF",
    "badge": "Dermatologist Tested",
    "isDeal": true,
    "unit": "150 g tube",
    "category": "Personal Care",
    "brand": "DermaGlow",
    "gender": "N/A",
    "size": [
      "150 g tube"
    ],
    "color": [
      "Clear"
    ],
    "stockLevel": 117,
    "images": [
      "https://images.openbeautyfacts.org/images/products/408/860/019/2079/front_en.14.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 69
  },
  {
    "title": "Soft Charcoal Toothbrush Set",
    "description": "Ultra-soft tapered charcoal bristles cleaning gently between teeth.",
    "price": 280,
    "originalPrice": null,
    "discount": null,
    "badge": "Daily Care",
    "isDeal": false,
    "unit": "2 pcs pack",
    "category": "Personal Care",
    "brand": "SilkHair",
    "gender": "N/A",
    "size": [
      "2 pcs pack"
    ],
    "color": [
      "Pink"
    ],
    "stockLevel": 136,
    "images": [
      "https://images.openbeautyfacts.org/images/products/885/193/235/1881/front_en.5.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 116
  },
  {
    "title": "Medium Ergonomic Toothbrush",
    "description": "Comfortable non-slip brush pack designed for daily plaque removal.",
    "price": 320,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "3 pcs family pack",
    "category": "Personal Care",
    "brand": "PureCare",
    "gender": "N/A",
    "size": [
      "3 pcs family pack"
    ],
    "color": [
      "Blue"
    ],
    "stockLevel": 155,
    "images": [
      "https://images.openbeautyfacts.org/images/products/498/717/623/9952/front_en.3.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 163
  },
  {
    "title": "Cool Mint Antiseptic Mouthwash",
    "description": "Alcohol-free refreshing oral rinse delivering 12-hour fresh breath.",
    "price": 590,
    "originalPrice": 720,
    "discount": "18% OFF",
    "badge": "Sulfate Free",
    "isDeal": true,
    "unit": "500 ml bottle",
    "category": "Personal Care",
    "brand": "BudgetMart Care",
    "gender": "N/A",
    "size": [
      "500 ml bottle"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 174,
    "images": [
      "https://images.openbeautyfacts.org/images/products/800/109/072/0399/front_en.3.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 210
  },
  {
    "title": "Waxed Mint Dental Floss Pick",
    "description": "Easy-glide shredded-resistant floss picks simplifying daily interdental care.",
    "price": 240,
    "originalPrice": null,
    "discount": null,
    "badge": "Hydrating",
    "isDeal": false,
    "unit": "50 pcs pack",
    "category": "Personal Care",
    "brand": "FreshSmile",
    "gender": "N/A",
    "size": [
      "50 pcs pack"
    ],
    "color": [
      "Clear"
    ],
    "stockLevel": 193,
    "images": [
      "https://images.openbeautyfacts.org/images/products/000/000/029/3808/front_en.10.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 257
  },
  {
    "title": "Gentle Foaming Daily Face Wash",
    "description": "pH-balanced creamy cleanser washing away oil without stripping skin.",
    "price": 540,
    "originalPrice": null,
    "discount": null,
    "badge": "Dermatologist Tested",
    "isDeal": false,
    "unit": "150 ml tube",
    "category": "Personal Care",
    "brand": "DermaGlow",
    "gender": "N/A",
    "size": [
      "150 ml tube"
    ],
    "color": [
      "Pink"
    ],
    "stockLevel": 212,
    "images": [
      "https://images.openbeautyfacts.org/images/products/506/012/016/3424/front_en.15.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 304
  },
  {
    "title": "Tea Tree Oil Control Face Wash",
    "description": "Clarifying blemish-control gel wash formulated for oily acne-prone skin.",
    "price": 580,
    "originalPrice": 660,
    "discount": "12% OFF",
    "badge": "Daily Care",
    "isDeal": true,
    "unit": "150 ml tube",
    "category": "Personal Care",
    "brand": "SilkHair",
    "gender": "N/A",
    "size": [
      "150 ml tube"
    ],
    "color": [
      "Blue"
    ],
    "stockLevel": 21,
    "images": [
      "https://images.openbeautyfacts.org/images/products/869/013/110/2739/front_ro.4.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 351
  },
  {
    "title": "Vitamin C Brightening Face Wash",
    "description": "Energizing citrus gel wash boosting natural healthy radiant skin glow.",
    "price": 690,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "150 ml tube",
    "category": "Personal Care",
    "brand": "PureCare",
    "gender": "N/A",
    "size": [
      "150 ml tube"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 40,
    "images": [
      "https://images.openbeautyfacts.org/images/products/890/113/800/6143/front_en.11.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 398
  },
  {
    "title": "Micellar Makeup Cleansing Water",
    "description": "Gentle no-rinse micellar water dissolving waterproof makeup effortlessly.",
    "price": 790,
    "originalPrice": null,
    "discount": null,
    "badge": "Sulfate Free",
    "isDeal": false,
    "unit": "250 ml bottle",
    "category": "Personal Care",
    "brand": "BudgetMart Care",
    "gender": "N/A",
    "size": [
      "250 ml bottle"
    ],
    "color": [
      "Clear"
    ],
    "stockLevel": 59,
    "images": [
      "https://images.openbeautyfacts.org/images/products/340/157/539/0447/front_en.8.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 445
  },
  {
    "title": "Hydrating Hyaluronic Face Serum",
    "description": "Plumping lightweight hydration serum locking moisture across all skin types.",
    "price": 1290,
    "originalPrice": 1610,
    "discount": "20% OFF",
    "badge": "Hydrating",
    "isDeal": true,
    "unit": "30 ml dropper",
    "category": "Personal Care",
    "brand": "FreshSmile",
    "gender": "N/A",
    "size": [
      "30 ml dropper"
    ],
    "color": [
      "Pink"
    ],
    "stockLevel": 78,
    "images": [
      "https://images.openbeautyfacts.org/images/products/841/041/210/0069/front_es.6.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 492
  },
  {
    "title": "SPF 50+ Invisible Matte Sunscreen",
    "description": "Broad-spectrum PA++++ UV gel protecting skin with zero white cast.",
    "price": 1150,
    "originalPrice": null,
    "discount": null,
    "badge": "Dermatologist Tested",
    "isDeal": false,
    "unit": "50 ml tube",
    "category": "Personal Care",
    "brand": "DermaGlow",
    "gender": "N/A",
    "size": [
      "50 ml tube"
    ],
    "color": [
      "Blue"
    ],
    "stockLevel": 97,
    "images": [
      "https://images.openbeautyfacts.org/images/products/008/680/068/7900/front_en.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 539
  },
  {
    "title": "Nourishing Cocoa Body Lotion",
    "description": "Fast-absorbing rich cocoa butter lotion providing 48-hour softness.",
    "price": 790,
    "originalPrice": null,
    "discount": null,
    "badge": "Daily Care",
    "isDeal": false,
    "unit": "400 ml pump",
    "category": "Personal Care",
    "brand": "SilkHair",
    "gender": "N/A",
    "size": [
      "400 ml pump"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 116,
    "images": [
      "https://images.openbeautyfacts.org/images/products/400/590/036/9581/front_ar.21.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 586
  },
  {
    "title": "Lightweight Aloe Body Lotion",
    "description": "Cooling non-greasy daily moisturizer soothing sun-exposed summer skin.",
    "price": 680,
    "originalPrice": 800,
    "discount": "15% OFF",
    "badge": "Bestseller",
    "isDeal": true,
    "unit": "400 ml bottle",
    "category": "Personal Care",
    "brand": "PureCare",
    "gender": "N/A",
    "size": [
      "400 ml bottle"
    ],
    "color": [
      "Clear"
    ],
    "stockLevel": 135,
    "images": [
      "https://images.openbeautyfacts.org/images/products/841/075/103/6074/front_ar.9.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 633
  },
  {
    "title": "Nourishing Shea Lip Balm Stick",
    "description": "Pocket-friendly soothing lip balm locking in moisture all winter.",
    "price": 220,
    "originalPrice": null,
    "discount": null,
    "badge": "Hydrating",
    "isDeal": false,
    "unit": "4.5 g stick",
    "category": "Personal Care",
    "brand": "FreshSmile",
    "gender": "N/A",
    "size": [
      "4.5 g stick"
    ],
    "color": [
      "Blue"
    ],
    "stockLevel": 173,
    "images": [
      "https://images.openbeautyfacts.org/images/products/890/113/850/9231/front_en.34.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 727
  },
  {
    "title": "Refreshing Antiperspirant Roll-On",
    "description": "Gentle 48-hour sweat and odor defense leaving dry silky underarms.",
    "price": 480,
    "originalPrice": 530,
    "discount": "10% OFF",
    "badge": "Dermatologist Tested",
    "isDeal": true,
    "unit": "50 ml bottle",
    "category": "Personal Care",
    "brand": "DermaGlow",
    "gender": "N/A",
    "size": [
      "50 ml bottle"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 192,
    "images": [
      "https://images.openbeautyfacts.org/images/products/360/055/114/6263/front_fr.4.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 774
  },
  {
    "title": "Ocean Fresh Men Body Spray",
    "description": "Crisp woody-aquatic deodorant spray built for active confident days.",
    "price": 540,
    "originalPrice": null,
    "discount": null,
    "badge": "Daily Care",
    "isDeal": false,
    "unit": "150 ml can",
    "category": "Personal Care",
    "brand": "SilkHair",
    "gender": "N/A",
    "size": [
      "150 ml can"
    ],
    "color": [
      "Clear"
    ],
    "stockLevel": 211,
    "images": [
      "https://images.openbeautyfacts.org/images/products/848/000/046/7942/front_es.15.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 821
  },
  {
    "title": "Floral Mist Women Body Spray",
    "description": "Delicate long-lasting jasmine and vanilla mist for fresh daily wear.",
    "price": 560,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "150 ml can",
    "category": "Personal Care",
    "brand": "PureCare",
    "gender": "N/A",
    "size": [
      "150 ml can"
    ],
    "color": [
      "Pink"
    ],
    "stockLevel": 20,
    "images": [
      "https://images.openbeautyfacts.org/images/products/360/055/115/4985/front_en.8.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 868
  },
  {
    "title": "Cooling Prickly Heat Talc",
    "description": "Soothing mentholated dusting powder calming hot-weather skin irritation.",
    "price": 290,
    "originalPrice": 350,
    "discount": "18% OFF",
    "badge": "Sulfate Free",
    "isDeal": true,
    "unit": "200 g bottle",
    "category": "Personal Care",
    "brand": "BudgetMart Care",
    "gender": "N/A",
    "size": [
      "200 g bottle"
    ],
    "color": [
      "Blue"
    ],
    "stockLevel": 39,
    "images": [
      "https://images.openbeautyfacts.org/images/products/890/103/086/9020/front_en.21.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 65
  },
  {
    "title": "Twin-Blade Disposable Razors",
    "description": "Comfort-strip lubricating razors crafted for smooth nick-free shaves.",
    "price": 320,
    "originalPrice": null,
    "discount": null,
    "badge": "Hydrating",
    "isDeal": false,
    "unit": "5 pcs pack",
    "category": "Personal Care",
    "brand": "FreshSmile",
    "gender": "N/A",
    "size": [
      "5 pcs pack"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 58,
    "images": [
      "https://images.openbeautyfacts.org/images/products/770/201/840/1055/front_en.8.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 112
  },
  {
    "title": "Rich Menthol Shaving Foam",
    "description": "Thick cushioning lather softening coarse bristles for effortless gliding.",
    "price": 480,
    "originalPrice": null,
    "discount": null,
    "badge": "Dermatologist Tested",
    "isDeal": false,
    "unit": "200 ml can",
    "category": "Personal Care",
    "brand": "DermaGlow",
    "gender": "N/A",
    "size": [
      "200 ml can"
    ],
    "color": [
      "Clear"
    ],
    "stockLevel": 77,
    "images": [
      "https://images.openbeautyfacts.org/images/products/540/060/100/6626/front_fr.7.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 159
  },
  {
    "title": "Soothing Alcohol-Free Aftershave",
    "description": "Cooling calming lotion relieving razor burn and hydrating skin.",
    "price": 590,
    "originalPrice": 670,
    "discount": "12% OFF",
    "badge": "Daily Care",
    "isDeal": true,
    "unit": "100 ml bottle",
    "category": "Personal Care",
    "brand": "SilkHair",
    "gender": "N/A",
    "size": [
      "100 ml bottle"
    ],
    "color": [
      "Pink"
    ],
    "stockLevel": 96,
    "images": [
      "https://images.openbeautyfacts.org/images/products/400/163/809/5747/front_en.8.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 206
  },
  {
    "title": "Soft Pure Cotton Rounds Pack",
    "description": "Lint-free dual-textured organic cotton pads for toner and makeup removal.",
    "price": 260,
    "originalPrice": null,
    "discount": null,
    "badge": "Bestseller",
    "isDeal": false,
    "unit": "80 pads pack",
    "category": "Personal Care",
    "brand": "PureCare",
    "gender": "N/A",
    "size": [
      "80 pads pack"
    ],
    "color": [
      "Blue"
    ],
    "stockLevel": 115,
    "images": [
      "https://images.openbeautyfacts.org/images/products/405/979/300/1882/front_en.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 253
  },
  {
    "title": "Cotton Swab Ear Buds Box",
    "description": "Hygienic tightly spun pure cotton buds in sturdy snap-lid box.",
    "price": 160,
    "originalPrice": null,
    "discount": null,
    "badge": "Sulfate Free",
    "isDeal": false,
    "unit": "200 pcs box",
    "category": "Personal Care",
    "brand": "BudgetMart Care",
    "gender": "N/A",
    "size": [
      "200 pcs box"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 134,
    "images": [
      "https://images.openbeautyfacts.org/images/products/504/509/842/7808/front_en.3.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 300
  },
  {
    "title": "Refreshing Wet Facial Wipes",
    "description": "Soft gentle cleansing wipes enriched with aloe for travel freshness.",
    "price": 240,
    "originalPrice": 300,
    "discount": "20% OFF",
    "badge": "Hydrating",
    "isDeal": true,
    "unit": "25 wipes pack",
    "category": "Personal Care",
    "brand": "FreshSmile",
    "gender": "N/A",
    "size": [
      "25 wipes pack"
    ],
    "color": [
      "Clear"
    ],
    "stockLevel": 153,
    "images": [
      "https://images.openbeautyfacts.org/images/products/500/046/253/8931/front_en.12.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 347
  },
  {
    "title": "Stainless Steel Nail Clipper Set",
    "description": "Sharp precision curved nail clippers for neat home grooming.",
    "price": 290,
    "originalPrice": null,
    "discount": null,
    "badge": "Dermatologist Tested",
    "isDeal": false,
    "unit": "2 pcs set",
    "category": "Personal Care",
    "brand": "DermaGlow",
    "gender": "N/A",
    "size": [
      "2 pcs set"
    ],
    "color": [
      "Pink"
    ],
    "stockLevel": 172,
    "images": [
      "https://images.openbeautyfacts.org/images/products/316/678/004/6311/front_fr.3.400.jpg"
    ],
    "rating": 4.5,
    "soldQuantity": 394
  },
  {
    "title": "Regular Ultra-Thin Sanitary Pads",
    "description": "Soft breathable leak-lock protection pads offering comfortable daily confidence.",
    "price": 390,
    "originalPrice": null,
    "discount": null,
    "badge": "Daily Care",
    "isDeal": false,
    "unit": "16 pads pack",
    "category": "Personal Care",
    "brand": "SilkHair",
    "gender": "N/A",
    "size": [
      "16 pads pack"
    ],
    "color": [
      "Blue"
    ],
    "stockLevel": 191,
    "images": [
      "https://images.openbeautyfacts.org/images/products/600/122/475/1383/front_en.3.400.jpg"
    ],
    "rating": 4.8,
    "soldQuantity": 441
  },
  {
    "title": "Antibacterial Foot Care Cream",
    "description": "Intensive urea and mint repairing balm healing rough cracked heels.",
    "price": 440,
    "originalPrice": 520,
    "discount": "15% OFF",
    "badge": "Bestseller",
    "isDeal": true,
    "unit": "75 g tube",
    "category": "Personal Care",
    "brand": "PureCare",
    "gender": "N/A",
    "size": [
      "75 g tube"
    ],
    "color": [
      "White"
    ],
    "stockLevel": 210,
    "images": [
      "https://images.openbeautyfacts.org/images/products/402/145/761/4516/front_fr.3.400.jpg"
    ],
    "rating": 4.2,
    "soldQuantity": 488
  }
];

module.exports = sampleProducts;
