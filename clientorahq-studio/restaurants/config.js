// Every business detail lives here. Change this file and the whole site changes.
// The link can replace name, city and phone: ?name=Al+Noor&city=Islamabad&phone=03001234567
window.SITE = {
  name: 'Dastarkhwan Family Restaurant',
  tagline: 'Charcoal BBQ, karahi, handi and biryani for the whole family',
  city: 'Rawalpindi',
  address: 'Shop 12, Main Bazar Road, Satellite Town, Rawalpindi',
  phone: '03001234567',
  whatsapp: '923001234567',
  email: 'hello@example.com',
  // days: 0 = Sunday ... 6 = Saturday. Used for the "Open today till ..." line in the hero.
  hours: [
    { label: 'Monday to Thursday', days: [1, 2, 3, 4], open: '12:00 pm', close: '11:30 pm' },
    { label: 'Friday to Sunday', days: [5, 6, 0], open: '12:00 pm', close: '12:30 am' },
  ],
  // Short facts shown under the hero buttons (after the opening-hours line).
  trust: ['Family seating'],
  // Brand colours: charcoal base, saffron accent, chilli red, menu paper.
  colors: { charcoal: '#1c1613', saffron: '#e9a23b', chilli: '#a8301a', paper: '#f3e6cf' },
  // Photos: Unsplash links (see CREDITS.md). Swap any for the restaurant's own photo URL.
  // Give the base URL without ?w=; the site adds the sizes itself.
  images: {
    hero: { src: 'https://images.unsplash.com/photo-1657979807289-dccfcd959aa5', alt: 'Seekh kababs grilling over glowing charcoal' },
    deals: { src: 'https://images.unsplash.com/photo-1652021979353-2288f1835b65', alt: 'A table spread with rice, curries and naan' },
    booking: { src: 'https://images.unsplash.com/photo-1728910156510-77488f19b152', alt: 'Copper bowls of curry and naan on a dinner table' },
    interior: { src: 'https://images.unsplash.com/photo-1689079564957-83e3641c7fd8', alt: 'Inside the restaurant: a long table set for guests' },
    // Still frame of the tandoor clip below, shown until the clip plays (and instead of it on slow data).
    tandoor: { src: 'https://images.pexels.com/videos/5614342/delhi-food-delhi-street-food-food-indian-naan-5614342.jpeg?auto=compress&w=960', alt: 'A cook shaping naan dough beside the tandoor' },
  },
  // Silent looping clips from Pexels (see CREDITS.md). sd plays on phones, hd on laptops.
  // The photo above with the same name shows first, and stays if the clip cannot play.
  videos: {
    // Hero playlist (video-kit.js): the clips take turns in the hero, cross-fading every few seconds
    // 1 chicken tikka over charcoal (same as hero below), 2 a karahi sizzling, 3 a pan on the coals, 4 a busy desi eatery
    heroPlaylist: [
      { sd: 'https://videos.pexels.com/video-files/35594347/15083904_640_360_60fps.mp4', hd: 'https://videos.pexels.com/video-files/35594347/15083914_1280_720_60fps.mp4' },
      { sd: 'https://videos.pexels.com/video-files/40776110/17416911_640_360_30fps.mp4', hd: 'https://videos.pexels.com/video-files/40776110/17416913_1280_720_30fps.mp4' },
      { sd: 'https://videos.pexels.com/video-files/30088157/12904618_640_360_30fps.mp4', hd: 'https://videos.pexels.com/video-files/30088157/12904623_1280_720_30fps.mp4' },
      { sd: 'https://videos.pexels.com/video-files/27505039/12155276_640_360_25fps.mp4', hd: 'https://videos.pexels.com/video-files/27505039/12155278_1280_720_25fps.mp4' },
    ],
    // Section clips (video-kit.js): each plays over the photo with the same name in images above,
    // loads only when scrolled near, pauses off screen. Remove a line to keep just the photo.
    sections: {
      // "Deals for families and groups": curry served in karahi bowls
      deals: { sd: 'https://videos.pexels.com/video-files/40342178/17234153_640_360_30fps.mp4', hd: 'https://videos.pexels.com/video-files/40342178/17234168_1280_720_30fps.mp4' },
      // "Bring the whole family": a family sharing bread at the table
      booking: { sd: 'https://videos.pexels.com/video-files/36587262/15511668_640_360_25fps.mp4', hd: 'https://videos.pexels.com/video-files/36587262/15511682_1280_720_25fps.mp4' },
    },
    hero: {
      sd: 'https://videos.pexels.com/video-files/35594347/15083904_640_360_60fps.mp4',
      hd: 'https://videos.pexels.com/video-files/35594347/15083914_1280_720_60fps.mp4',
    },
    tandoor: {
      sd: 'https://videos.pexels.com/video-files/5614342/5614342-sd_640_360_25fps.mp4',
      hd: 'https://videos.pexels.com/video-files/5614342/5614342-hd_1280_720_50fps.mp4',
    },
  },
  services: ['Dine-in', 'Takeaway', 'Home delivery'],
  delivery: {
    time: '35 to 45 min', // usual delivery time, shown in the hero
    fee: 150,          // Rs, flat delivery fee
    freeAbove: 3000,   // free delivery when the food total is at least this
    minOrder: 800,     // minimum food total for delivery
    areas: ['Satellite Town', 'Commercial Market', 'Saddar', 'Chaklala Scheme 3', 'Westridge', 'Bahria Town Phase 4', 'Raja Bazar', 'Peshawar Road'],
  },
  // Menu: each dish has either {half, full} prices or a single {price}. Prices in PKR.
  menu: [
    { id: 'bbq', name: 'BBQ', photo: 'https://images.unsplash.com/photo-1605908580297-f3e1c02e64ff', alt: 'Chicken tikka grilling over charcoal', items: [
      { n: 'Chicken Tikka (leg piece)', d: 'Marinated overnight, grilled over charcoal', price: 380 },
      { n: 'Chicken Malai Boti', d: 'Creamy, mild and tender', half: 750, full: 1400 },
      { n: 'Mutton Seekh Kabab (4 pcs)', d: 'Hand minced, green chilli and coriander', price: 950 },
      { n: 'Beef Bihari Boti', d: 'Smoky, spicy, raw papaya tenderised', half: 850, full: 1600 },
      { n: 'Mutton Chops (4 pcs)', d: 'Chargrilled with rock salt and spices', price: 1900 },
      { n: 'Mixed BBQ Platter', d: 'Tikka, boti, seekh and chops for 2 to 3 people', price: 2800 },
    ]},
    { id: 'karahi', name: 'Karahi & handi', photo: 'https://images.unsplash.com/photo-1603496987351-f84a3ba5ec85', alt: 'Chicken karahi with fresh coriander in the wok', items: [
      { n: 'Chicken Karahi', d: 'Tomato, ginger and green chilli, cooked in the wok', half: 1100, full: 2100 },
      { n: 'Chicken White Karahi', d: 'Cream, black pepper and green chilli', half: 1250, full: 2350 },
      { n: 'Mutton Karahi', d: 'Slow cooked on the bone', half: 2300, full: 4400 },
      { n: 'Chicken Handi', d: 'Creamy handi gravy with whole spices', half: 1150, full: 2200 },
      { n: 'Mutton Handi', d: 'Rich, thick gravy, dum cooked', half: 2400, full: 4600 },
      { n: 'Daal Mash Fry', d: 'Butter, garlic and fresh ginger', half: 450, full: 800 },
    ]},
    { id: 'rice', name: 'Rice', photo: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0', alt: 'Chicken biryani with raita', items: [
      { n: 'Chicken Biryani', d: 'Layered basmati, served with raita', half: 380, full: 650 },
      { n: 'Beef Biryani', d: 'Spicy, with potato and dried plum', half: 450, full: 780 },
      { n: 'Chicken Pulao', d: 'Mild yakhni pulao with kachumber', half: 360, full: 620 },
      { n: 'Plain Rice', d: 'Steamed basmati', price: 250 },
      { n: 'Zeera Rice', d: 'Cumin tempered basmati', price: 300 },
    ]},
    { id: 'breads', name: 'Breads', photo: 'https://images.unsplash.com/photo-1697155406014-04dc649b0953', alt: 'Fresh tandoori naan in a serving tray', items: [
      { n: 'Tandoori Naan', d: 'Fresh from the clay oven', price: 50 },
      { n: 'Roghni Naan', d: 'Sesame and butter', price: 90 },
      { n: 'Garlic Naan', d: 'Garlic and coriander', price: 120 },
      { n: 'Tandoori Roti', d: 'Whole wheat', price: 35 },
      { n: 'Paratha', d: 'Flaky, pan fried', price: 100 },
    ]},
    { id: 'drinks', name: 'Drinks & desserts', photo: 'https://images.unsplash.com/photo-1792143663827-c77f1c1f2d71', alt: 'A glass of doodh patti chai', items: [
      { n: 'Mint Margarita', d: 'Fresh mint, lemon and soda', price: 250 },
      { n: 'Sweet Lassi', d: 'Thick and chilled', price: 220 },
      { n: 'Soft Drink (345 ml)', d: 'Cola, lemon-lime or orange', price: 120 },
      { n: 'Kheer', d: 'Slow cooked rice pudding with pistachio', price: 250 },
      { n: 'Gulab Jamun (2 pcs)', d: 'Warm, with syrup', price: 220 },
      { n: 'Doodh Patti Chai', d: 'Strong milk tea', price: 150 },
    ]},
  ],
  deals: [
    { name: 'Family Deal for 4', price: 4500, items: ['Chicken karahi (full)', 'Chicken biryani (2 full)', '8 tandoori naan', 'Raita and salad', '1.5 litre drink'] },
    { name: 'BBQ Night for 2', price: 3200, items: ['Chicken tikka (2 pcs)', 'Malai boti (half)', 'Seekh kabab (4 pcs)', '4 naan', '2 soft drinks'] },
    { name: 'Office Lunch Box', price: 650, items: ['Chicken biryani (half)', 'Raita', 'Soft drink'], note: 'Orders of 10 or more: ask on WhatsApp for a group price.' },
  ],
  occasions: ['Family dinner', 'Birthday', 'Office party', 'Engagement or small event', 'Other'],
  times: ['12:30 pm', '1:00 pm', '1:30 pm', '2:00 pm', '7:00 pm', '7:30 pm', '8:00 pm', '8:30 pm', '9:00 pm', '9:30 pm', '10:00 pm', '10:30 pm'],
  maxGuests: 40,
  reviews: [
    { who: 'Sample customer', rating: 5, text: 'The karahi arrived hot and the naan was fresh. Good for a family dinner.' },
    { who: 'Sample customer', rating: 5, text: 'Ordered the family deal on WhatsApp and it came on time.' },
    { who: 'Sample customer', rating: 4, text: 'We booked a birthday table for 12 and the staff were ready for us.' },
  ],
  social: { facebook: '#', instagram: '#' },
};
