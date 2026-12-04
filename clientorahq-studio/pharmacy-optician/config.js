// Every business detail lives here. Change this file and the whole site changes.
// The link can replace name, city and phone: ?name=Al+Shifa+Pharmacy&city=Lahore&phone=03001234567
window.SITE = {
  name: 'CarePoint Pharmacy & Optics',
  // What the shop is. Shown under the name and in the page title. Change it to fit the shop, e.g.
  // 'Pharmacy and medical store', 'Medical store', 'Optician and eyewear', 'Pharmacy and optician'.
  kind: 'Pharmacy, medical store and optician',
  promise: 'Medicines, baby care, everyday health products and glasses under one roof. Send your list on WhatsApp and we keep it ready, or bring it to your door.',
  city: 'Karachi',
  // Do not write the city here: the page adds the city from the link (or from city above).
  address: 'Shop 3, Main Boulevard, near the park gate',
  phone: '03001234567',
  whatsapp: '923001234567',
  email: 'hello@carepoint.example',
  // Short facts under the hero buttons. Keep them true for the shop.
  trust: ['Home delivery in nearby areas', 'Pickup in 20 minutes', 'Eye test by appointment'],
  // primary: deep teal base; accent: medical green; warm: apricot highlight; light: page tint.
  colors: { primary: '#0E5A5C', accent: '#16946F', warm: '#F4A259', light: '#F3F8F7' },
  social: { facebook: '#', instagram: '#' },

  // Pharmacist on duty. Days 0 = Sunday ... 6 = Saturday. Times are 24-hour 'HH:MM'.
  // Use null for a day the counter is closed. A closing time after midnight, e.g. '01:00', is fine.
  duty: [
    ['10:00', '23:00'], // Sunday
    ['09:00', '23:30'], // Monday
    ['09:00', '23:30'], // Tuesday
    ['09:00', '23:30'], // Wednesday
    ['09:00', '23:30'], // Thursday
    ['09:00', '23:30'], // Friday (short break for Jumu'ah, below)
    ['09:00', '23:30'], // Saturday
  ],
  dutyNote: 'Friday: counter closed 1:00 pm to 2:30 pm for Jumu\'ah.',

  // Photos. Swap any URL for the shop's own photo. Unsplash links get size settings added by script.js.
  images: {
    hero: { src: 'https://images.unsplash.com/photo-1580281657527-47f249e8f4df', alt: 'Pharmacist in a white coat taking a medicine box from the shelf' },
    counter: { src: 'https://images.unsplash.com/photo-1576091358783-a212ec293ff3', alt: 'Pharmacist explaining a medicine bottle to a customer at the counter' },
    shelves: { src: 'https://images.unsplash.com/photo-1642055514517-7b52288890ec', alt: 'Neat pharmacy shelves stocked with medicine boxes' },
    frames: { src: 'https://images.unsplash.com/photo-1608539733377-5557e02926b5', alt: 'Tray of spectacle frames in different colours' },
    eyeTest: { src: 'https://images.unsplash.com/photo-1757386320806-e3f03c9f41e8', alt: 'Patient looking into an eye testing instrument' },
    eyeChart: { src: 'https://images.unsplash.com/photo-1517948430535-1e2469d314fe', alt: 'Hands holding glasses in front of an eye chart' },
  },

  // Short silent background videos from Pexels (free licence, hotlinked; credits in CREDITS.md).
  // sd plays on phones (under 768 px), hd on larger screens. The photo above shows first and stays if a video
  // cannot play. Set a clip to null to show the photo only.
  videos: {
    hero: {
      sd: 'https://videos.pexels.com/video-files/8657617/8657617-sd_640_338_25fps.mp4',
      hd: 'https://videos.pexels.com/video-files/8657617/8657617-hd_1366_720_25fps.mp4',
    },
    eyes: {
      sd: 'https://videos.pexels.com/video-files/5995772/5995772-sd_960_540_30fps.mp4',
      hd: 'https://videos.pexels.com/video-files/5995772/5995772-hd_1280_720_30fps.mp4',
    },
    // Hero playlist: the hero cross-fades through these clips (3 or 4). Keep the first one the same as hero above.
    heroPlaylist: [
      { // pharmacist hands a medicine bottle from the shelf
        sd: 'https://videos.pexels.com/video-files/8657617/8657617-sd_640_338_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/8657617/8657617-hd_1366_720_25fps.mp4',
      },
      { // pharmacist serving a customer at the counter
        sd: 'https://videos.pexels.com/video-files/8667835/8667835-sd_640_338_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/8667835/8667835-hd_1366_720_25fps.mp4',
      },
      { // medicine strips on the desk
        sd: 'https://videos.pexels.com/video-files/5406013/5406013-sd_960_540_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/5406013/5406013-hd_1920_1080_25fps.mp4',
      },
      { // eye test at the optician
        sd: 'https://videos.pexels.com/video-files/5241181/5241181-sd_640_360_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/5241181/5241181-hd_1920_1080_25fps.mp4',
      },
    ],
    // Videos inside the page sections. Each loads only when its section comes near the screen. null = photo only.
    sections: {
      // Prescription band: medicines being arranged on the shelves, behind the dark overlay
      shelves: {
        sd: 'https://videos.pexels.com/video-files/8657654/8657654-sd_640_338_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/8657654/8657654-hd_1366_720_25fps.mp4',
      },
      // Pharmacist on duty: the pharmacist explains a medicine to a customer
      counter: {
        sd: 'https://videos.pexels.com/video-files/8657620/8657620-sd_640_338_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/8657620/8657620-hd_1366_720_25fps.mp4',
      },
    },
  },

  // Order on WhatsApp
  order: {
    deliveryFee: 150,
    freeDeliveryFrom: 3000, // orders above this many rupees get free delivery
    pickupMinutes: 20,
  },

  // Product categories. rx: true shows "Prescription needed" on the item.
  categories: [
    { name: 'Medicines', img: { src: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926', alt: 'Blister packs of tablets and capsules' } },
    { name: 'Baby care', img: { src: 'https://images.unsplash.com/photo-1623707430616-d9f956bcac2b', alt: 'Two baby feeding bottles' } },
    { name: 'Personal care', img: { src: 'https://images.unsplash.com/photo-1597931752949-98c74b5b159f', alt: 'Plain white lotion pump bottle' } },
    { name: 'Medical devices', img: { src: 'https://images.unsplash.com/photo-1615486511484-92e172cc4fe0', alt: 'Digital blood pressure monitor with an arm cuff' } },
    { name: 'Eyewear & lenses', img: { src: 'https://images.unsplash.com/photo-1486250944723-86bca2b15b06', alt: 'Rack of spectacle frames in many colours' } },
  ],
  // Sample prices in PKR. "from" prices start with from: true.
  products: [
    { cat: 'Medicines', name: 'Paracetamol 500 mg', size: 'Strip of 10', price: 40 },
    { cat: 'Medicines', name: 'ORS sachets', size: 'Pack of 5', price: 150 },
    { cat: 'Medicines', name: 'Vitamin C 500 mg, chewable', size: '30 tablets', price: 480 },
    { cat: 'Medicines', name: 'Antacid suspension', size: '120 ml', price: 240 },
    { cat: 'Medicines', name: 'Antibiotics and other prescription medicines', size: 'Price on request', price: null, rx: true },
    { cat: 'Baby care', name: 'Baby diapers, size 3', size: 'Pack of 50', price: 3200 },
    { cat: 'Baby care', name: 'Baby wipes, fragrance free', size: '80 wipes', price: 450 },
    { cat: 'Baby care', name: 'Baby lotion', size: '200 ml', price: 650 },
    { cat: 'Baby care', name: 'Feeding bottle', size: '250 ml', price: 950 },
    { cat: 'Baby care', name: 'Nappy rash cream', size: '50 g', price: 520 },
    { cat: 'Personal care', name: 'Sunscreen SPF 50', size: '50 ml', price: 1850 },
    { cat: 'Personal care', name: 'Gentle face wash', size: '100 ml', price: 780 },
    { cat: 'Personal care', name: 'Sensitive toothpaste', size: '100 g', price: 460 },
    { cat: 'Personal care', name: 'Hand sanitiser', size: '500 ml', price: 620 },
    { cat: 'Personal care', name: 'Body moisturising lotion', size: '400 ml', price: 1250 },
    { cat: 'Medical devices', name: 'Digital blood pressure monitor', size: 'Upper arm', price: 6500 },
    { cat: 'Medical devices', name: 'Glucometer with 25 strips', size: 'Starter kit', price: 3900 },
    { cat: 'Medical devices', name: 'Pulse oximeter', size: 'Fingertip', price: 2600 },
    { cat: 'Medical devices', name: 'Digital thermometer', size: 'Flexible tip', price: 450 },
    { cat: 'Medical devices', name: 'Nebuliser', size: 'Compressor type', price: 5800 },
    { cat: 'Eyewear & lenses', name: 'Spectacle frames', size: 'Metal and acetate', price: 1800, from: true },
    { cat: 'Eyewear & lenses', name: 'Single-vision lenses', size: 'Pair', price: 2500, from: true },
    { cat: 'Eyewear & lenses', name: 'Anti-glare blue-cut lenses', size: 'Pair', price: 4500, from: true },
    { cat: 'Eyewear & lenses', name: 'Monthly contact lenses', size: 'Pair', price: 2200 },
    { cat: 'Eyewear & lenses', name: 'Lens solution', size: '360 ml', price: 1100 },
    { cat: 'Eyewear & lenses', name: 'UV400 sunglasses', size: 'Many styles', price: 2000, from: true },
  ],

  // Optician: eye test and frame appointments.
  optician: {
    services: [
      { name: 'Eye test', price: 500, note: 'Free when you buy frames and lenses here' },
      { name: 'Frame selection and fitting', price: 0, note: 'Try frames with help, no charge' },
      { name: 'Contact lens trial', price: 800, note: 'Fitting and how to wear them' },
      { name: 'Glasses repair or adjustment', price: 300, note: 'Nose pads, screws, loose arms' },
    ],
    slots: ['11:00 am', '12:30 pm', '3:00 pm', '4:30 pm', '6:00 pm', '7:30 pm'],
    closedDays: [5], // 0 = Sunday ... 6 = Saturday. No eye tests on these days.
    daysAhead: 7,
  },

  // Sample reviews: replace with real ones from Google or Facebook. rating is 1 to 5.
  reviews: [
    { name: 'Sample customer', rating: 5, text: 'Sent my mother\'s medicine list on WhatsApp in the morning. It was packed and ready when I reached.' },
    { name: 'Sample customer', rating: 5, text: 'The pharmacist explained the timing of each tablet clearly and wrote it on the box.' },
    { name: 'Sample customer', rating: 4, text: 'Booked an eye test for my son after school. Glasses were ready in three days.' },
    { name: 'Sample customer', rating: 5, text: 'Diapers and wipes delivered at night when we ran out. Very helpful.' },
  ],
};
