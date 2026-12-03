// Every business detail lives here. Change this file and the whole site changes.
// The link can replace name, city and phone: ?name=Al+Noor+Cafe&city=Islamabad&phone=03001234567
window.SITE = {
  name: 'Sunrise Cafe & Bakery',
  tagline: 'Fresh coffee, chai, cakes and bread, baked every morning',
  city: 'Rawalpindi',
  address: 'Shop 4, Main Commercial Road, Rawalpindi',
  phone: '03001234567',
  whatsapp: '923001234567',
  email: 'hello@sunrisecafe.example',
  hours: [
    ['Monday to Thursday', '8:00 am to 11:00 pm'],
    ['Friday to Sunday', '8:00 am to 12:00 midnight'],
  ],
  colors: { primary: '#b5651d', dark: '#2e1a10', light: '#fbf4ea' },
  social: { facebook: '#', instagram: '#' },

  categories: ['Coffee & chai', 'Cakes & pastries', 'Bread & bakery', 'Savoury', 'Cold drinks'],

  // cat must match one of the categories above. price is in PKR.
  menu: [
    { id: 'c1', cat: 'Coffee & chai', name: 'Cappuccino', desc: 'Double shot, steamed milk, thick foam', price: 550 },
    { id: 'c2', cat: 'Coffee & chai', name: 'Café Latte', desc: 'Smooth and milky, with a light shot', price: 600 },
    { id: 'c3', cat: 'Coffee & chai', name: 'Doodh Patti Chai', desc: 'Strong, creamy, slow-simmered', price: 180 },
    { id: 'c4', cat: 'Coffee & chai', name: 'Kashmiri Chai', desc: 'Pink chai with crushed pistachio', price: 350 },
    { id: 'c5', cat: 'Coffee & chai', name: 'Karak Chai', desc: 'Cardamom tea, served hot', price: 220 },
    { id: 'k1', cat: 'Cakes & pastries', name: 'Chocolate Fudge Slice', desc: 'Rich cocoa sponge, dark ganache', price: 450 },
    { id: 'k2', cat: 'Cakes & pastries', name: 'Red Velvet Slice', desc: 'Cream cheese frosting', price: 480 },
    { id: 'k3', cat: 'Cakes & pastries', name: 'Fresh Cream Pastry', desc: 'Vanilla sponge, whipped cream, fruit', price: 250 },
    { id: 'k4', cat: 'Cakes & pastries', name: 'Walnut Brownie', desc: 'Dense, fudgy, warm on request', price: 300 },
    { id: 'b1', cat: 'Bread & bakery', name: 'Milk Bread Loaf', desc: 'Soft sandwich loaf, baked daily', price: 220 },
    { id: 'b2', cat: 'Bread & bakery', name: 'Butter Croissant', desc: 'Flaky, golden, buttery', price: 280 },
    { id: 'b3', cat: 'Bread & bakery', name: 'Cinnamon Roll', desc: 'Sticky glaze, soft centre', price: 320 },
    { id: 'b4', cat: 'Bread & bakery', name: 'Dozen Dinner Rolls', desc: 'Fresh, soft, great for family dinners', price: 480 },
    { id: 's1', cat: 'Savoury', name: 'Chicken Patty', desc: 'Spiced chicken in flaky pastry', price: 200 },
    { id: 's2', cat: 'Savoury', name: 'Club Sandwich', desc: 'Grilled chicken, egg, fries on the side', price: 650 },
    { id: 's3', cat: 'Savoury', name: 'Chicken Cheese Roll', desc: 'Crisp outside, melty inside', price: 250 },
    { id: 's4', cat: 'Savoury', name: 'Samosa (2 pcs)', desc: 'Aloo or chicken, with chutney', price: 120 },
    { id: 'd1', cat: 'Cold drinks', name: 'Iced Coffee', desc: 'Cold brew over ice with milk', price: 500 },
    { id: 'd2', cat: 'Cold drinks', name: 'Oreo Shake', desc: 'Thick, creamy, topped with crumbs', price: 520 },
    { id: 'd3', cat: 'Cold drinks', name: 'Mint Margarita', desc: 'Fresh mint, lemon, soda', price: 320 },
    { id: 'd4', cat: 'Cold drinks', name: 'Mango Shake', desc: 'Seasonal mangoes, no added sugar syrup', price: 450 },
  ],

  // Today's specials: edit this list each day. price is the special price in PKR.
  specials: [
    { id: 'sp1', name: 'Chai + Samosa combo', desc: 'Doodh patti chai with 2 samosas', price: 260 },
    { id: 'sp2', name: 'Latte + Croissant', desc: 'Morning pair, until noon', price: 780 },
    { id: 'sp3', name: 'Brownie + Iced Coffee', desc: 'Afternoon treat', price: 720 },
  ],

  // Custom cake builder. Price = pricePerLb x pounds (+ delivery fee if delivery).
  cake: {
    sizes: [1, 2, 3],
    flavours: [
      { name: 'Vanilla', pricePerLb: 1500 },
      { name: 'Chocolate', pricePerLb: 1700 },
      { name: 'Red Velvet', pricePerLb: 2000 },
      { name: 'Pineapple', pricePerLb: 1600 },
      { name: 'Coffee Mocha', pricePerLb: 1900 },
    ],
    deliveryFee: 300,
    leadDays: 1, // earliest date = today + this many days
  },

  about: [
    'Seating for about 30 guests, indoors',
    'Free Wi-Fi for customers',
    'Family area, with a quiet corner for studying',
    'Cakes made to order, with a day\'s notice',
    'Pickup and local delivery',
    'Baked fresh through the day',
  ],

  reviews: [
    { name: 'Sample customer', text: 'Warm place, strong chai and the croissant was still hot.' },
    { name: 'Sample customer', text: 'Ordered a 2 lb chocolate cake for my sister. It arrived on time.' },
    { name: 'Sample customer', text: 'Good Wi-Fi and a quiet table for work in the afternoon.' },
  ],
};
