// Every business detail lives here. Change this file and the whole site changes.
// The link can replace name, city and phone: ?name=Al+Noor+Cafe&city=Islamabad&phone=03001234567
window.SITE = {
  name: 'Sunrise Cafe & Bakery',
  tagline: 'Fresh coffee, chai, cakes and bread, baked every morning',
  promise: 'Slow-brewed chai, proper coffee and cakes baked to order. Sit with us, or take a box home.',
  city: 'Rawalpindi',
  address: 'Shop 4, Main Commercial Road, Rawalpindi',
  phone: '03001234567',
  whatsapp: '923001234567',
  email: 'hello@sunrisecafe.example',
  hours: [
    ['Monday to Thursday', '8:00 am to 11:00 pm'],
    ['Friday to Sunday', '8:00 am to 12:00 midnight'],
  ],
  // Short facts shown under the hero buttons. Keep them true for the shop.
  trust: ['Open daily from 8 am', 'Cakes with a day\'s notice', 'Pickup and local delivery', 'Free Wi-Fi'],
  // primary: buttons and accents; primaryInk: accent text on cream; dark: espresso base; light: cream page.
  colors: { primary: '#D0924A', primaryInk: '#8A521C', dark: '#2A1810', light: '#F7EEDF' },
  social: { facebook: '#', instagram: '#' },

  // Photos. Swap any URL for the shop's own photo. Unsplash links get size settings added by script.js.
  images: {
    hero: { src: 'https://images.unsplash.com/photo-1612846213933-916a1f56d859', alt: 'Chai being poured from a copper pot into two cups' },
    heroCake: { src: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62', alt: 'Layered chocolate cake with cherries' },
    tieredCake: { src: 'https://images.unsplash.com/photo-1764380746142-b35392fe7428', alt: 'Three-tier white cake with cherries' },
    interior: { src: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247', alt: 'Cafe counter with an espresso machine and warm hanging lights' },
    interior2: { src: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814', alt: 'Cafe seating with wooden tables' },
    breadBasket: { src: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec', alt: 'Fresh bread in a wicker basket' },
    lattePour: { src: 'https://images.unsplash.com/photo-1541167760496-1628856ab772', alt: 'Milk poured into a latte' },
    cappuccino: { src: 'https://images.unsplash.com/photo-1497636577773-f1231844b336', alt: 'Cappuccino with latte art' },
  },

  // Background videos from Pexels (free licence), credited in CREDITS.md. sd plays on phones, hd on bigger
  // screens; the photo above shows first and stays when a video cannot play. Delete a line to use the photo only.
  videos: {
    // Hero playlist (video-kit.js): these clips take turns in the hero, cross-fading every few seconds.
    // Clip 1 is the same as hero below. Delete lines to show fewer; one line or none = the hero clip only.
    heroPlaylist: [
      { sd: 'https://videos.pexels.com/video-files/34201374/14496426_960_540_25fps.mp4', hd: 'https://videos.pexels.com/video-files/34201374/14496427_1280_720_25fps.mp4' }, // chai poured
      { sd: 'https://videos.pexels.com/video-files/6758573/6758573-sd_960_540_24fps.mp4', hd: 'https://videos.pexels.com/video-files/6758573/6758573-hd_1280_720_24fps.mp4' }, // latte art
      { sd: 'https://videos.pexels.com/video-files/4656674/4656674-sd_960_540_30fps.mp4', hd: 'https://videos.pexels.com/video-files/4656674/4656674-hd_1280_720_60fps.mp4' }, // honey on a croissant
      { sd: 'https://videos.pexels.com/video-files/32710205/13944589_960_540_25fps.mp4', hd: 'https://videos.pexels.com/video-files/32710205/13944590_1280_720_25fps.mp4' }, // pastries on the table
    ],
    // Section videos: menu = band behind the menu title, about = big tile in the photo mosaic.
    // The cake clip stays under cakes below. Delete a line to show the photo only.
    sections: {
      menu: { sd: 'https://videos.pexels.com/video-files/37294912/15798082_960_540_25fps.mp4', hd: 'https://videos.pexels.com/video-files/37294912/15798086_1280_720_25fps.mp4' }, // bread in a wood-fired oven
      about: { sd: 'https://videos.pexels.com/video-files/36830551/15604851_960_540_25fps.mp4', hd: 'https://videos.pexels.com/video-files/36830551/15604852_1280_720_25fps.mp4' }, // barista steaming milk
    },
    hero: { sd: 'https://videos.pexels.com/video-files/34201374/14496426_960_540_25fps.mp4', hd: 'https://videos.pexels.com/video-files/34201374/14496427_1280_720_25fps.mp4' },
    cakes: { sd: 'https://videos.pexels.com/video-files/6942763/6942763-sd_960_540_25fps.mp4', hd: 'https://videos.pexels.com/video-files/6942763/6942763-hd_1280_720_25fps.mp4' },
  },

  categories: ['Coffee & chai', 'Cakes & pastries', 'Bread & bakery', 'Savoury', 'Cold drinks'],
  // One photo per menu category (shown beside the list).
  categoryImages: {
    'Coffee & chai': { src: 'https://images.unsplash.com/photo-1583836632332-53825ce55a03', alt: 'Glass of milky chai' },
    'Cakes & pastries': { src: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d', alt: 'Slice of layered cake' },
    'Bread & bakery': { src: 'https://images.unsplash.com/photo-1509440159596-0249088772ff', alt: 'Rustic bread loaves with wheat' },
    'Savoury': { src: 'https://images.unsplash.com/photo-1601050690597-df0568f70950', alt: 'Samosas with green chilli' },
    'Cold drinks': { src: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5', alt: 'Iced coffee with milk' },
  },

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
    { id: 'sp1', name: 'Chai + Samosa combo', desc: 'Doodh patti chai with 2 samosas', price: 260,
      img: { src: 'https://images.unsplash.com/photo-1601050690597-df0568f70950', alt: 'Samosas with green chilli' } },
    { id: 'sp2', name: 'Latte + Croissant', desc: 'Morning pair, until noon', price: 780,
      img: { src: 'https://images.unsplash.com/photo-1623334044303-241021148842', alt: 'Fresh butter croissants' } },
    { id: 'sp3', name: 'Brownie + Iced Coffee', desc: 'Afternoon treat', price: 720,
      img: { src: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c', alt: 'Chocolate brownies with sauce' } },
  ],

  // Custom cake builder. Price = pricePerLb x pounds (+ delivery fee if delivery).
  // sponge and frosting are the colours drawn in the live cake picture.
  cake: {
    sizes: [1, 2, 3],
    flavours: [
      { name: 'Vanilla', pricePerLb: 1500, sponge: '#F1D59A', frosting: '#FFF7E8' },
      { name: 'Chocolate', pricePerLb: 1700, sponge: '#5E3520', frosting: '#3A2014' },
      { name: 'Red Velvet', pricePerLb: 2000, sponge: '#A1262F', frosting: '#FBF2E6' },
      { name: 'Pineapple', pricePerLb: 1600, sponge: '#F3D26A', frosting: '#FFF9E4' },
      { name: 'Coffee Mocha', pricePerLb: 1900, sponge: '#8A5A3C', frosting: '#D9B892' },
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

  // Sample reviews: replace with real ones from Google or Facebook. rating is 1 to 5.
  reviews: [
    { name: 'Sample customer', rating: 5, text: 'Warm place, strong chai and the croissant was still hot.' },
    { name: 'Sample customer', rating: 5, text: 'Ordered a 2 lb chocolate cake for my sister. It arrived on time.' },
    { name: 'Sample customer', rating: 4, text: 'Good Wi-Fi and a quiet table for work in the afternoon.' },
    { name: 'Sample customer', rating: 5, text: 'The Kashmiri chai is the reason we come back on Sundays.' },
  ],
};
