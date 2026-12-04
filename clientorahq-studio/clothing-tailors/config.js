// Every business detail lives here. Change this file and the whole site changes.
// The link can replace name, city and phone: ?name=Al+Noor+Boutique&city=Islamabad&phone=03001234567
// Photos: base Unsplash URLs (no query). The site adds the size. Swap in the shop's own photo URLs any time.
window.SITE = {
  name: 'Gul Rang Boutique & Tailors',
  tagline: 'Ready-to-wear and made-to-measure for ladies, gents and brides',
  promise: 'Your fabric, your measurements, a fitting you can trust. Order the look you like or send us your suit on WhatsApp.',
  city: 'Rawalpindi',
  address: 'Shop 14, Bank Road, Saddar, Rawalpindi',
  phone: '03001234567',
  whatsapp: '923001234567',
  email: 'hello@example.com',
  hours: [
    ['Monday to Saturday', '11:00 am to 9:00 pm'],
    ['Sunday', '1:00 pm to 8:00 pm'],
    ['Eid rush (last 10 days of Ramadan)', '11:00 am to 1:00 am, orders close 5 days before Eid'],
  ],
  // Opening hours by weekday for the "Open today" line. 0 = Sunday. [open hour, close hour] in 24 h, or null if closed.
  openHours: [[13, 20], [11, 21], [11, 21], [11, 21], [11, 21], [11, 21], [11, 21]],
  // Hero trust strip. icon: clock | tape | user | truck | scissors. '{open}' is filled in from openHours.
  trust: [
    { icon: 'clock', text: '{open}' },
    { icon: 'user', text: 'Lady tailor for ladies fittings' },
    { icon: 'truck', text: 'Home delivery in the city' },
  ],
  eidNote: 'Eid rush: stitching takes 3 to 5 extra days. Book early; urgent orders may not be possible in the last week.',
  colors: { primary: '#5e1224', dark: '#2b0a12', light: '#f7f1e6', gold: '#b08a3e' },
  social: { facebook: '#', instagram: '#' },

  photos: {
    hero: 'https://images.unsplash.com/photo-1705921346068-8ef11237e1c2',
    atelier: [
      { src: 'https://images.unsplash.com/photo-1673551727871-951292d16bef', alt: 'Hands holding fabric with flowers embroidered in thread' },
      { src: 'https://images.unsplash.com/photo-1610048170798-85c540492ce4', alt: 'A vintage sewing machine stitching printed fabric' },
      { src: 'https://images.unsplash.com/photo-1756752945253-d82a638c2d51', alt: 'Embroidered fabrics in red, green and grey hanging in a row' },
    ],
    measure: 'https://images.unsplash.com/photo-1536866466683-719c280a6944',
    fabrics: 'https://images.unsplash.com/photo-1698755839162-b73e142c0284',
    craft: 'https://images.unsplash.com/photo-1599420410810-183112c8cf1f',
  },

  // Background videos from Pexels (free licence, hotlinked, credits in CREDITS.md).
  // sd plays on phones, hd on bigger screens. Delete a video (or set it to null) and the photo shows instead.
  videos: {
    hero: {
      sd: 'https://videos.pexels.com/video-files/6460113/6460113-sd_960_540_25fps.mp4',
      hd: 'https://videos.pexels.com/video-files/6460113/6460113-hd_1920_1080_25fps.mp4',
    },
    // Plays in the workshop section; the first workshop photo is its poster.
    workshop: {
      sd: 'https://videos.pexels.com/video-files/14891239/14891239-sd_960_540_30fps.mp4',
      hd: 'https://videos.pexels.com/video-files/14891239/14891239-hd_1280_720_30fps.mp4',
    },
    // Hero playlist (video-kit.js): these clips take turns in the hero, cross-fading every 7-8 seconds.
    // The first one is the hero clip above. Delete lines to show fewer; one clip (or none) and the hero stays still.
    heroPlaylist: [
      { sd: 'https://videos.pexels.com/video-files/6460113/6460113-sd_960_540_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/6460113/6460113-hd_1920_1080_25fps.mp4' },   // stitching on the machine
      { sd: 'https://videos.pexels.com/video-files/6459917/6459917-sd_960_406_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/6459917/6459917-hd_1366_576_25fps.mp4' },    // cutting fabric with shears
      { sd: 'https://videos.pexels.com/video-files/6460176/6460176-sd_960_540_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/6460176/6460176-hd_1920_1080_25fps.mp4' },   // tracing a pattern, clothes on rails behind
      { sd: 'https://videos.pexels.com/video-files/6459910/6459910-hd_1366_576_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/6459910/6459910-hd_2048_864_25fps.mp4' },    // the work table: scissors and pins
    ],
    // Videos inside sections (video-kit.js loads each one only when it comes near the screen).
    // The section's own photo stays underneath and shows instead with reduced motion or data saver.
    sections: {
      // On the "Your order" card in the stitching section.
      order: { sd: 'https://videos.pexels.com/video-files/6765465/6765465-sd_960_540_25fps.mp4',
               hd: 'https://videos.pexels.com/video-files/6765465/6765465-hd_1280_720_25fps.mp4' },   // tailor cutting fabric
      // Beside the rate card.
      rates: { sd: 'https://videos.pexels.com/video-files/6459952/6459952-sd_540_960_30fps.mp4',
               hd: 'https://videos.pexels.com/video-files/6459952/6459952-hd_720_1280_30fps.mp4' },   // mannequin with a measuring tape
    },
  },
  // The look shown on the small card in the hero (laptops): its number in the list below, from 0.
  heroLook: 0,

  // Ready-to-wear lookbook. Prices in PKR.
  items: [
    { name: 'Formal embroidered suit', cat: 'Ladies', price: 9500, note: 'Chiffon with hand embroidery at the neckline', img: 'https://images.unsplash.com/photo-1705921346068-8ef11237e1c2', alt: 'Woman in an embroidered beige formal suit' },
    { name: 'Wash and wear shalwar kameez', cat: 'Gents', price: 3900, note: 'Classic collar, side pockets', img: 'https://images.unsplash.com/photo-1731070192249-cea9cd6a7fbe', alt: 'Man in a white shalwar kameez' },
    { name: 'Bridal lehenga', cat: 'Bridal', price: 68000, note: 'Red with zari and dabka work, ready sample', img: 'https://images.unsplash.com/photo-1650154343349-27f7d8704428', alt: 'Bride in a red embroidered dress and dupatta' },
    { name: 'Lawn printed 3-piece', cat: 'Ladies', price: 4800, note: 'Shirt, trouser and printed dupatta', img: 'https://images.unsplash.com/photo-1743229995573-e69e6b56a07a', alt: 'Woman in a floral printed lawn kurta and trousers' },
    { name: 'Walima maxi gown', cat: 'Bridal', price: 42000, note: 'Gold with bell sleeves and border work', img: 'https://images.unsplash.com/photo-1756483496894-6c4976202580', alt: 'Woman in a long gold embroidered gown' },
    { name: 'Embroidered velvet frock', cat: 'Ladies', price: 12500, note: 'Navy velvet with silver thread work', img: 'https://images.unsplash.com/photo-1756483510820-4b9302a27556', alt: 'Woman in a navy velvet frock with silver embroidery' },
    { name: 'Cotton kurta pajama', cat: 'Gents', price: 3400, note: 'Soft cotton, band collar', img: 'https://images.unsplash.com/photo-1720621397027-d3349ba71591', alt: 'Young man in a white cotton kurta' },
    { name: 'Net bridal maxi', cat: 'Bridal', price: 38000, note: 'Ivory net with thread and pearl work', img: 'https://images.unsplash.com/photo-1726751151595-2de1e32ac66a', alt: 'Close-up of a bride in an ivory embroidered net dress' },
    { name: 'Kids Eid frock', cat: 'Kids', price: 2800, note: 'Light cotton, ages 3 to 10', img: 'https://images.unsplash.com/photo-1757878703623-eba67290f125', alt: 'Smiling girl in a red frock' },
  ],
  categories: ['Ladies', 'Gents', 'Bridal', 'Kids'],

  // Stitching rates. normal / urgent = working days. styles: [style name, price in PKR]
  urgentSurchargePercent: 30,
  garments: [
    { id: 'ladies-suit', name: 'Ladies suit (shirt + trouser)', normal: 5, urgent: 2,
      fields: ['Chest', 'Waist', 'Hip', 'Shirt length', 'Sleeve', 'Shoulder', 'Trouser length', 'Bottom'],
      styles: [['Plain', 1800], ['Embroidered neckline / daman', 2600], ['Frock style', 2400]] },
    { id: 'gents-sk', name: 'Gents shalwar kameez', normal: 4, urgent: 2,
      fields: ['Chest', 'Waist', 'Shirt length', 'Sleeve', 'Shoulder', 'Neck', 'Shalwar length', 'Bottom'],
      styles: [['Plain collar', 1600], ['Bain (band collar)', 1700], ['Sherwani collar', 2400]] },
    { id: 'kurta', name: 'Kurta pajama', normal: 4, urgent: 2,
      fields: ['Chest', 'Waist', 'Shirt length', 'Sleeve', 'Shoulder', 'Neck', 'Pajama length'],
      styles: [['Plain', 1500], ['Side-cut with piping', 1900]] },
    { id: 'bridal', name: 'Bridal dress', normal: 25, urgent: 14,
      fields: ['Chest', 'Waist', 'Hip', 'Shirt length', 'Sleeve', 'Shoulder', 'Lehenga / gharara length'],
      styles: [['Lehenga with choli', 12000], ['Gharara', 11000], ['Maxi / gown', 13000]] },
    { id: 'alteration', name: 'Alteration / fitting', normal: 2, urgent: 1,
      fields: ['Chest', 'Waist', 'Hip', 'Shirt length'],
      styles: [['Take in or let out', 500], ['Length change', 400]] },
  ],
  fabricOptions: ['I will bring my own fabric', 'Choose fabric from the shop'],

  tips: [
    'Measure over thin clothes with the tape snug but not tight.',
    'Chest: around the fullest part. Waist: around the narrowest part. Hip: around the fullest part.',
    'Shirt length: from the shoulder, next to the neck, down to where you want the hem.',
    'Sleeve: from the shoulder point to the wrist. Shoulder: across the back, point to point.',
    'Trouser or shalwar length: from the waist to the ankle. Not sure? Send your best-fitting suit and we copy it.',
  ],

  reviews: [
    { who: 'Customer, Saddar', stars: 5, text: 'Fitting was perfect and the suit was ready on the day promised.' },
    { who: 'Customer, Satellite Town', stars: 5, text: 'They matched the embroidery I showed on my phone. Clean finishing on the daman and sleeves.' },
    { who: 'Customer, Westridge', stars: 4, text: 'Easy to order on WhatsApp and the shalwar kameez fitted well.' },
    { who: 'Customer, Chaklala', stars: 5, text: 'Got my walima maxi altered two days before the event. Calm, careful work.' },
    { who: 'Customer, Bahria Town', stars: 5, text: 'They copied my old kurta exactly, even the pocket placement.' },
  ],
};
