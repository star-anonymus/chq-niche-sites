// Every business detail lives here. Change this file and the whole site changes.
// The link can replace name, city and phone: ?name=Al+Noor&city=Lahore&phone=03001234567
window.SITE = {
  name: 'FreshPress Laundry',
  tagline: 'Crisp wash, steam press & dry cleaning',
  city: 'Rawalpindi',
  address: '{city}',
  phone: '03001234567',        // shown on the page and used for the Call button
  whatsapp: '923001234567',    // international format, no + or spaces
  email: '',                   // optional — leave empty to hide the Email line
  currency: 'PKR',
  hours: [
    ['Monday to Saturday', '9:00 am to 9:00 pm'],
    ['Sunday', '11:00 am to 6:00 pm'],
  ],
  colors: {
    primary: '#0e7490',        // deep aqua (WCAG AA compliant on white)
    accent: '#06b6d4',         // fresh aqua highlight
    dark: '#082f49',           // crisp deep navy-teal
    light: '#ecfeff',          // soft aqua tint
    surface: '#ffffff',
    muted: '#475569',
    border: '#bae6fd',
  },
  social: [
    { label: 'Instagram', url: 'https://instagram.com' },
    { label: 'Facebook', url: 'https://facebook.com' },
  ],
  hero: {
    image: 'images/hero.webp',
    width: 1400,
    height: 934,
    alt: 'Clean modern laundry room with front-loading washer and dryer',
    eyebrow: 'Wash, Dry Clean & Steam Press',
  },
  whyChooseUs: [
    {
      icon: 'droplet',
      title: 'Fabric-Safe Detergents',
      text: 'Gentle, colour-safe wash cycles tailored for cotton, linen, silk, and wool.',
    },
    {
      icon: 'sparkles',
      title: 'Crisp Steam Finishing',
      text: 'Professional steam pressing and neat folding or hanger packing ready for your wardrobe.',
    },
    {
      icon: 'shield',
      title: 'Separate Order Tracking',
      text: 'Every customer batch is tagged and washed separately — never mixed with other orders.',
    },
    {
      icon: 'truck',
      title: 'Doorstep Pickup & Delivery',
      text: 'Book a convenient pickup slot on WhatsApp and receive fresh clothes at your door.',
    },
  ],
  howItWorks: [
    {
      step: '01',
      title: 'Calculate & Book',
      text: 'Pick your garments in the price calculator and send your pickup address and time on WhatsApp.',
    },
    {
      step: '02',
      title: 'Doorstep Pickup',
      text: 'Our rider collects your laundry bag from your home or office in {city} at your chosen slot.',
    },
    {
      step: '03',
      title: 'Wash, Dry Clean & Press',
      text: 'Stain pre-treatment, fabric-specific cleaning, and crisp steam pressing with quality checks.',
    },
    {
      step: '04',
      title: 'Fresh Return',
      text: 'Neatly folded or hung garments delivered back clean, fresh, and ready to wear.',
    },
  ],
  priceCategories: [
    { id: 'all', label: 'All Items' },
    { id: 'daily', label: 'Daily Wear' },
    { id: 'formal', label: 'Dry Clean & Formal' },
    { id: 'home', label: 'Home & Bedding' },
  ],
  items: [
    {
      id: 'shirt',
      name: 'Shirt / Kameez',
      service: 'Wash & Steam Press',
      category: 'daily',
      price: 150,
      unit: 'per piece',
      badge: '', // optional label, e.g. 'Popular'
    },
    {
      id: 'trousers',
      name: 'Trousers / Shalwar',
      service: 'Wash & Steam Press',
      category: 'daily',
      price: 160,
      unit: 'per piece',
      badge: '',
    },
    {
      id: 'suit',
      name: '2-Piece Suit',
      service: 'Dry Clean & Press',
      category: 'formal',
      price: 850,
      unit: 'per suit',
      badge: '',
    },
    {
      id: 'blazer',
      name: 'Coat / Blazer',
      service: 'Dry Clean & Press',
      category: 'formal',
      price: 600,
      unit: 'per piece',
      badge: '',
    },
    {
      id: 'bedsheet',
      name: 'Bedsheet (Double)',
      service: 'Wash, Sanitize & Press',
      category: 'home',
      price: 350,
      unit: 'per sheet',
      badge: '',
    },
    {
      id: 'curtains',
      name: 'Curtains (Standard Panel)',
      service: 'Deep Wash & Steam',
      category: 'home',
      price: 450,
      unit: 'per panel',
      badge: '',
    },
    {
      id: 'blanket',
      name: 'Blanket / Comforter',
      service: 'Deep Wash & Soft Dry',
      category: 'home',
      price: 900,
      unit: 'per piece',
      badge: '',
    },
    {
      id: 'dress',
      name: 'Formal / Embroidered Dress',
      service: 'Delicate Dry Clean',
      category: 'formal',
      price: 1100,
      unit: 'per outfit',
      badge: '',
    },
  ],
  pickup: {
    timeSlots: [
      'Morning (9:00 am – 12:00 pm)',
      'Afternoon (12:00 pm – 4:00 pm)',
      'Evening (4:00 pm – 8:00 pm)',
    ],
    whatsappHeader: 'New laundry pickup request',
  },
  gallery: [
    {
      src: 'images/hero.webp',
      width: 1400,
      height: 934,
      tag: 'Laundry Room',
      title: 'Modern Washer & Dryer Setup',
      alt: 'Clean modern laundry room with front-loading washer and dryer',
    },
    {
      src: 'images/washers.webp',
      width: 1000,
      height: 925,
      tag: 'Washing',
      title: 'High-Capacity Front-Load Washers',
      alt: 'Row of clean stainless-steel front-load washing machines',
    },
    {
      src: 'images/folded-shirts.webp',
      width: 1000,
      height: 1778,
      tag: 'Folded Clothes',
      title: 'Crisply Folded Everyday Shirts',
      alt: 'Assorted clean shirts neatly folded and stacked',
    },
    {
      src: 'images/folded-towels.webp',
      width: 1000,
      height: 668,
      tag: 'Linen Care',
      title: 'Soft Sanitized Towels & Bedding',
      alt: 'Stack of freshly laundered folded towels',
    },
    {
      src: 'images/ironing.webp',
      width: 1000,
      height: 1400,
      tag: 'Steam Press',
      title: 'Precision Steam Ironing',
      alt: 'White and teal steam iron on a clean ironing board',
    },
    {
      src: 'images/delivery-basket.webp',
      width: 1000,
      height: 667,
      tag: 'Pickup & Delivery',
      title: 'Sorted Laundry Basket Ready for Delivery',
      alt: 'Fresh white textiles in a clean blue laundry basket',
    },
    {
      src: 'images/dress-shirts.webp',
      width: 1000,
      height: 667,
      tag: 'Dry Cleaning',
      title: 'Hanger-Packed Dress Shirts',
      alt: 'Freshly pressed dress shirts hanging neatly on a rack',
    },
  ],
  reviews: [
    {
      author: 'Bilal Tariq',
      context: 'Weekly Wash & Press · {city}',
      note: 'Sample review: replace with a real one',
      text: '{name} returns my office shirts crisp, neatly folded, and right on time every week.',
    },
    {
      author: 'Sana Farooq',
      context: 'Dry Cleaning & Curtains · {city}',
      note: 'Sample review: replace with a real one',
      text: 'Booked pickup on WhatsApp in under a minute. Curtains and suits came back spotless.',
    },
    {
      author: 'Usman Khalid',
      context: 'Bedding & Suit Care · {city}',
      note: 'Sample review: replace with a real one',
      text: 'Clear per-item pricing and zero guesswork. Very convenient doorstep pickup.',
    },
  ],
};
