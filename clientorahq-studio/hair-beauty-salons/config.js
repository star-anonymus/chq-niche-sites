// Every business detail lives here. Change this file and the whole site changes.
// The link can replace name, city and phone: ?name=Al+Noor+Salon&city=Islamabad&phone=03001234567
// Photos: any image URL works. Unsplash URLs (images.unsplash.com/photo-...) get sized copies automatically.
window.SITE = {
  name: 'Rose Petal Beauty Salon',
  tagline: 'Ladies hair, skin and bridal makeup in a private, female-only studio.',
  promise: 'We tell you the price before we begin, and we stick to it.',
  city: 'Rawalpindi',
  address: 'First Floor, Plaza 12, Satellite Town, Rawalpindi',
  phone: '03001234567',
  whatsapp: '923001234567',
  email: 'hello@example.com',
  hours: [
    ['Monday to Saturday', '11:00 am to 8:00 pm'],
    ['Sunday', 'By appointment only'],
    ['Bridal bookings', 'Book at least 7 days ahead'],
  ],
  // Opening times for the live "Open now" note in the hero, Sunday first. 24-hour clock; null = closed.
  openTimes: [null, ['11:00', '20:00'], ['11:00', '20:00'], ['11:00', '20:00'], ['11:00', '20:00'], ['11:00', '20:00'], ['11:00', '20:00']],
  // Small trust strip under the hero buttons. Icons: clock, shield, female, receipt.
  trust: [
    ['clock', 'Open Mon to Sat, 11 am to 8 pm'],
    ['female', 'Female staff only'],
    ['shield', 'Private rooms'],
  ],
  colors: { plum: '#241020', accent: '#d8b98a', rose: '#b85c7e' },
  social: { facebook: '#', instagram: '#' },
  slots: ['11:00 am to 1:00 pm', '1:00 pm to 3:00 pm', '3:00 pm to 5:00 pm', '5:00 pm to 8:00 pm', 'Bridal: early morning (call to confirm)'],

  // Hero video (hotlinked from Pexels; see CREDITS.md). sd plays on phones, hd on wider screens.
  // Leave both empty for a photo-only hero. The hero photo below is the poster and the fallback.
  video: {
    sd: 'https://videos.pexels.com/video-files/39885037/17009913_960_540_60fps.mp4',
    hd: 'https://videos.pexels.com/video-files/39885037/17009915_1920_1080_60fps.mp4',
    // The clip is mirrored so the artist and bride sit on the right, away from the headline
    mirror: true,
  },
  // More video (video-kit.js, 4 Dec 2026). heroPlaylist: the hero clips take turns, cross-fading every few
  // seconds; the first one is the hero video above. sections: looping clips in three sections below, each
  // over a photo that stays as the poster. Leave a section's sd and hd empty to show only the photo there.
  videos: {
    heroPlaylist: [
      { sd: 'https://videos.pexels.com/video-files/39885037/17009913_960_540_60fps.mp4', hd: 'https://videos.pexels.com/video-files/39885037/17009915_1920_1080_60fps.mp4' },
      { sd: 'https://videos.pexels.com/video-files/34109993/14466029_960_540_24fps.mp4', hd: 'https://videos.pexels.com/video-files/34109993/14466031_1920_1080_24fps.mp4' },
      { sd: 'https://videos.pexels.com/video-files/39885040/17009918_960_540_60fps.mp4', hd: 'https://videos.pexels.com/video-files/39885040/17009921_1920_1080_60fps.mp4' },
      { sd: 'https://videos.pexels.com/video-files/10318429/10318429-sd_640_338_25fps.mp4', hd: 'https://videos.pexels.com/video-files/10318429/10318429-hd_1366_720_25fps.mp4' },
    ],
    sections: {
      // Bridal lookbook: a band with the section title, mehndi being applied
      bridal: { sd: 'https://videos.pexels.com/video-files/36750683/15575506_960_540_50fps.mp4', hd: 'https://videos.pexels.com/video-files/36750683/15575508_1920_1080_50fps.mp4' },
      // Why women choose us: the big bento tile, a stylist blow-drying with a round brush
      promises: { sd: 'https://videos.pexels.com/video-files/31950931/13612840_640_360_25fps.mp4', hd: 'https://videos.pexels.com/video-files/31950931/13612842_1280_720_25fps.mp4' },
      // Appointments: beside the form, a face mask going on during a facial
      booking: { sd: 'https://videos.pexels.com/video-files/3741666/3741666-sd_960_540_25fps.mp4', hd: 'https://videos.pexels.com/video-files/3741666/3741666-hd_1920_1080_25fps.mp4' },
    },
  },

  // Photos (hotlinked from Unsplash; see CREDITS.md). Swap any URL for the salon's own photo.
  images: {
    // 3 Dec 2026: the first hero photo showed barber chairs; a bridal studio opens on its bride
    hero: { src: 'https://images.unsplash.com/photo-1721324807083-e9ddaa99310e', alt: 'A bride in a red and gold lehenga with a dupatta over her head' },
    // 4 Dec 2026: the old interior photo had neon words on the wall; this one has none
    interior: { src: 'https://images.unsplash.com/photo-1781450090585-1a511b7066d9', alt: 'A calm salon with arched mirrors and styling chairs' },
    booking: { src: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348', alt: 'Makeup brushes, lipstick and powder laid out on a peach background' },
    // Under the bridal video band (the poster and the photo when video is off)
    bridalBand: { src: 'https://images.unsplash.com/photo-1730003873829-09b4b16444c1', alt: '' },
    jewellery: [
      { src: 'https://images.unsplash.com/photo-1758995115857-2de1eb6283d0', alt: 'Gold bridal necklace and earrings on a display stand' },
      { src: 'https://images.unsplash.com/photo-1758995116383-f51775896add', alt: 'A stack of ornate gold bangles' },
      { src: 'https://images.unsplash.com/photo-1665159882377-385d68d2bdff', alt: 'A pair of crystal drop earrings' },
    ],
  },

  // Service menu: tabs with PKR prices. Each tab has its own photo.
  menu: [
    { id: 'hair', title: 'Hair', image: { src: 'https://images.unsplash.com/photo-1695527081848-1e46c06e6458', alt: 'A stylist working on a guest’s hair in the salon' }, items: [
      ['Haircut and blow dry', 1500, 'Wash included'],
      ['Trim and set', 1000, ''],
      ['Hair colour (full)', 6000, 'Price depends on length'],
      ['Highlights', 8000, 'Per session'],
      ['Hair spa treatment', 3000, 'Deep conditioning and massage'],
      ['Keratin smoothing', 12000, 'Price depends on length'],
    ] },
    { id: 'skin', title: 'Skin and facials', image: { src: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881', alt: 'A guest relaxing during a facial treatment' }, items: [
      ['Classic facial', 2500, ''],
      ['Whitening glow facial', 4000, ''],
      ['Deep cleansing facial', 3500, 'For oily and acne-prone skin'],
      ['Hydra facial', 6500, ''],
      ['Threading (eyebrows and upper lip)', 300, ''],
      ['Manicure and pedicure combo', 3000, 'See the Nails tab'],
    ] },
    { id: 'makeup', title: 'Makeup and bridal', image: { src: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937', alt: 'A cup of soft makeup brushes' }, items: [
      ['Party makeup', 5000, 'With hair styling'],
      ['Engagement makeup', 12000, ''],
      ['Mehndi day makeup', 15000, ''],
      ['Bridal makeup (Barat)', 30000, 'Includes trial'],
      ['Bridal makeup (Walima)', 20000, ''],
      ['Saree or dupatta setting', 1000, ''],
    ] },
    { id: 'nails', title: 'Nails and waxing', image: { src: 'https://images.unsplash.com/photo-1610992015762-45dca7fa3a85', alt: 'A hand with soft pink manicured nails' }, items: [
      ['Manicure', 1200, ''],
      ['Pedicure', 1800, ''],
      ['Gel polish', 2000, ''],
      ['Full arms and legs wax', 2500, ''],
      ['Underarms wax', 400, ''],
      ['Full body wax', 5500, ''],
    ] },
  ],

  // Bridal lookbook: one spread per wedding event, in the order they happen.
  packages: [
    { name: 'Engagement', price: 22000, tag: 'For the ring ceremony', image: { src: 'https://images.unsplash.com/photo-1721324807072-784ab8ddf166', alt: 'A bride lifting a sheer peach dupatta, wearing gold jewellery' }, includes: [
      'Engagement makeup', 'Hair styling', 'Dupatta setting', 'Manicure and pedicure', 'Skin prep facial the day before',
    ] },
    { name: 'Mehndi', price: 28000, tag: 'For the mehndi night', image: { src: 'https://images.unsplash.com/photo-1730003873829-09b4b16444c1', alt: 'Hands with fine bridal mehndi designs' }, includes: [
      'Mehndi day makeup', 'Hair styling', 'Dupatta setting', 'Threading and touch-up kit', 'Manicure and pedicure',
    ] },
    { name: 'Barat', price: 55000, tag: 'The full bridal day', image: { src: 'https://images.unsplash.com/photo-1721324807083-e9ddaa99310e', alt: 'A bride in a red and gold lehenga with a dupatta over her head' }, includes: [
      'Bridal makeup with trial', 'Bridal hair styling', 'Hair spa the week before', 'Whitening glow facial', 'Waxing, manicure and pedicure', 'Lehenga and dupatta setting',
    ] },
  ],
  promises: [
    ['shield', 'Private rooms', 'Every chair is behind a curtain or door. Nobody sees you without your hijab or dupatta unless you want it.'],
    ['female', 'Female staff only', 'Our team and our guests are women. No male staff and no male visitors inside.'],
    ['sparkle', 'Clean tools, every time', 'Combs, brushes and tools are cleaned between guests. Waxing and nail items are fresh and disposable.'],
    ['receipt', 'No surprise charges', 'We tell you the price before we start and write it down for bridal bookings.'],
  ],
  reviews: [
    [5, 'Booked the Mehndi package for my sister. Everything was done on time and the room was private.', 'Sample customer, Rawalpindi'],
    [5, 'The facial was gentle and she explained what products she was using. Prices were as quoted.', 'Sample customer, Islamabad'],
    [5, 'Did a trial before my Barat day so I knew the look in advance. No stress on the day.', 'Sample customer, Rawalpindi'],
    [4, 'Keratin took longer than I expected, but they told me the price first and the result lasted.', 'Sample customer, Islamabad'],
  ],
  reviewFlag: 'Sample review: replace with a real one',
};
