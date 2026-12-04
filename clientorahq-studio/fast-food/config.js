// Every business detail lives here. Change this file and the whole site changes.
// The link can replace name, city and phone: ?name=Al+Noor+Fast+Food&city=Lahore&phone=03001234567
window.SITE = {
  name: 'Smash & Crunch',
  // What the shop sells, in a few words. Shown in the hero and the page title. Examples:
  // 'Burgers and fries', 'Pizza and wings', 'Broast and fried chicken', 'Shawarma and rolls'.
  kind: 'Burgers, pizza, broast and rolls',
  tagline: 'Fast food made when you order it',
  promise: 'Smashed burgers, stone-baked pizza, crispy broast and hot rolls. Order on WhatsApp in a minute, we bring it to your door.',
  city: 'Karachi',
  // Leave the city out of the address: the page adds the city (it follows the link).
  address: 'Shop 12, Food Street, Block 6',
  phone: '03001234567',
  whatsapp: '923001234567',
  email: 'orders@smashcrunch.example',
  hours: [
    ['Monday to Thursday', '12:00 noon to 2:00 am'],
    ['Friday', '2:00 pm to 3:00 am'],
    ['Saturday and Sunday', '12:00 noon to 3:00 am'],
  ],
  // Short facts shown under the hero buttons. Keep them true for the shop.
  trust: ['Open daily till late', 'Home delivery and pickup', 'Made fresh when you order', 'Cash or bank transfer'],
  // primary: mustard (buttons, prices); red: the deep red; dark: char black; light: paper.
  colors: { primary: '#F5B312', red: '#A3121C', dark: '#1E0F0B', light: '#FFF5DC' },
  social: { facebook: '#', instagram: '#' },

  // Delivery: fee in PKR, free when the food total reaches freeOver. Set fee to 0 for free delivery always.
  delivery: { fee: 150, freeOver: 2000, time: '35 to 50 minutes' },

  // Photos. Swap any URL for the shop's own photo. Unsplash links get size settings added by script.js.
  images: {
    hero: { src: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd', alt: 'Cheese burger with lettuce, tomato and onion' },
    kitchen: { src: 'https://images.unsplash.com/photo-1530469912745-a215c6b256ea', alt: 'Chicken shawarma roasting on the spit' },
    plate: { src: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783', alt: 'Shawarma with garlic sauce and pickles' },
    menuBand: { src: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add', alt: 'Beef burger with cheese on a dark board' },
    fries2: { src: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d', alt: 'Basket of golden fries' },
  },

  // Background videos from Pexels (free licence), credited in CREDITS.md. sd plays on phones, hd on bigger
  // screens; the photo above shows first and stays when a video cannot play. Delete a line to use the photo only.
  videos: {
    // Hero playlist (video-kit.js): these clips take turns in the hero, cross-fading every few seconds.
    // Clip 1 is the same as hero below. Delete lines to show fewer; one line or none = the hero clip only.
    heroPlaylist: [
      { sd: 'https://videos.pexels.com/video-files/5081458/5081458-sd_960_540_24fps.mp4', hd: 'https://videos.pexels.com/video-files/5081458/5081458-hd_1920_1080_24fps.mp4' }, // patty on the grill
      { sd: 'https://videos.pexels.com/video-files/8477404/8477404-sd_960_540_24fps.mp4', hd: 'https://videos.pexels.com/video-files/8477404/8477404-hd_1280_720_24fps.mp4' }, // burgers assembled
      { sd: 'https://videos.pexels.com/video-files/10802656/10802656-sd_960_540_24fps.mp4', hd: 'https://videos.pexels.com/video-files/10802656/10802656-hd_1280_720_24fps.mp4' }, // pizza out of the oven
    ],
    // Section videos: menu = band behind the menu title, kitchen2 = small tile in the kitchen section.
    // The fryer clip stays under kitchen below. Delete a line to show the photo only.
    sections: {
      menu: { sd: 'https://videos.pexels.com/video-files/8879537/8879537-sd_960_506_25fps.mp4', hd: 'https://videos.pexels.com/video-files/8879537/8879537-hd_1366_720_25fps.mp4' }, // cheeseburger close-up
      kitchen2: { sd: 'https://videos.pexels.com/video-files/5528182/5528182-sd_640_360_25fps.mp4', hd: 'https://videos.pexels.com/video-files/5528182/5528182-hd_1280_720_50fps.mp4' }, // shawarma sliced off the spit
    },
    hero: { sd: 'https://videos.pexels.com/video-files/5081458/5081458-sd_960_540_24fps.mp4', hd: 'https://videos.pexels.com/video-files/5081458/5081458-hd_1920_1080_24fps.mp4' },
    kitchen: { sd: 'https://videos.pexels.com/video-files/2922562/2922562-sd_960_540_25fps.mp4', hd: 'https://videos.pexels.com/video-files/2922562/2922562-hd_1280_720_25fps.mp4' },
  },

  // Deal of the day: the big card in the hero. Edit it every day. was = normal price, price = today's price.
  dealOfDay: {
    id: 'dod', name: 'Zinger meal', desc: 'Crispy zinger burger, regular fries and a mint margarita',
    was: 1200, price: 899, endsAt: '23:59',
    img: { src: 'https://images.unsplash.com/photo-1551782450-17144efb9c50', alt: 'Burger with fries and ketchup' },
  },

  categories: ['Deals', 'Burgers', 'Pizza', 'Broast', 'Shawarma & rolls', 'Fries & sides', 'Drinks'],
  // One photo per menu category (shown at the top of the list).
  categoryImages: {
    'Deals': { src: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5', alt: 'Burger with lettuce and fries' },
    'Burgers': { src: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add', alt: 'Beef burger with cheese on a dark board' },
    'Pizza': { src: 'https://images.unsplash.com/photo-1513104890138-7c749659a591', alt: 'Cheese pizza with tomatoes' },
    'Broast': { src: 'https://images.unsplash.com/photo-1426869981800-95ebf51ce900', alt: 'Crispy fried chicken on brown paper' },
    'Shawarma & rolls': { src: 'https://images.unsplash.com/photo-1778168199427-4e839943d20f', alt: 'Three chicken wraps stacked' },
    'Fries & sides': { src: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877', alt: 'Fries with seasoning in a paper-lined basket' },
    'Drinks': { src: 'https://images.unsplash.com/photo-1555949366-819808d99159', alt: 'Lemon and mint drink in a tall glass' },
  },

  // cat must match one of the categories above. price is in PKR.
  // Items with sizes (pizza) use sizes: [[label, price], ...] instead of price.
  menu: [
    { id: 'dl1', cat: 'Deals', name: 'Family deal', desc: '1 large pizza, 4 zinger burgers, 2 regular fries, 1.5 litre drink', price: 4999 },
    { id: 'dl2', cat: 'Deals', name: 'Broast bucket', desc: '8 pieces broast, 2 regular fries, 4 buns, coleslaw, garlic sauce', price: 3299 },
    { id: 'dl3', cat: 'Deals', name: 'Midnight deal', desc: '2 chicken shawarma, 1 regular fries, 2 soft drinks. After 11 pm', price: 999 },
    { id: 'dl4', cat: 'Deals', name: 'Pizza party', desc: '2 medium pizzas of your choice and 1.5 litre drink', price: 2899 },

    { id: 'b1', cat: 'Burgers', name: 'Zinger burger', desc: 'Crispy fried chicken fillet, lettuce, house mayo', price: 650 },
    { id: 'b2', cat: 'Burgers', name: 'Classic beef smash', desc: 'Two thin smashed patties, cheese, pickles, burger sauce', price: 850 },
    { id: 'b3', cat: 'Burgers', name: 'Double trouble', desc: 'Four smashed patties, double cheese, caramelised onion', price: 1250 },
    { id: 'b4', cat: 'Burgers', name: 'Chicken cheese grill', desc: 'Grilled chicken, cheese slice, jalapeño, garlic sauce', price: 750 },
    { id: 'b5', cat: 'Burgers', name: 'Mighty zinger', desc: 'Two zinger fillets, hash brown, cheese, spicy sauce', price: 1100 },

    { id: 'p1', cat: 'Pizza', name: 'Chicken tikka', desc: 'Tikka chunks, onion, green chilli, mozzarella', sizes: [['Small 7"', 750], ['Medium 10"', 1350], ['Large 13"', 1950]] },
    { id: 'p2', cat: 'Pizza', name: 'Chicken fajita', desc: 'Fajita chicken, capsicum, onion, olives', sizes: [['Small 7"', 750], ['Medium 10"', 1350], ['Large 13"', 1950]] },
    { id: 'p3', cat: 'Pizza', name: 'Cheese lover', desc: 'Mozzarella, cheddar and our tomato sauce', sizes: [['Small 7"', 650], ['Medium 10"', 1250], ['Large 13"', 1800]] },
    { id: 'p4', cat: 'Pizza', name: 'Crown crust', desc: 'Crust filled with cheese and kebab bites, loaded topping', sizes: [['Medium 10"', 1650], ['Large 13"', 2350]] },

    { id: 'r1', cat: 'Broast', name: 'Quarter broast', desc: '2 pieces, fries, bun, garlic sauce', price: 650 },
    { id: 'r2', cat: 'Broast', name: 'Half broast', desc: '4 pieces, fries, 2 buns, coleslaw, sauces', price: 1200 },
    { id: 'r3', cat: 'Broast', name: 'Full broast', desc: '8 pieces, family fries, 4 buns, coleslaw, sauces', price: 2300 },
    { id: 'r4', cat: 'Broast', name: 'Hot wings (6 pcs)', desc: 'Crispy and spicy, with dip', price: 550 },

    { id: 's1', cat: 'Shawarma & rolls', name: 'Chicken shawarma', desc: 'Pita, garlic sauce, pickles, fries inside', price: 350 },
    { id: 's2', cat: 'Shawarma & rolls', name: 'Shawarma platter', desc: 'Sliced shawarma, rice or fries, salad, pita, sauces', price: 950 },
    { id: 's3', cat: 'Shawarma & rolls', name: 'Chicken paratha roll', desc: 'Tikka chicken, onion, mint chutney, crisp paratha', price: 400 },
    { id: 's4', cat: 'Shawarma & rolls', name: 'Behari kebab roll', desc: 'Soft behari kebab, onion, chutney, paratha', price: 480 },
    { id: 's5', cat: 'Shawarma & rolls', name: 'Zinger roll', desc: 'Zinger strips, lettuce, spicy mayo, paratha', price: 550 },

    { id: 'f1', cat: 'Fries & sides', name: 'Regular fries', desc: 'Salted, crisp, hot', price: 250 },
    { id: 'f2', cat: 'Fries & sides', name: 'Masala fries', desc: 'Tossed in our chaat masala mix', price: 300 },
    { id: 'f3', cat: 'Fries & sides', name: 'Loaded fries', desc: 'Cheese sauce, chicken chunks, jalapeño', price: 650 },
    { id: 'f4', cat: 'Fries & sides', name: 'Nuggets (6 pcs)', desc: 'With a dip of your choice', price: 450 },
    { id: 'f5', cat: 'Fries & sides', name: 'Coleslaw', desc: 'Creamy and fresh', price: 150 },

    { id: 'd1', cat: 'Drinks', name: 'Mint margarita', desc: 'Fresh mint, lemon, soda, crushed ice', price: 300 },
    { id: 'd2', cat: 'Drinks', name: 'Fresh lime', desc: 'Sweet or salted', price: 220 },
    { id: 'd3', cat: 'Drinks', name: 'Soft drink (345 ml)', desc: 'Chilled, ask for the flavour', price: 120 },
    { id: 'd4', cat: 'Drinks', name: 'Chocolate shake', desc: 'Thick, cold, with chocolate sauce', price: 450 },
    { id: 'd5', cat: 'Drinks', name: 'Mineral water (500 ml)', desc: '', price: 80 },
  ],

  // Combo builder: pick one from each list (menu ids). The combo costs the three prices minus the discount.
  combo: {
    burgers: ['b1', 'b2', 'b4', 'b5'],
    sides: ['f1', 'f2', 'f4', 'f5'],
    drinks: ['d1', 'd2', 'd3', 'd4'],
    discount: 150,
    images: {
      burger: { src: 'https://images.unsplash.com/photo-1637710847214-f91d99669e18', alt: 'Crispy chicken burger' },
      side: { src: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d', alt: 'Basket of fries' },
      drink: { src: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd', alt: 'Glass of lemon water' },
    },
  },

  // Short lines about the kitchen, shown beside a photo. Keep them true for the shop.
  about: [
    'Burgers smashed and fried when the order comes in',
    'Chicken marinated in the kitchen every morning',
    'Pizza dough made fresh each day',
    'Packed hot, sauces sealed separately',
    'Family seating and quick takeaway counter',
  ],

  // Sample reviews: replace with real ones from Google or Facebook. rating is 1 to 5.
  reviews: [
    { name: 'Sample customer', rating: 5, text: 'Ordered at midnight, the zinger arrived hot and the fries were still crisp.' },
    { name: 'Sample customer', rating: 5, text: 'The family deal fed six of us. Good pizza crust, not doughy.' },
    { name: 'Sample customer', rating: 4, text: 'Shawarma had plenty of garlic sauce. Delivery took about forty minutes.' },
    { name: 'Sample customer', rating: 5, text: 'Easy to order on WhatsApp, they confirmed the total straight away.' },
  ],
};
