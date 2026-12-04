// Every business detail lives here. Change this file and the whole site changes.
// The link can replace name, city and phone: ?name=Al+Noor+Motors&city=Lahore&phone=03001234567
window.SITE = {
  name: 'Crown Motors & Auto Parts',
  // What the shop sells, in a few words. Shown in the hero and the page title. Change it to fit the shop,
  // e.g. 'Used cars', 'Bikes and spare parts', 'Tyres and alloy rims'.
  kind: 'Cars, bikes, tyres and parts',
  tagline: 'Used and new cars, bikes, tyres and spare parts under one roof',
  promise: 'Every car and bike on our lot can be seen, checked and test-driven before you pay. Tyres and parts fitted on the spot.',
  city: 'Karachi',
  // Street only: script.js adds the city from the link or from city above.
  address: 'Showroom 7, Main Boulevard, near the service road',
  phone: '03001234567',
  whatsapp: '923001234567',
  email: 'sales@crownmotors.example',
  hours: [
    ['Monday to Saturday', '10:00 am to 9:00 pm'],
    ['Friday break', '1:00 pm to 2:30 pm'],
    ['Sunday', '12:00 pm to 8:00 pm'],
  ],
  // Short facts shown under the hero buttons. Keep them true for the shop.
  trust: ['Test drive before you pay', 'File and transfer help', 'Exchange offers welcome', 'Tyres fitted on the spot'],
  // accent: buttons and highlights. accentText: accent used as text on dark. base: graphite background.
  colors: { accent: '#D61F2C', accentText: '#FF5A63', base: '#14171C', light: '#ECEEF1' },
  social: { facebook: '#', instagram: '#' },

  // Photos. Swap any URL for the shop's own photo. Unsplash links get size settings added by script.js.
  images: {
    hero: { src: 'https://images.unsplash.com/photo-1777175013302-eaf4b3ef785a?w=1600&q=70&auto=format&fit=crop', alt: 'A red sedan and a silver sedan on a polished showroom floor' },
    lot: { src: 'https://images.unsplash.com/photo-1770319942638-a5989632f2ad?w=1600&q=70&auto=format&fit=crop', alt: '' },
    sell: { src: 'https://images.unsplash.com/photo-1759197761283-882699970b3d?w=1000&q=70&auto=format&fit=crop', alt: 'A row of silver sedans parked on an open lot' },
  },

  // Silent looping background videos (Pexels licence, hotlinked; credits in CREDITS.md).
  // sd plays on phones (under 768 px), hd on wider screens. The photo shows first and stays if a video
  // is left out, fails, or the visitor has reduced motion or data saver on.
  videos: {
    hero: {
      sd: 'https://videos.pexels.com/video-files/7154212/7154212-sd_960_540_25fps.mp4',
      hd: 'https://videos.pexels.com/video-files/7154212/7154212-hd_1280_720_50fps.mp4',
    },
    services: {
      sd: 'https://videos.pexels.com/video-files/8987207/8987207-sd_640_360_30fps.mp4',
      hd: 'https://videos.pexels.com/video-files/8987207/8987207-hd_1280_720_30fps.mp4',
    },
    // Hero clips that take turns (about 7 seconds each, cross-faded). The first is the hero clip above.
    heroPlaylist: [
      { sd: 'https://videos.pexels.com/video-files/7154212/7154212-sd_960_540_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/7154212/7154212-hd_1280_720_50fps.mp4' }, // keys handed to the buyers
      { sd: 'https://videos.pexels.com/video-files/6870347/6870347-sd_960_540_30fps.mp4',
        hd: 'https://videos.pexels.com/video-files/6870347/6870347-hd_1280_720_30fps.mp4' }, // a tyre fitted
      { sd: 'https://videos.pexels.com/video-files/7154224/7154224-sd_960_540_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/7154224/7154224-hd_1280_720_50fps.mp4' }, // new owner with the key
    ],
    // Videos inside the page sections (the services band above is one). The photo shows first.
    sections: {
      sell: { // over the photo in "Sell to us": a car being washed
        sd: 'https://videos.pexels.com/video-files/6873151/6873151-sd_640_360_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/6873151/6873151-hd_1280_720_25fps.mp4',
      },
    },
  },
  // Shown in the hero next to the star rating.
  replyTime: 'Replies on WhatsApp within the hour',

  // Stock on the lot. type: car, bike or part. Cars and bikes: price in lakh (46.5 = Rs 46.5 lakh).
  // Parts and tyres: priceRs in rupees, with priceNote such as 'set of 4'. Write sizes and models
  // without brand names. img: one photo per listing (the shop's own photo is best).
  listings: [
    {
      type: 'car', title: '1300cc sedan', year: 2019, km: 68000, fuel: 'Petrol', gear: 'Automatic', price: 46.5,
      note: 'First owner, original paint, token tax paid',
      img: 'https://images.unsplash.com/photo-1746985082174-71e0acfe8aa4?w=1000&q=70&auto=format&fit=crop', alt: 'White sedan driving on a city road',
    },
    {
      type: 'car', title: '1000cc hatchback', year: 2021, km: 32000, fuel: 'Petrol', gear: 'Manual', price: 27.8,
      note: 'Fuel-saving city car, new tyres',
      img: 'https://images.unsplash.com/photo-1471444928139-48c5bf5173f8?w=1000&q=70&auto=format&fit=crop', alt: 'Black five-door hatchback parked by the sea at dusk',
    },
    {
      type: 'car', title: '1300cc sedan', year: 2012, km: 140000, fuel: 'Petrol + CNG', gear: 'Manual', price: 24.5,
      note: 'Family-used, AC working, documents complete',
      img: 'https://images.unsplash.com/photo-1781120358201-8034aa10aa70?w=1000&q=70&auto=format&fit=crop', alt: 'White sedan seen from the side beside green grass',
    },
    {
      type: 'bike', title: '150cc cafe-style motorcycle', year: 2022, km: 12000, fuel: 'Petrol', gear: '5-speed', price: 3.4,
      note: 'Custom seat and round headlamp',
      img: 'https://images.unsplash.com/photo-1619483549874-23ab4596925d?w=1000&q=70&auto=format&fit=crop', alt: 'Black cafe-style motorcycle parked on a street',
    },
    {
      type: 'bike', title: '250cc sports bike', year: 2020, km: 18000, fuel: 'Petrol', gear: '6-speed', price: 9.5,
      note: 'Garage-kept, full service record',
      img: 'https://images.unsplash.com/photo-1578047798395-2cbf6263c467?w=1000&q=70&auto=format&fit=crop', alt: 'Black sports motorcycle in an underground parking',
    },
    {
      type: 'part', title: 'Tyres 185/65 R15', condition: 'New', fits: '1300cc to 1500cc sedans', priceRs: 92000, priceNote: 'set of 4, fitted',
      note: 'Balancing and alignment included',
      img: 'https://images.unsplash.com/photo-1645420526410-66448b1ee37c?w=1000&q=70&auto=format&fit=crop', alt: 'Car tyres stacked in front of a shop shutter',
    },
    {
      type: 'part', title: 'Brake pads and discs', condition: 'New', fits: 'Most 1000cc to 1300cc cars', priceRs: 14500, priceNote: 'front set',
      note: 'Fitted in about an hour',
      img: 'https://images.unsplash.com/photo-1702146715471-ae6b10689969?w=1000&q=70&auto=format&fit=crop', alt: 'Shelves of car parts hanging on a workshop wall',
    },
    {
      type: 'part', title: 'Headlights and tail lights', condition: 'Used, original', fits: 'Sedans and hatchbacks', priceRs: 9000, priceNote: 'from, per piece',
      note: 'Tell us the model and year: we check stock',
      img: 'https://images.unsplash.com/photo-1767341372150-b9521fec39a3?w=1000&q=70&auto=format&fit=crop', alt: 'A parts shop with tail lights and body panels hanging at the entrance',
    },
  ],

  // What the shop does. Shown over the lot photo.
  services: [
    ['Used and new cars', 'Hatchbacks, sedans and SUVs, checked and ready to drive'],
    ['Motorcycles', 'From 70cc commuters to bigger bikes'],
    ['Tyres and rims', 'New and used tyres, fitted, balanced and aligned'],
    ['Spare parts', 'New and used original parts, ordered if not in stock'],
    ['Exchange', 'Bring your old car or bike, take the difference'],
    ['Paperwork', 'Help with the file, transfer and bank loan forms'],
  ],

  // Car loan estimator defaults. Bank rules and rates change: this is an estimate only.
  loan: { price: 4650000, downPct: 30, years: 5, ratePct: 16 },

  // Tyre size finder. Prices are per tyre in PKR for three quality levels.
  tyreSizes: [
    { label: 'Small hatchback (660cc to 1000cc)', size: '155/65 R14', alt: '145/80 R13 on older models', per: 4, prices: [11500, 14500, 19500] },
    { label: '1300cc sedan', size: '175/65 R14', alt: '185/60 R15 on newer models', per: 4, prices: [14000, 18000, 24500] },
    { label: '1500cc to 1800cc sedan', size: '195/65 R15', alt: '205/55 R16 on top variants', per: 4, prices: [17500, 22500, 31000] },
    { label: 'SUV or crossover', size: '215/60 R17', alt: '225/65 R17 on larger SUVs', per: 4, prices: [25000, 32000, 44000] },
    { label: 'Pickup or 4x4', size: '265/65 R17', alt: '265/70 R16 on older models', per: 4, prices: [33000, 42000, 57000] },
    { label: 'Motorcycle (70cc to 125cc)', size: '2.75-17', alt: '2.50-17 at the front on most bikes', per: 2, prices: [3200, 4300, 6500] },
  ],
  tyreLevels: ['Economy', 'Mid-range', 'Premium imported'],

  steps: [
    ['Send the model you want', 'Tell us on WhatsApp what you are looking for and your budget.'],
    ['See it and test-drive it', 'Come to the showroom, check the car or bike and take it for a drive.'],
    ['Check the papers', 'We go through the file, registration and tax record with you.'],
    ['Pay and transfer', 'Pay the agreed price and we help with the transfer.'],
  ],

  reviews: [
    { who: 'Imran', what: 'Bought a 1300cc sedan', stars: 5, text: 'They let me take the car to my own mechanic before paying. Transfer was done the same week.' },
    { who: 'Sana', what: 'Changed four tyres', stars: 5, text: 'Told them my car size on WhatsApp, they gave me three prices. Fitted and balanced in forty minutes.' },
    { who: 'Bilal', what: 'Sold his old bike', stars: 4, text: 'Sent photos and the year, got an offer the next morning. Fair price and no running around.' },
    { who: 'Usman', what: 'Found a tail light', stars: 5, text: 'Needed a used original tail light for an older hatchback. They found it in two days.' },
  ],
};
