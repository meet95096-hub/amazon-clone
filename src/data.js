export const CATEGORIES = [
  { id: 'all', name: 'All Departments' },
  { id: 'electronics', name: 'Electronics' },
  { id: 'fashion', name: 'Fashion' },
  { id: 'home', name: 'Home & Kitchen' },
  { id: 'beauty', name: 'Beauty & Personal Care' },
  { id: 'books', name: 'Books' }
];

export const PRODUCTS = [
  // Electronics
  {
    id: 'el-1',
    title: 'AuraSound Elite Wireless Over-Ear Headphones - Active Noise Cancelling',
    description: 'Immersive sound experience with industry-leading Active Noise Cancelling technology. Features 40-hour battery life, high-res audio drivers, and premium plush memory foam earcups for all-day comfort.',
    price: 189.99,
    rating: 4.8,
    ratingsCount: 3420,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80',
    inStock: true,
    badge: 'Best Seller',
    specs: {
      'Brand': 'AuraSound',
      'Color': 'Matte Black',
      'Connectivity': 'Bluetooth 5.2, Wired',
      'Battery Life': 'Up to 40 Hours',
      'Noise Control': 'Active Noise Cancellation'
    },
    reviews: [
      { user: 'Sarah M.', rating: 5, date: 'May 12, 2026', comment: 'Absolutely incredible sound quality. The ANC blocks out my noisy office completely!' },
      { user: 'David K.', rating: 4, date: 'April 28, 2026', comment: 'Very comfortable, though the app configuration is a bit tricky. Highly recommend.' }
    ]
  },
  {
    id: 'el-2',
    title: 'Veloce Smartwatch Series X - AMOLED Display & Fitness Tracker',
    description: 'Track your health and stay connected with the Veloce Series X. Features heart rate monitor, sleep tracking, built-in GPS, blood oxygen level measurement, and water resistance up to 50m.',
    price: 129.50,
    rating: 4.5,
    ratingsCount: 1890,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=80',
    inStock: true,
    badge: 'Limited Time Deal',
    specs: {
      'Brand': 'Veloce',
      'Screen Size': '1.43 inches AMOLED',
      'Battery Life': 'Up to 7 Days',
      'Water Resistance': '50 meters (5 ATM)',
      'GPS': 'Built-in Multi-System'
    },
    reviews: [
      { user: 'Michael P.', rating: 5, date: 'May 18, 2026', comment: 'Battery life easily lasts a week. The heart rate monitor is extremely accurate during my runs.' },
      { user: 'Jessica L.', rating: 4, date: 'May 05, 2026', comment: 'Nice display and design. Wish there were more watch face options out of the box.' }
    ]
  },
  {
    id: 'el-3',
    title: 'AetherTab 11 Pro - Octa-Core High Performance Tablet',
    description: 'Designed for work and play. The AetherTab 11 Pro offers a stunning 2K resolution display, fast Octa-core processor, 8GB RAM, and 128GB expandable storage. Includes stylus pen.',
    price: 299.99,
    rating: 4.6,
    ratingsCount: 840,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&auto=format&fit=crop&q=80',
    inStock: true,
    specs: {
      'Brand': 'Aether',
      'Display': '11-inch 2K IPS',
      'Storage': '128GB (Expandable up to 1TB)',
      'RAM': '8GB',
      'OS': 'Android 13'
    },
    reviews: [
      { user: 'Robert G.', rating: 5, date: 'May 10, 2026', comment: 'Super fast tablet, stylus works great for sketching. Excellent value compared to the competitors.' }
    ]
  },
  {
    id: 'el-4',
    title: 'ApexType mechanical Backlit Gaming Keyboard',
    description: 'Ultra-responsive clicky blue switches, vibrant customizable RGB backlighting, and a heavy-duty aluminum chassis. Features full N-key rollover and media hotkeys.',
    price: 79.99,
    rating: 4.7,
    ratingsCount: 2150,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&auto=format&fit=crop&q=80',
    inStock: true,
    badge: 'Popular',
    specs: {
      'Brand': 'ApexType',
      'Key Switches': 'Blue Mechanical clicky',
      'Backlight': 'RGB Customizable',
      'Interface': 'Wired USB-C',
      'Layout': 'Full 104-key standard'
    },
    reviews: [
      { user: 'Alex H.', rating: 5, date: 'May 15, 2026', comment: 'The typing feel is unmatched. Clicky sound is perfect!' }
    ]
  },

  // Fashion
  {
    id: 'fa-1',
    title: 'UrbanShield Classic Polarized Aviator Sunglasses',
    description: 'Protect your eyes in style. Features high-grade polarized lenses with UV400 protection, lightweight but durable metal alloy frames, and comfortable nose pads.',
    price: 24.99,
    rating: 4.4,
    ratingsCount: 5200,
    category: 'fashion',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&auto=format&fit=crop&q=80',
    inStock: true,
    specs: {
      'Brand': 'UrbanShield',
      'Lens Technology': 'Polarized, UV400',
      'Frame Material': 'Stainless Steel Alloy',
      'Gender': 'Unisex'
    },
    reviews: [
      { user: 'Emma B.', rating: 5, date: 'May 20, 2026', comment: 'Great fit and very protective. They look much more expensive than they are.' }
    ]
  },
  {
    id: 'fa-2',
    title: 'RuggedRoad Men’s Distressed Genuine Leather Jacket',
    description: 'A timeless classic. Handcrafted from 100% top-grain sheepskin leather with a soft inner lining. Features multiple utility zippered pockets, snap collar, and a modern slim-fit design.',
    price: 149.00,
    rating: 4.6,
    ratingsCount: 935,
    category: 'fashion',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&auto=format&fit=crop&q=80',
    inStock: true,
    badge: 'Premium Pick',
    specs: {
      'Brand': 'RuggedRoad',
      'Material': '100% Genuine Leather',
      'Inner Lining': 'Polyester Quilted Satin',
      'Fit': 'Regular Fit',
      'Closure': 'Heavy-Duty Zipper'
    },
    reviews: [
      { user: 'Thomas V.', rating: 5, date: 'April 14, 2026', comment: 'The leather smells amazing and fits like a glove. Warm and stylish.' }
    ]
  },
  {
    id: 'fa-3',
    title: 'AeroStride Men’s Lightweight Running Shoes',
    description: 'Engineered for high-intensity training and daily runs. Breathable mesh upper allows for maximum ventilation, while the responsive foam midsole cushions every stride.',
    price: 64.99,
    rating: 4.5,
    ratingsCount: 1420,
    category: 'fashion',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=80',
    inStock: true,
    specs: {
      'Brand': 'AeroStride',
      'Color': 'Crimson Red / Active Black',
      'Material': 'Knit Mesh Upper, Rubber Sole',
      'Cushioning': 'Responsive EVA Foam'
    },
    reviews: [
      { user: 'Ryan F.', rating: 4, date: 'May 02, 2026', comment: 'Extremely lightweight. Good support for flat feet. Will buy again.' }
    ]
  },
  {
    id: 'fa-4',
    title: 'CanvasCraft Heritage Minimalist Backpack - Water Resistant',
    description: 'Designed for commuters and travelers. Heavy-duty canvas construction with water-resistant coating. Features a padded 15.6-inch laptop compartment, leather accents, and ergonomic shoulder straps.',
    price: 45.00,
    rating: 4.7,
    ratingsCount: 1670,
    category: 'fashion',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop&q=80',
    inStock: true,
    badge: 'Gift Idea',
    specs: {
      'Brand': 'CanvasCraft',
      'Capacity': '22 Liters',
      'Laptop Compartment': 'Fits up to 15.6-inch laptop',
      'Waterproof': 'Water-resistant coating'
    },
    reviews: [
      { user: 'Megan S.', rating: 5, date: 'May 09, 2026', comment: 'Spacious and looks super classy. The magnetic straps are very secure.' }
    ]
  },

  // Home & Kitchen
  {
    id: 'ho-1',
    title: 'BaristaPro 15-Bar Espresso Machine & Milk Frother',
    description: 'Bring the cafe home. Easy-to-use espresso maker brews rich, professional-quality single or double shots. Features a built-in steam wand for velvety cappuccinos and lattes.',
    price: 159.99,
    rating: 4.7,
    ratingsCount: 1120,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?w=500&auto=format&fit=crop&q=80',
    inStock: true,
    badge: 'Amazon Choice',
    specs: {
      'Brand': 'BaristaPro',
      'Pressure': '15 Bar Pump System',
      'Water Tank': '1.2 Liters (Removable)',
      'Power': '1100 Watts',
      'Material': 'Stainless Steel Accent'
    },
    reviews: [
      { user: 'Caleb R.', rating: 5, date: 'April 30, 2026', comment: 'Unbelievable value. Pulls a thick crema and froths milk beautifully. My morning routine is complete!' }
    ]
  },
  {
    id: 'ho-2',
    title: 'EchoPod 3rd Gen Smart Speaker with Voice Assistant',
    description: 'Our most popular smart speaker with rich, deep sound. Connects with Alexa to play music, set timers, control smart home devices, and give updates on the weather/news.',
    price: 49.99,
    rating: 4.6,
    ratingsCount: 8900,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1543512214-318c7553f230?w=500&auto=format&fit=crop&q=80',
    inStock: true,
    specs: {
      'Brand': 'Amazon EchoPod',
      'Smart Assistant': 'Built-in Voice Assistant',
      'Connectivity': 'Dual-band Wi-Fi, Bluetooth',
      'Audio': '1.6-inch speaker, Rich Bass'
    },
    reviews: [
      { user: 'Danielle J.', rating: 5, date: 'May 16, 2026', comment: 'Controls all my living room smart bulbs flawlessly. Audio is clean and powerful for its size.' }
    ]
  },
  {
    id: 'ho-3',
    title: 'LuminaTech Minimalist LED Desk Lamp with Wireless Charger',
    description: 'Perfect for your study or bedside table. Brightness is fully adjustable with 5 color temperatures and 7 brightness levels. Base features a 10W fast wireless charging pad.',
    price: 34.99,
    rating: 4.5,
    ratingsCount: 2200,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&auto=format&fit=crop&q=80',
    inStock: true,
    specs: {
      'Brand': 'LuminaTech',
      'Power Source': 'Plug-in Cord',
      'LED Lifespan': '50,000 Hours',
      'Wireless Charger': 'Qi-enabled 10W base'
    },
    reviews: [
      { user: 'Kelly A.', rating: 4, date: 'May 04, 2026', comment: 'Love the touch controls and wireless charging. The light is soft and doesnt strain the eyes.' }
    ]
  },
  {
    id: 'ho-4',
    title: 'CrispAir Digital 6-Quart Air Fryer - 8 Cooking Presets',
    description: 'Cook your favorite meals with up to 85% less oil than traditional frying. High-speed convection circulation cooks food evenly and fast. Includes nonstick dishwasher-safe basket.',
    price: 89.99,
    rating: 4.8,
    ratingsCount: 3950,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1621972750749-0fbb1abb7736?w=500&auto=format&fit=crop&q=80',
    inStock: false, // Out of Stock demonstration
    badge: 'Top Rated',
    specs: {
      'Brand': 'CrispAir',
      'Capacity': '6 Quarts',
      'Presets': '8 Preset Cooking Programs',
      'Temperature Range': '100°F to 400°F',
      'Power': '1700 Watts'
    },
    reviews: [
      { user: 'Brian D.', rating: 5, date: 'May 11, 2026', comment: 'Best appliance in my kitchen! Wings come out crispy in 20 minutes flat. Cleaning is a breeze.' }
    ]
  },

  // Beauty & Personal Care
  {
    id: 'be-1',
    title: 'HydraGlow Advanced Hyaluronic Acid Serum',
    description: 'Revitalize dry skin. Lightweight, fast-absorbing hydrating serum enriched with pure Hyaluronic Acid and Vitamin B5. Locks in moisture for a plump, radiant, youthful skin appearance.',
    price: 19.99,
    rating: 4.3,
    ratingsCount: 4600,
    category: 'beauty',
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=500&auto=format&fit=crop&q=80',
    inStock: true,
    specs: {
      'Brand': 'HydraGlow',
      'Volume': '1 fl oz / 30ml',
      'Key Ingredients': 'Hyaluronic Acid, Vitamin B5, Green Tea Extract',
      'Skin Type': 'All Skin Types'
    },
    reviews: [
      { user: 'Clara W.', rating: 5, date: 'May 07, 2026', comment: 'My skin feels so soft and glowing. I use it twice a day, and it absorbs immediately.' }
    ]
  },
  {
    id: 'be-2',
    title: 'Santal Mystique Eau De Parfum Spray - 100ml',
    description: 'An alluring blend of premium sandalwood, cardamom, violet, and amberwood notes. Long-lasting scent designed for those who appreciate sophisticated woody fragrances.',
    price: 58.00,
    rating: 4.6,
    ratingsCount: 520,
    category: 'beauty',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&auto=format&fit=crop&q=80',
    inStock: true,
    badge: 'Premium Pick',
    specs: {
      'Brand': 'Santal Mystique',
      'Volume': '3.4 fl oz / 100ml',
      'Fragrance Type': 'Eau De Parfum',
      'Scent Profile': 'Woody, Spicy'
    },
    reviews: [
      { user: 'Marcus T.', rating: 5, date: 'April 20, 2026', comment: 'Smells phenomenal and lasts all day. I get compliments whenever I wear it.' }
    ]
  },
  {
    id: 'be-3',
    title: 'StudioPro 12-Piece Professional Makeup Brush Set',
    description: 'Get flawless makeup application. Cruelty-free ultra-soft synthetic bristles that do not shed. Includes brushes for foundation, powder, blending, eyeliner, and brow with travel pouch.',
    price: 15.99,
    rating: 4.5,
    ratingsCount: 1780,
    category: 'beauty',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&auto=format&fit=crop&q=80',
    inStock: true,
    specs: {
      'Brand': 'StudioPro',
      'Bristle Material': 'Premium Synthetic Fibers',
      'Handle': 'FSC Wooden Handles',
      'Package Includes': '12 Brushes, PU Leather Roll Pouch'
    },
    reviews: [
      { user: 'Aria N.', rating: 4, date: 'May 14, 2026', comment: 'Brushes are super soft and blend shadows perfectly. Clean up easily with baby shampoo.' }
    ]
  },

  // Books
  {
    id: 'bo-1',
    title: 'The Silent Stars: A Sci-Fi Space Opera (Paperback)',
    description: 'From Hugo Award-nominated author Elena Vance. In the depths of the Orion arm, a crew discovers a dormant interstellar gateway. What lies on the other side could unite the galaxy—or plunge it into eternal darkness.',
    price: 14.99,
    rating: 4.7,
    ratingsCount: 710,
    category: 'books',
    image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=500&auto=format&fit=crop&q=80',
    inStock: true,
    badge: 'New Release',
    specs: {
      'Author': 'Elena Vance',
      'Publisher': 'Orion Press',
      'Pages': '432 pages',
      'Language': 'English',
      'Publication Date': 'January 15, 2026'
    },
    reviews: [
      { user: 'Jonathan R.', rating: 5, date: 'April 10, 2026', comment: 'A phenomenal read. Couldn’t put it down. The world-building is top-tier!' }
    ]
  },
  {
    id: 'bo-2',
    title: 'Feast & Flourish: Modern Culinary Masterclass',
    description: 'Over 150 mouthwatering recipes ranging from quick 20-minute weeknight dinners to gourmet centerpieces. Features full-page glossy photography, technique guides, and ingredient pairing tables.',
    price: 29.99,
    rating: 4.8,
    ratingsCount: 1480,
    category: 'books',
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=500&auto=format&fit=crop&q=80',
    inStock: true,
    badge: 'Best Seller',
    specs: {
      'Author': 'Chef Michael Vance',
      'Publisher': 'Gourmet Press',
      'Pages': '320 pages',
      'Format': 'Hardcover',
      'Language': 'English'
    },
    reviews: [
      { user: 'Linda P.', rating: 5, date: 'May 01, 2026', comment: 'The recipes are very easy to follow and taste delicious. Beautiful photos.' }
    ]
  },
  {
    id: 'bo-3',
    title: 'Focus Flow: The Science of High Productivity',
    description: 'Unlock your brain’s full potential. Cognitive scientist Dr. David Chen outlines actionable habits and productivity systems to eliminate distraction, conquer procrastination, and enter deep focus easily.',
    price: 16.50,
    rating: 4.5,
    ratingsCount: 2310,
    category: 'books',
    image: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=500&auto=format&fit=crop&q=80',
    inStock: true,
    specs: {
      'Author': 'Dr. David Chen',
      'Publisher': 'Mind & Action Publishing',
      'Pages': '256 pages',
      'Format': 'Paperback',
      'Language': 'English'
    },
    reviews: [
      { user: 'Alan Y.', rating: 4, date: 'May 06, 2026', comment: 'Very practical advice backed by scientific research. Extremely helpful.' }
    ]
  }
];
