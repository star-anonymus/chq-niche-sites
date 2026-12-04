// Every business detail lives here. Change this file and the whole site changes.
// The link can replace name, city and phone: ?name=Al+Noor+Mart&city=Lahore&phone=03001234567
window.SITE = {
  name: 'Green Crate Mart',
  // What the shop sells, in a few words. Shown in the hero and the page title.
  kind: 'Grocery, fresh meat and dairy',
  promise: 'Fresh vegetables and fruit, halal meat cut to order, milk, atta and the monthly ration. Order on WhatsApp, we bring it home.',
  city: 'Karachi',
  // Leave the city out of the address: the page adds the city (from the link or from city above).
  address: 'Shop 12, Main Market Road',
  phone: '03001234567',
  whatsapp: '923001234567',
  email: 'orders@greencratemart.example',
  hours: [
    ['Monday to Saturday', '8:00 am to 11:00 pm'],
    ['Sunday', '9:00 am to 11:00 pm'],
    ['Meat counter', '9:00 am to 9:00 pm'],
  ],
  // Short facts under the hero buttons. Keep them true for the shop.
  trust: ['Open daily till 11 pm', 'Home delivery from Rs 1,500', 'Halal meat cut to order', 'Cash on delivery'],
  // primary: tomato red for buttons and prices; leaf: deep green base; light: cream page.
  colors: { primary: '#C8321E', leaf: '#17472E', light: '#FBF4E4' },

  // Photos. Swap any URL for the shop's own photo. Unsplash links get size settings added by script.js.
  images: {
    hero: { src: 'https://images.unsplash.com/photo-1632776350300-11016768b521', alt: 'Wooden crates of fresh vegetables and greens stacked on a wall' },
    // Three photos beside "How we shop for you"
    // gallery1 is the still frame of the packing clip below: it shows first, and stays if the clip cannot play.
    gallery1: { src: 'https://images.pexels.com/videos/6590938/pexels-photo-6590938.jpeg?auto=compress&w=1000', alt: 'Vegetables and paper-wrapped groceries packed in a delivery box' },
    gallery2: { src: 'https://images.unsplash.com/photo-1635341083777-5f93a755e916', alt: 'A wooden crate of fruit and vegetables' },
    gallery3: { src: 'https://images.unsplash.com/photo-1635165213424-284652d40987', alt: 'Brown eggs in a carton' },
  },

  // Silent looping clips from Pexels (see CREDITS.md). sd plays on phones, hd on laptops.
  videos: {
    // Hero playlist (video-kit.js): the clips take turns in the hero, cross-fading every few seconds.
    // 1 tomatoes and greens on a stall (same as hero below), 2 a fruit seller with apples, 3 an indoor sabzi market
    heroPlaylist: [
      { sd: 'https://videos.pexels.com/video-files/36701227/15556858_640_360_30fps.mp4', hd: 'https://videos.pexels.com/video-files/36701227/15556860_1280_720_30fps.mp4' },
      { sd: 'https://videos.pexels.com/video-files/5709962/5709962-sd_640_360_25fps.mp4', hd: 'https://videos.pexels.com/video-files/5709962/5709962-hd_1280_720_50fps.mp4' },
      { sd: 'https://videos.pexels.com/video-files/40535919/17320116_640_360_60fps.mp4', hd: 'https://videos.pexels.com/video-files/40535919/17320118_1280_720_60fps.mp4' },
    ],
    // Section clips. shelf: one clip per category, played in the banner over the category photo
    // while that category is open and the banner is on screen. A category with no clip shows its photo.
    sections: {
      shelf: {
        'Fruit & veg': { sd: 'https://videos.pexels.com/video-files/37284461/15794898_640_360_60fps.mp4', hd: 'https://videos.pexels.com/video-files/37284461/15794900_1280_720_60fps.mp4' },
        'Meat & chicken': { sd: 'https://videos.pexels.com/video-files/8551710/8551710-sd_640_360_25fps.mp4', hd: 'https://videos.pexels.com/video-files/8551710/8551710-hd_1280_720_25fps.mp4' },
        'Dairy': { sd: 'https://videos.pexels.com/video-files/8720277/8720277-sd_640_360_25fps.mp4', hd: 'https://videos.pexels.com/video-files/8720277/8720277-hd_1280_720_25fps.mp4' },
      },
      // The "Packed by hand" tile under "How we shop for you" uses videos.packing below.
    },
    hero: {
      sd: 'https://videos.pexels.com/video-files/36701227/15556858_640_360_30fps.mp4',
      hd: 'https://videos.pexels.com/video-files/36701227/15556860_1280_720_30fps.mp4',
    },
    packing: {
      sd: 'https://videos.pexels.com/video-files/6590938/6590938-sd_640_338_25fps.mp4',
      hd: 'https://videos.pexels.com/video-files/6590938/6590938-hd_1366_720_25fps.mp4',
    },
  },

  categories: ['Fruit & veg', 'Meat & chicken', 'Dairy', 'Rice & atta', 'Household'],
  // One photo and one line per shelf category.
  categoryInfo: {
    'Fruit & veg': { line: 'Picked from the sabzi mandi and sorted by hand.', img: { src: 'https://images.unsplash.com/photo-1513791053024-3b50799fdd7b', alt: 'Ripe red tomatoes on the vine' } },
    'Meat & chicken': { line: 'Halal, cut to order: tell us curry cut, boneless or qeema.', img: { src: 'https://images.unsplash.com/photo-1759493321741-883fbf9f433c', alt: 'Raw chicken pieces with green chilli and tomatoes on a board' } },
    'Dairy': { line: 'Fresh milk and dahi daily, eggs by the dozen.', img: { src: 'https://images.unsplash.com/photo-1639151082235-406d8eb262b9', alt: 'A bottle and a glass of fresh milk' } },
    'Rice & atta': { line: 'Rice, atta, daal, sugar and oil for the monthly ration.', img: { src: 'https://images.unsplash.com/photo-1723475158232-819e29803f4d', alt: 'A heap of long-grain white rice' } },
    'Household': { line: 'Cleaning, laundry and kitchen basics.', img: { src: 'https://images.unsplash.com/photo-1563453392212-326f5e854473', alt: 'A gloved hand holding a yellow spray bottle' } },
  },

  // The shelf. cat must match a category above. price is PKR per unit.
  // unit: 'kg', 'litre' or 'dozen' (sold by weight or volume), or any pack name ('10 kg bag', 'pack of 3').
  // step: how much one tap of + adds (0.5 = half a kilo). Default 1.
  products: [
    { id: 'v1', cat: 'Fruit & veg', name: 'Tomatoes', desc: 'Firm and red', price: 160, unit: 'kg', step: 0.5 },
    { id: 'v2', cat: 'Fruit & veg', name: 'Onions', desc: 'Red onions, medium size', price: 140, unit: 'kg', step: 0.5 },
    { id: 'v3', cat: 'Fruit & veg', name: 'Potatoes', desc: 'Good for curry and fries', price: 100, unit: 'kg', step: 0.5 },
    { id: 'v4', cat: 'Fruit & veg', name: 'Apples', desc: 'Crisp and sweet', price: 320, unit: 'kg', step: 0.5 },
    { id: 'v5', cat: 'Fruit & veg', name: 'Bananas', desc: 'Ripe, ready to eat', price: 220, unit: 'dozen', step: 0.5 },
    { id: 'v6', cat: 'Fruit & veg', name: 'Kinnow', desc: 'Juicy, in season', price: 300, unit: 'dozen', step: 1 },
    { id: 'v7', cat: 'Fruit & veg', name: 'Coriander and mint', desc: 'One bunch of each', price: 60, unit: 'set', step: 1 },
    { id: 'm1', cat: 'Meat & chicken', name: 'Chicken, curry cut', desc: 'Whole bird, skinless, cut for curry', price: 650, unit: 'kg', step: 0.5 },
    { id: 'm2', cat: 'Meat & chicken', name: 'Chicken boneless', desc: 'Breast fillet, cubes or strips', price: 1100, unit: 'kg', step: 0.5 },
    { id: 'm3', cat: 'Meat & chicken', name: 'Mutton', desc: 'Mixed cut, with bone', price: 2400, unit: 'kg', step: 0.5 },
    { id: 'm4', cat: 'Meat & chicken', name: 'Beef, with bone', desc: 'For salan and nihari', price: 1300, unit: 'kg', step: 0.5 },
    { id: 'm5', cat: 'Meat & chicken', name: 'Beef qeema', desc: 'Minced fresh on order', price: 1400, unit: 'kg', step: 0.5 },
    { id: 'd1', cat: 'Dairy', name: 'Fresh milk', desc: 'Loose milk, boiled at home', price: 230, unit: 'litre', step: 1 },
    { id: 'd2', cat: 'Dairy', name: 'Dahi', desc: 'Set fresh, thick', price: 260, unit: 'kg', step: 0.5 },
    { id: 'd3', cat: 'Dairy', name: 'Eggs', desc: 'Farm eggs', price: 360, unit: 'dozen', step: 1 },
    { id: 'd4', cat: 'Dairy', name: 'Butter', desc: 'Salted, 200 g', price: 520, unit: 'pack', step: 1 },
    { id: 'r1', cat: 'Rice & atta', name: 'Sella basmati rice', desc: 'Long grain, for biryani', price: 380, unit: 'kg', step: 1 },
    { id: 'r2', cat: 'Rice & atta', name: 'Chakki atta', desc: 'Whole wheat flour', price: 1250, unit: '10 kg bag', step: 1 },
    { id: 'r3', cat: 'Rice & atta', name: 'Daal masoor', desc: 'Washed red lentils', price: 320, unit: 'kg', step: 1 },
    { id: 'r4', cat: 'Rice & atta', name: 'Daal chana', desc: 'Split chickpeas', price: 280, unit: 'kg', step: 1 },
    { id: 'r5', cat: 'Rice & atta', name: 'Sugar', desc: 'Fine white sugar', price: 160, unit: 'kg', step: 1 },
    { id: 'r6', cat: 'Rice & atta', name: 'Cooking oil', desc: '5 litre bottle', price: 2600, unit: 'bottle', step: 1 },
    { id: 'h1', cat: 'Household', name: 'Dishwashing liquid', desc: 'Lemon, 500 ml', price: 350, unit: 'bottle', step: 1 },
    { id: 'h2', cat: 'Household', name: 'Laundry powder', desc: '1 kg pack', price: 450, unit: 'pack', step: 1 },
    { id: 'h3', cat: 'Household', name: 'Floor cleaner', desc: '1 litre', price: 380, unit: 'bottle', step: 1 },
    { id: 'h4', cat: 'Household', name: 'Bath soap', desc: 'Pack of 3', price: 360, unit: 'pack', step: 1 },
    { id: 'h5', cat: 'Household', name: 'Tissue rolls', desc: 'Pack of 4', price: 420, unit: 'pack', step: 1 },
  ],

  // Weekly deals: edit each week. was = normal price, price = deal price (PKR per unit).
  dealsUntil: 'Sunday night',
  deals: [
    { id: 'w1', name: 'Tomatoes', unit: 'kg', step: 0.5, was: 160, price: 130,
      img: { src: 'https://images.unsplash.com/photo-1513791053024-3b50799fdd7b', alt: 'Ripe red tomatoes' } },
    { id: 'w2', name: 'Chicken, curry cut', unit: 'kg', step: 0.5, was: 650, price: 590,
      img: { src: 'https://images.unsplash.com/photo-1759493321741-883fbf9f433c', alt: 'Raw chicken pieces with green chilli' } },
    { id: 'w3', name: 'Eggs', unit: 'dozen', step: 1, was: 360, price: 330,
      img: { src: 'https://images.unsplash.com/photo-1635165213424-284652d40987', alt: 'Brown eggs in a carton' } },
    { id: 'w4', name: 'Mutton', unit: 'kg', step: 0.5, was: 2400, price: 2250,
      img: { src: 'https://images.unsplash.com/photo-1600180786608-28d06391d25c', alt: 'Fresh red meat cut into cubes' } },
    { id: 'w5', name: 'Kinnow', unit: 'dozen', step: 1, was: 300, price: 250,
      img: { src: 'https://images.unsplash.com/photo-1635341083777-5f93a755e916', alt: 'A crate of oranges, fruit and vegetables' } },
  ],

  // Delivery: areas by distance from the shop, so they work in any city.
  // min = minimum order in PKR, fee = delivery charge in PKR (0 = free).
  delivery: {
    areas: [
      { name: 'Up to 3 km', min: 1500, fee: 0, time: 'Same day, within 2 hours' },
      { name: '3 to 6 km', min: 2500, fee: 150, time: 'Same day' },
      { name: '6 to 10 km', min: 4000, fee: 250, time: 'Next morning' },
    ],
    pickup: 'Pickup from the shop: ready in about 30 minutes.',
    note: 'Order before 7 pm for same-day delivery. Meat is weighed and cut after you order, so the final bill can change a little.',
  },

  about: [
    'Vegetables and fruit sorted by hand every morning',
    'Halal meat and chicken, cut the way you ask',
    'Monthly ration lists packed and delivered together',
    'Cash on delivery, or bank transfer on WhatsApp',
    'Exchange anything that is not fresh: just send a photo',
  ],

  // Sample reviews: replace with real ones from Google or Facebook. rating is 1 to 5.
  reviews: [
    { name: 'Sample customer', rating: 5, text: 'Sent my monthly list on WhatsApp in the morning. Everything came the same evening, packed neatly.' },
    { name: 'Sample customer', rating: 5, text: 'The chicken was cut exactly how my mother likes it for karahi.' },
    { name: 'Sample customer', rating: 4, text: 'Tomatoes and onions were fresh and the prices matched the website.' },
    { name: 'Sample customer', rating: 5, text: 'One soft banana in the dozen and they replaced it next day without any question.' },
  ],
};
