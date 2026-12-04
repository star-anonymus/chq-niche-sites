// Every business detail lives here. Change this file and the whole site changes.
// The link can replace name, city and phone: ?name=Al+Noor+Motors&city=Islamabad&phone=03001234567
// Photos: any image URL works. Unsplash URLs get size options added automatically;
// to use your own photos, put the files next to index.html and write e.g. 'photos/hero.jpg'.
window.SITE = {
  name: 'Rawal Auto Care',
  tagline: 'Car repair, tuning, AC and denting & painting, with the price told before any work starts.',
  city: 'Rawalpindi',
  address: 'Workshop 12, Service Road, Rawalpindi',
  phone: '03001234567',
  whatsapp: '923001234567',
  email: 'hello@example.com',
  // on: days of the week this line covers (0 = Sunday ... 6 = Saturday). closes: shown as "Open today till ..."
  hours: [
    { days: 'Monday to Saturday', time: '9:00 am to 7:00 pm', on: [1, 2, 3, 4, 5, 6], closes: '7 pm' },
    { days: 'Sunday', time: 'Closed', on: [0] },
  ],
  // Small trust strip under the hero buttons (the opening-hours item is added automatically).
  trust: [
    { icon: 'pickup', text: 'Pickup and drop' },
    { icon: 'tag', text: 'Price before work' },
  ],
  // Shown under the hero buttons next to the star rating.
  replyTime: 'Replies on WhatsApp within the hour',
  colors: { signal: '#ff6b1a' },
  images: {
    hero: { src: 'https://images.unsplash.com/photo-1771340012319-0b4fca008b54', alt: 'Mechanic working on a car engine next to a lift in a clean workshop' },
    workshop: { src: 'https://images.unsplash.com/photo-1615906655593-ad0386982a0f', alt: 'Mechanic working on an engine under a work light' },
    tools: { src: 'https://images.unsplash.com/photo-1761074342668-c38fc2e62e67', alt: 'Hand tools hanging on the workshop wall' },
  },
  // Silent looping background videos (Pexels licence, hotlinked; credits in CREDITS.md).
  // sd plays on phones (under 768 px), hd on wider screens. The photo above shows first and stays
  // if a video is left out, fails, or the visitor has reduced motion or data saver on.
  videos: {
    hero: {
      sd: 'https://videos.pexels.com/video-files/8987075/8987075-sd_960_540_30fps.mp4',
      hd: 'https://videos.pexels.com/video-files/8987075/8987075-hd_1280_720_30fps.mp4',
    },
    why: {
      sd: 'https://videos.pexels.com/video-files/8470295/8470295-sd_640_360_25fps.mp4',
      hd: 'https://videos.pexels.com/video-files/8470295/8470295-hd_1280_720_25fps.mp4',
    },
    // Hero clips that take turns (about 7 seconds each, cross-faded). The first is the hero clip above.
    heroPlaylist: [
      { sd: 'https://videos.pexels.com/video-files/8987075/8987075-sd_960_540_30fps.mp4',
        hd: 'https://videos.pexels.com/video-files/8987075/8987075-hd_1280_720_30fps.mp4' }, // wheel off a car on the lift
      { sd: 'https://videos.pexels.com/video-files/8987078/8987078-sd_960_540_30fps.mp4',
        hd: 'https://videos.pexels.com/video-files/8987078/8987078-hd_1280_720_30fps.mp4' }, // mechanic under the car
      { sd: 'https://videos.pexels.com/video-files/8986894/8986894-sd_960_540_30fps.mp4',
        hd: 'https://videos.pexels.com/video-files/8986894/8986894-hd_1280_720_30fps.mp4' }, // engine on a stand
      { sd: 'https://videos.pexels.com/video-files/8986892/8986892-sd_960_540_30fps.mp4',
        hd: 'https://videos.pexels.com/video-files/8986892/8986892-hd_1280_720_30fps.mp4' }, // picking tools at the workbench
    ],
    // Videos inside the page sections. The photo (poster) shows first and stays if the video is off.
    sections: {
      services: { // beside the "Services and starting prices" heading
        sd: 'https://videos.pexels.com/video-files/6870338/6870338-sd_960_540_30fps.mp4',
        hd: 'https://videos.pexels.com/video-files/6870338/6870338-hd_1280_720_30fps.mp4',
        poster: { src: 'https://images.unsplash.com/photo-1780558852670-3f49298ecc1f', alt: 'Car bonnet being polished with a machine buffer' },
      },
      book: { // next to the job card, on wider screens
        sd: 'https://videos.pexels.com/video-files/8986890/8986890-sd_960_540_30fps.mp4',
        hd: 'https://videos.pexels.com/video-files/8986890/8986890-hd_1280_720_30fps.mp4',
      },
    },
  },
  // "Starting from" prices in PKR. Final price depends on the car; we confirm after inspection.
  services: [
    { id: 'Oil change', name: 'Oil change', note: 'Engine oil and oil filter, with a free check of the other fluids.', from: 4500,
      img: 'https://images.unsplash.com/photo-1771340742493-52fbd5476ccb', alt: 'Mechanic pouring fresh oil into a car engine' },
    { id: 'Engine tuning', name: 'Engine tuning', note: 'Spark plugs, throttle body clean, idle and fuel mix check.', from: 6500,
      img: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e', alt: 'Hands turning a wrench on an engine' },
    { id: 'Brake service', name: 'Brake service', note: 'Pads checked, discs cleaned, brake fluid level and pedal feel.', from: 3500,
      img: 'https://images.unsplash.com/photo-1760317890322-364a810cd4da', alt: 'Close-up of a brake disc and caliper' },
    { id: 'AC gas and service', name: 'AC gas and service', note: 'Gas refill, leak check, cooling test and cabin filter look.', from: 5000,
      img: 'https://images.unsplash.com/photo-1625047509248-ec889cbff17f', alt: 'Mechanic checking under an open bonnet' },
    { id: 'Denting and painting', name: 'Denting and painting', note: 'Priced per panel. We match the colour code of your car.', from: 8000, unit: 'per panel',
      img: 'https://images.unsplash.com/photo-1780558852670-3f49298ecc1f', alt: 'Car bonnet being polished with a machine buffer' },
    { id: 'Computer scanning', name: 'Computer scanning', note: 'Reads fault codes and warning lights, with a printed report.', from: 2000,
      img: 'https://images.unsplash.com/photo-1795165317596-ebadd73937c3', alt: 'Diagnostic scanner mounted on a steering wheel' },
  ],
  makes: ['Suzuki', 'Toyota', 'Honda', 'KIA', 'Other'],
  // Maintenance reminder: kilometres between oil changes.
  oilIntervalKm: 5000,
  promises: [
    { icon: 'box', title: 'Genuine parts on request', text: 'Ask for genuine parts and we source them, then show you the box and the bill.' },
    { icon: 'eye', title: 'Old parts shown to you', text: 'Anything we replace is handed back or shown to you before it goes in the bin.' },
    { icon: 'tag', title: 'Price before work', text: 'You get the estimate first, and a call before we add any extra job.' },
    { icon: 'pickup', title: 'Pickup and drop', text: 'Cannot come in? We collect the car and bring it back when it is done.' },
  ],
  reviews: [
    { name: 'Sample customer', car: 'Suzuki Cultus', stars: 5, text: 'They showed me the old brake pads and explained why they needed changing. No surprise charges.' },
    { name: 'Sample customer', car: 'Toyota Corolla', stars: 5, text: 'AC was warm every summer. They found the leak and fixed it, and the cooling is good now.' },
    { name: 'Sample customer', car: 'Honda City', stars: 5, text: 'Door dent and paint matched the original colour. The car came back on the day they promised.' },
    { name: 'Sample customer', car: 'Suzuki Mehran', stars: 4, text: 'Scanner found the sensor fault in ten minutes. Clear price before they touched anything.' },
  ],
  social: { facebook: '#', instagram: '#' },
};
