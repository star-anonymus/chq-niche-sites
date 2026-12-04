// Every business detail lives here. Change this file and the whole site changes.
// The link can replace name, city and phone: ?name=Al+Noor+Mobiles&city=Lahore&phone=03001234567
window.SITE = {
  name: 'Volt Point Electronics',
  // What the shop sells, in a few words. Used in the page title and the hero. Examples:
  // 'Mobile phones and accessories', 'Computers, laptops and accessories', 'Home appliances and electronics'
  kind: 'Phones, laptops and electronics',
  promise: 'New and used phones, laptops, accessories and home appliances. Repairs at the counter and instalments on request.',
  city: 'Karachi',
  // The street address WITHOUT the city: the page adds the city (from the link or from city above).
  address: 'Shop 14, Ground Floor, Main Electronics Market',
  phone: '03001234567',
  whatsapp: '923001234567',
  email: 'hello@voltpoint.example',
  hours: [
    ['Monday to Thursday', '11:00 am to 9:30 pm'],
    ['Friday', '3:00 pm to 9:30 pm'],
    ['Saturday and Sunday', '11:00 am to 10:00 pm'],
  ],
  // Short facts shown under the hero buttons. Keep them true for the shop.
  trust: ['New and checked used stock', 'Repairs at the counter', 'Instalments on request', 'Delivery in the city'],
  // primary: buttons and highlights; dark: page base; light: text on dark.
  colors: { primary: '#4D8DFF', dark: '#06080B', light: '#E9EEF5' },
  social: { facebook: '#', instagram: '#' },

  // Photos. Swap any URL for the shop's own photo. Unsplash links get size settings added by script.js.
  images: {
    hero: { src: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1', alt: 'A half-open laptop glowing in a dark room' },
    heroPhone: { src: 'https://images.unsplash.com/photo-1576176243977-7c62b6472a31', alt: 'Hands holding a smartphone under blue and red light' },
    repair: { src: 'https://images.unsplash.com/photo-1550041473-d296a3a8a18a', alt: 'Technician repairing a phone circuit board at his bench' },
    repair2: { src: 'https://images.unsplash.com/photo-1721333089073-215a56fd710c', alt: 'Laptop opened up for service with a screwdriver' },
    charging: { src: 'https://images.unsplash.com/photo-1557767382-97b28f5488e7', alt: 'Smartphone charging on a dark desk' },
    shop: { src: 'https://images.unsplash.com/photo-1790765105380-b1052be0c9e9', alt: 'Shopkeeper at the counter of an electrical goods shop' },
    store: { src: 'https://images.unsplash.com/photo-1777073233428-ff338440ccad', alt: 'Customers looking at devices on display tables' },
    kitchen: { src: 'https://images.unsplash.com/photo-1484154218962-a197022b5858', alt: 'Kitchen with a steel refrigerator, microwave and cooker' },
  },

  // Hero video: a short silent loop from Pexels (free licence, see CREDITS.md), hotlinked.
  // sd plays on phones (under 768 px), hd on wider screens. The hero photo shows while it loads,
  // and instead of it for visitors who save data or turn motion off. Delete this block for photo only.
  video: {
    hero: {
      sd: 'https://videos.pexels.com/video-files/6754825/6754825-sd_960_540_25fps.mp4',
      hd: 'https://videos.pexels.com/video-files/6754825/6754825-hd_1280_720_25fps.mp4',
    },
  },

  // More video (Pexels, hotlinked, see CREDITS.md). Read by video-kit.js.
  // heroPlaylist: the hero cross-fades through these clips (the first one is the hero clip above).
  // sections: short loops on top of a photo; each plays only while it is on screen. The photo stays
  // underneath and shows instead when motion is off or data saving is on. Delete a line for photo only.
  videos: {
    heroPlaylist: [
      { sd: 'https://videos.pexels.com/video-files/6754825/6754825-sd_960_540_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/6754825/6754825-hd_1280_720_25fps.mp4' }, // phone board under a microscope
      { sd: 'https://videos.pexels.com/video-files/6756650/6756650-sd_960_540_24fps.mp4',
        hd: 'https://videos.pexels.com/video-files/6756650/6756650-hd_1280_720_24fps.mp4' }, // hands scrolling a smartphone
      { sd: 'https://videos.pexels.com/video-files/6611947/6611947-sd_960_540_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/6611947/6611947-hd_1280_720_25fps.mp4' }, // typing on a laptop in blue light
      { sd: 'https://videos.pexels.com/video-files/6755160/6755160-sd_960_540_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/6755160/6755160-hd_1280_720_25fps.mp4' }, // technician at the repair bench
    ],
    sections: {
      // Repairs section, the large photo tile (tall 4:5 clip)
      repair: { sd: 'https://videos.pexels.com/video-files/6754831/6754831-sd_540_960_25fps.mp4',
                hd: 'https://videos.pexels.com/video-files/6754831/6754831-hd_720_1280_25fps.mp4' },
      // "Come in and try it first", the wide photo tile
      shop: { sd: 'https://videos.pexels.com/video-files/5281595/5281595-sd_960_540_30fps.mp4',
              hd: 'https://videos.pexels.com/video-files/5281595/5281595-hd_1280_720_30fps.mp4' },
    },
  },

  // Catalogue categories. Each has a photo and the default icon for its items.
  categories: [
    { name: 'Phones', blurb: 'Smartphones, tablets and basic phones. New, box-packed and checked used sets.',
      img: { src: 'https://images.unsplash.com/photo-1730741947187-220695b4f82c', alt: 'Hand holding a dark smartphone' } },
    { name: 'Laptops', blurb: 'Laptops for study, office and design, plus monitors. Ready with Windows on request.',
      img: { src: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302', alt: 'Laptop with a glowing keyboard on a dark desk' } },
    { name: 'Accessories', blurb: 'Chargers, earbuds, power banks, covers and glass protectors, fitted at the counter.',
      img: { src: 'https://images.unsplash.com/photo-1578319439584-104c94d37305', alt: 'Black wireless earbuds and their case' } },
    { name: 'Appliances', blurb: 'Inverter ACs, refrigerators, washing machines, microwaves and LED TVs.',
      img: { src: 'https://images.unsplash.com/photo-1761330440311-16e160cad236', alt: 'Living room with a wall-mounted air conditioner' } },
  ],

  // cat must match a category name. price in PKR. icon: phone, tablet, keypad, laptop, monitor,
  // buds, charger, powerbank, watch, case, ac, fridge, washer, microwave, tv.
  // condition: 'New' or 'Used'. Write generic names, never brand names.
  products: [
    { cat: 'Phones', icon: 'phone', name: '6.7-inch smartphone', spec: '8 GB RAM, 256 GB, 50 MP camera', price: 89999, condition: 'New' },
    { cat: 'Phones', icon: 'phone', name: '6.5-inch smartphone', spec: '4 GB RAM, 128 GB, 5,000 mAh battery', price: 38499, condition: 'New' },
    { cat: 'Phones', icon: 'phone', name: '6.1-inch premium smartphone', spec: '256 GB, battery health 88%, PTA approved', price: 145000, condition: 'Used' },
    { cat: 'Phones', icon: 'tablet', name: '10-inch tablet', spec: '4 GB RAM, 64 GB, Wi-Fi and SIM', price: 42000, condition: 'New' },
    { cat: 'Phones', icon: 'keypad', name: 'Keypad phone, dual SIM', spec: 'Long battery, torch, FM radio', price: 3999, condition: 'New' },
    { cat: 'Laptops', icon: 'laptop', name: '15.6-inch laptop, Core i5', spec: '12th gen, 8 GB RAM, 512 GB SSD', price: 165000, condition: 'New' },
    { cat: 'Laptops', icon: 'laptop', name: '14-inch thin laptop, Ryzen 5', spec: '16 GB RAM, 512 GB SSD, backlit keys', price: 189000, condition: 'New' },
    { cat: 'Laptops', icon: 'laptop', name: '14-inch business laptop, Core i5', spec: '8th gen, 8 GB RAM, 256 GB SSD', price: 62000, condition: 'Used' },
    { cat: 'Laptops', icon: 'monitor', name: '24-inch IPS monitor', spec: 'Full HD, 75 Hz, HDMI', price: 32500, condition: 'New' },
    { cat: 'Accessories', icon: 'buds', name: 'Wireless earbuds with case', spec: 'Bluetooth 5.3, up to 24 hours with case', price: 4999, condition: 'New' },
    { cat: 'Accessories', icon: 'charger', name: '33 W fast charger with USB-C cable', spec: 'For most new phones', price: 2499, condition: 'New' },
    { cat: 'Accessories', icon: 'powerbank', name: '20,000 mAh power bank', spec: 'Two USB ports, fast charging', price: 5999, condition: 'New' },
    { cat: 'Accessories', icon: 'watch', name: 'Smartwatch, 1.9-inch screen', spec: 'Calls, steps, heart rate', price: 7499, condition: 'New' },
    { cat: 'Accessories', icon: 'case', name: 'Glass protector with fitting', spec: 'Fitted at the counter in minutes', price: 499, condition: 'New' },
    { cat: 'Appliances', icon: 'ac', name: '1.5 ton DC inverter AC', spec: 'Heat and cool, installation quoted separately', price: 165000, condition: 'New' },
    { cat: 'Appliances', icon: 'fridge', name: 'Refrigerator, 14 cu ft', spec: 'Two doors, no-frost', price: 135000, condition: 'New' },
    { cat: 'Appliances', icon: 'washer', name: 'Automatic washing machine, 8 kg', spec: 'Top load, quick wash', price: 98000, condition: 'New' },
    { cat: 'Appliances', icon: 'microwave', name: '25 litre microwave oven', spec: 'Grill, defrost, child lock', price: 29999, condition: 'New' },
    { cat: 'Appliances', icon: 'tv', name: '43-inch smart LED TV', spec: 'Full HD, Wi-Fi, two HDMI', price: 72000, condition: 'New' },
  ],

  // Repair and service request. Starting prices are shown as "from"; the final price comes after checking.
  repair: {
    devices: ['Phone', 'Laptop', 'Tablet', 'Smartwatch', 'LED TV', 'AC', 'Refrigerator', 'Washing machine', 'Microwave', 'Other'],
    problems: ['Screen broken', 'Battery drains fast', 'Not charging', 'Water damage', 'Slow or hanging', 'Not cooling', 'Making noise', 'Other'],
    prices: [
      ['Phone screen replacement', 4500],
      ['Phone battery replacement', 2800],
      ['Charging port repair', 1500],
      ['Laptop service and cleaning', 2500],
      ['Windows and software setup', 1500],
      ['AC service', 3500],
    ],
    pickupNote: 'Pickup and drop inside the city is arranged on WhatsApp.',
  },

  // Instalment estimator. markup is the extra % the shop adds for each plan. Change it to the shop's real plans.
  instalments: {
    plans: [ { months: 3, markup: 6 }, { months: 6, markup: 12 }, { months: 9, markup: 18 }, { months: 12, markup: 25 } ],
    downPayments: [20, 30, 40, 50], // % options
    note: 'CNIC copy and one guarantor needed. Plans are confirmed by the shop.',
  },

  // Trade-in estimator. value = new price x age factor x condition factor (+ bonus if box and charger are there).
  tradeIn: {
    ages: [ ['Under 1 year', 0.7], ['1 to 2 years', 0.55], ['2 to 3 years', 0.4], ['Over 3 years', 0.25] ],
    conditions: [ ['Like new', 1], ['Good, light marks', 0.88], ['Fair, visible wear', 0.72], ['Damaged or faulty', 0.4] ],
    boxBonus: 0.04,
    spread: 0.08, // the estimate is shown as a range: value +/- this share
  },

  about: [
    'New, box-packed stock and checked used devices',
    'Every used device is tested in front of you',
    'Glass protectors and covers fitted at the counter',
    'Repairs for phones, laptops and home appliances',
    'Instalments and trade-in on request',
    'Delivery and installation in the city',
  ],

  // Sample reviews: replace with real ones from Google or Facebook. rating is 1 to 5.
  reviews: [
    { name: 'Sample customer', rating: 5, text: 'Bought a used laptop for my son. They tested every key and the battery in front of us.' },
    { name: 'Sample customer', rating: 5, text: 'Phone screen changed the same evening. Clear price before they started.' },
    { name: 'Sample customer', rating: 4, text: 'Traded in my old phone and paid the difference for a new one. Fair offer.' },
    { name: 'Sample customer', rating: 5, text: 'The inverter AC was delivered and installed the next day.' },
  ],
};
