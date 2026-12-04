// Every business detail lives here. Change this file and the whole site changes.
// The link can replace name, city and phone: ?name=Al+Noor+Estate&city=Islamabad&phone=03001234567
// Sale prices are in PKR lakh (100 lakh = 1 crore). Rent prices are PKR per month.
// Photos: Unsplash URLs (see CREDITS.md). To use your own photos, replace a URL with your own image link.
window.SITE = {
  name: 'Margalla Property Advisors',
  tagline: 'Plots, houses and apartments to buy, sell or rent',
  promise: 'Tell us the society, size and budget. We shortlist real options, arrange the visit and walk you through the papers.',
  city: 'Islamabad',
  address: 'Office 4, First Floor, Commercial Market, Islamabad',
  phone: '03001234567',
  whatsapp: '923001234567',
  email: 'hello@example.com',
  hours: [
    ['Monday to Saturday', '10:00 am to 8:00 pm'],
    ['Sunday', 'By appointment'],
  ],
  // Short facts shown under the hero buttons.
  trust: ['Site visits arranged', 'Papers checked with you', 'Buy, sell and rent'],
  colors: { primary: '#b8924a', dark: '#0e2a22', light: '#f1f1ec' },
  images: {
    hero: 'https://images.unsplash.com/photo-1746787752295-197a929ab487?w=1600&q=70&auto=format&fit=crop',
    heroAlt: 'A modern two-storey family house with a wide front lawn',
    aerial: 'https://images.unsplash.com/photo-1765106893273-980e5bf89a7c?w=1600&q=70&auto=format&fit=crop',
    aerialAlt: 'Aerial view of a planned housing society with winding roads',
    interior: 'https://images.unsplash.com/photo-1726471809095-acd18153bac6?w=1600&q=70&auto=format&fit=crop',
    interiorAlt: 'A bright double-height living room with a staircase',
    poolside: 'https://images.unsplash.com/photo-1751395465583-0977b7f49a5c?w=1000&q=70&auto=format&fit=crop',
    poolsideAlt: 'A modern house with a covered terrace beside a pool',
    exterior: 'https://images.unsplash.com/photo-1751395465170-301bb0a482a8?w=1600&q=70&auto=format&fit=crop',
    exteriorAlt: 'A modern double-storey house with a garage',
  },
  // Silent looping videos from Pexels (free licence, hotlinked; see CREDITS.md). sd plays on phones, hd on
  // wider screens. Remove a block (or leave sd and hd empty) to show the photo only.
  videos: {
    hero: {
      sd: 'https://videos.pexels.com/video-files/2478388/2478388-sd_960_540_25fps.mp4',
      hd: 'https://videos.pexels.com/video-files/2478388/2478388-hd_1280_720_25fps.mp4',
    },
    interior: {
      sd: 'https://videos.pexels.com/video-files/7578540/7578540-sd_640_360_30fps.mp4',
      hd: 'https://videos.pexels.com/video-files/7578540/7578540-hd_1280_720_30fps.mp4',
    },
    // Hero clips that take turns (video-kit.js cross-fades every 7-8 s). Clip 1 is the hero clip above.
    heroPlaylist: [
      { sd: 'https://videos.pexels.com/video-files/2478388/2478388-sd_960_540_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/2478388/2478388-hd_1280_720_25fps.mp4' }, // drone over a housing society
      { sd: 'https://videos.pexels.com/video-files/39024336/16605540_960_540_30fps.mp4',
        hd: 'https://videos.pexels.com/video-files/39024336/16605545_1280_720_30fps.mp4' }, // modern house at dusk, from above
      { sd: 'https://videos.pexels.com/video-files/19227878/19227878-sd_960_540_30fps.mp4',
        hd: 'https://videos.pexels.com/video-files/19227878/19227878-hd_1280_720_30fps.mp4' }, // bright kitchen with an island
      { sd: 'https://videos.pexels.com/video-files/34874524/14777092_960_540_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/34874524/14777094_1280_720_25fps.mp4' }, // bright living room
    ],
    // Videos further down the page, loaded only when scrolled near. poster: the photo shown before it plays.
    sections: {
      // "Societies we cover" band, behind a dark overlay.
      societies: {
        sd: 'https://videos.pexels.com/video-files/34613350/14669134_640_360_60fps.mp4',
        hd: 'https://videos.pexels.com/video-files/34613350/14669138_1280_720_60fps.mp4',
      },
      // Wide clip under "How we work".
      how: {
        sd: 'https://videos.pexels.com/video-files/39105099/16638009_960_540_30fps.mp4',
        hd: 'https://videos.pexels.com/video-files/39105099/16638011_1280_720_30fps.mp4',
      },
    },
  },
  // Neutral list: no phase or sector claims. Replace with the areas you really deal in.
  societies: [
    { name: 'Bahria Town', note: 'Plots, houses and rentals' },
    { name: 'DHA', note: 'Plots, houses and rentals' },
    { name: 'Gulberg', note: 'Plots, houses and apartments' },
    { name: 'Bahria Enclave', note: 'Plots and apartments' },
    { name: 'Other societies', note: 'Ask us what is available' },
  ],
  // Sample listings: replace with your own properties.
  listings: [
    { id: 'p1', name: '10 marla modern house', mode: 'buy', type: 'House', society: 'Bahria Town', size: 10, unit: 'marla', price: 420, beds: 4, baths: 4,
      img: 'https://images.unsplash.com/photo-1751395465743-52dba58547cc?w=1000&q=70&auto=format&fit=crop', alt: 'White two-storey house with a lawn and boundary wall' },
    { id: 'p2', name: '1 kanal residential plot', mode: 'buy', type: 'Plot', society: 'DHA', size: 1, unit: 'kanal', price: 560,
      img: 'https://images.unsplash.com/photo-1764222233275-87dc016c11dc?w=1000&q=70&auto=format&fit=crop', alt: 'Aerial view of open plots on a green hillside' },
    { id: 'p3', name: '5 marla family house', mode: 'buy', type: 'House', society: 'Gulberg', size: 5, unit: 'marla', price: 215, beds: 3, baths: 3,
      img: 'https://images.unsplash.com/photo-1746787752408-b16e8f719f6f?w=1000&q=70&auto=format&fit=crop', alt: 'Single-storey house with a front verandah and lawn' },
    { id: 'p4', name: '2 bed furnished apartment', mode: 'rent', type: 'Apartment', society: 'Bahria Enclave', size: 1100, unit: 'sq ft', price: 55000, beds: 2, baths: 2,
      img: 'https://images.unsplash.com/photo-1746517757473-7c88850e539b?w=1000&q=70&auto=format&fit=crop', alt: 'Apartment lounge with a wooden screen and shelves' },
    { id: 'p5', name: '1 kanal house with pool', mode: 'rent', type: 'House', society: 'DHA', size: 1, unit: 'kanal', price: 250000, beds: 5, baths: 5,
      img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1000&q=70&auto=format&fit=crop', alt: 'White modern house with a swimming pool' },
    { id: 'p6', name: '8 marla plot in a developed block', mode: 'buy', type: 'Plot', society: 'Bahria Town', size: 8, unit: 'marla', price: 135,
      img: 'https://images.unsplash.com/photo-1491357492920-d2979986a84e?w=1000&q=70&auto=format&fit=crop', alt: 'Aerial view of a block of houses and plots' },
    { id: 'p7', name: '1 kanal double-storey house', mode: 'buy', type: 'House', society: 'Bahria Enclave', size: 1, unit: 'kanal', price: 950, beds: 6, baths: 6,
      img: 'https://images.unsplash.com/photo-1751395465170-301bb0a482a8?w=1000&q=70&auto=format&fit=crop', alt: 'Modern double-storey house with a garage' },
    { id: 'p8', name: '3 bed apartment, open kitchen', mode: 'rent', type: 'Apartment', society: 'Gulberg', size: 1650, unit: 'sq ft', price: 90000, beds: 3, baths: 3,
      img: 'https://images.unsplash.com/photo-1726471809185-24208f3cb6e6?w=1000&q=70&auto=format&fit=crop', alt: 'Open kitchen with an island in an apartment' },
  ],
  steps: [
    ['Tell us what you need', 'Send a WhatsApp message with the society, size and budget.'],
    ['We shortlist', 'We share matching properties with details and a viewing time.'],
    ['Visit and check papers', 'See the property and go through the documents with you before any decision.'],
    ['Agree and close', 'We help both sides agree and arrange the paperwork with the usual authorities.'],
  ],
  reviews: [
    { who: 'Sample customer, Bahria Town', stars: 5, text: 'Quick replies on WhatsApp and clear details before the visit.' },
    { who: 'Sample customer, DHA', stars: 5, text: 'They explained the file and transfer steps in simple words.' },
    { who: 'Sample customer, Gulberg', stars: 4, text: 'Found a rental that matched my budget in two visits.' },
    { who: 'Sample customer, Bahria Enclave', stars: 5, text: 'Honest about which plots were worth seeing and which were not.' },
  ],
  social: { facebook: '#', instagram: '#' },
};
