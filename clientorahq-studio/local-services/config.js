// Every business detail lives here. Change this file and the whole site changes.
// The link can replace name, city and phone: ?name=Al+Noor+Associates&city=Lahore&phone=03001234567
// One demo for many kinds of service business: change `kind`, `tagline`, `services`, `steps` and `faqs`
// (see the two examples at the end of this file: a law office and a laundry).
// In any text below, {city} and {name} are replaced with the business's own city and name.
// Photos: Unsplash URLs (see CREDITS.md). To use your own photos, replace a URL with your own image link.
window.SITE = {
  name: 'Keystone Services',
  kind: 'Home and office services',
  tagline: 'Repairs, maintenance and cleaning for homes and offices',
  promise: 'Tell us what needs fixing. We share a starting price, come at a time that suits you and confirm the full cost before any work begins.',
  city: 'Karachi',
  // Shown as "address, city". Do not write the city here: it comes from `city` or the link.
  address: 'Office 12, First Floor, Main Boulevard',
  phone: '03001234567',
  whatsapp: '923001234567',
  email: 'hello@example.com',
  hours: [
    ['Monday to Saturday', '9:00 am to 8:00 pm'],
    ['Sunday', 'Urgent calls only'],
  ],
  // Short facts shown under the hero buttons.
  trust: ['Open Monday to Saturday till 8 pm', 'Price shared before any work', 'Home and office visits'],
  // Button words. A law office might use 'Book a consultation'; a printer 'Request a quote'.
  cta: { book: 'Book a visit', quote: 'Request a quote' },
  // The two choices in the booking form. `atCustomer` asks for an address; `atOffice` shows yours.
  visit: { atCustomer: 'Visit my home or office', atOffice: 'I will come to your office' },
  colors: { primary: '#e3a33f', dark: '#0f1d33', light: '#f3f5f8' },
  images: {
    hero: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1600&q=70&auto=format&fit=crop',
    heroAlt: 'Two people shaking hands across an office desk',
    tools: 'https://images.unsplash.com/photo-1637640125496-31852f042a60?w=1000&q=70&auto=format&fit=crop',
    toolsAlt: 'A drawer of neatly kept spanners and sockets',
    band: 'https://images.unsplash.com/photo-1650501662347-284973714a68?w=1600&q=70&auto=format&fit=crop',
    office: 'https://images.unsplash.com/photo-1747992021633-762a63985d01?w=1000&q=70&auto=format&fit=crop',
    officeAlt: 'A bright, tidy office with desks and a green plant wall',
    docs: 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=1000&q=70&auto=format&fit=crop',
    docsAlt: 'Two men shaking hands over papers at a desk',
  },
  // Videos: short silent loops from Pexels (free licence, see CREDITS.md), hotlinked. sd plays on phones
  // (under 768 px), hd on wider screens. The photos above show while they load, and instead of them for
  // visitors who save data or turn motion off. hero plays behind the top of the page; band behind "How it works".
  video: {
    hero: {
      sd: 'https://videos.pexels.com/video-files/8426047/8426047-sd_960_540_25fps.mp4',
      hd: 'https://videos.pexels.com/video-files/8426047/8426047-hd_1920_1080_25fps.mp4',
    },
    band: {
      sd: 'https://videos.pexels.com/video-files/7647713/7647713-sd_960_540_24fps.mp4',
      hd: 'https://videos.pexels.com/video-files/7647713/7647713-hd_1280_720_24fps.mp4',
    },
  },
  // More video (Pexels, hotlinked, see CREDITS.md). Read by video-kit.js.
  // heroPlaylist: the hero cross-fades through these clips (the first one is the hero clip above).
  // sections: short loops on top of a photo; each plays only while it is on screen. The photo stays
  // underneath and shows instead when motion is off or data saving is on. Delete a line for photo only.
  // (The "How it works" band video is `video.band` above.)
  videos: {
    heroPlaylist: [
      { sd: 'https://videos.pexels.com/video-files/8426047/8426047-sd_960_540_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/8426047/8426047-hd_1920_1080_25fps.mp4' }, // handshake at an office desk
      { sd: 'https://videos.pexels.com/video-files/7584762/7584762-sd_960_540_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/7584762/7584762-hd_1280_720_25fps.mp4' }, // pipe fitting under a sink
      { sd: 'https://videos.pexels.com/video-files/5391403/5391403-sd_960_540_30fps.mp4',
        hd: 'https://videos.pexels.com/video-files/5391403/5391403-hd_1280_720_30fps.mp4' }, // fitting a ceiling light
      { sd: 'https://videos.pexels.com/video-files/7308230/7308230-sd_960_540_24fps.mp4',
        hd: 'https://videos.pexels.com/video-files/7308230/7308230-hd_1280_720_24fps.mp4' }, // folding clothes on a table
    ],
    sections: {
      // Services, the photo under the heading
      services: { sd: 'https://videos.pexels.com/video-files/6079417/6079417-sd_960_540_24fps.mp4',
                  hd: 'https://videos.pexels.com/video-files/6079417/6079417-hd_1280_720_24fps.mp4' },
      // "Why people call us back", the large photo
      about: { sd: 'https://videos.pexels.com/video-files/8256124/8256124-sd_640_338_24fps.mp4',
               hd: 'https://videos.pexels.com/video-files/8256124/8256124-hd_1366_720_24fps.mp4' },
    },
  },
  // Your services. `from` is the starting price in rupees; `unit` says what it covers.
  // Icons: wrench, bolt, drop, snow, spark, roller, hammer, shield, doc, scale, calc, ruler,
  // print, shirt, paw, flower, child, leaf, brick, home, office.
  services: [
    { name: 'AC service and repair', from: 2500, unit: 'per unit', icon: 'snow',
      about: 'Cleaning, gas pressure check and fault finding for split ACs. Gas refill and parts are quoted before we start.' },
    { name: 'Plumbing', from: 1500, unit: 'per visit', icon: 'drop',
      about: 'Leaks, blocked drains, taps, geysers and tank lines. Small parts on the spot, bigger jobs quoted first.' },
    { name: 'Electrical work', from: 1500, unit: 'per visit', icon: 'bolt',
      about: 'Fault finding, wiring, breaker boxes, fans, lights and UPS connections, done safely and tidied up after.' },
    { name: 'Deep cleaning', from: 9000, unit: 'per home', icon: 'spark',
      about: 'Kitchen, bathrooms, floors and windows by a team of two to four. Offices are priced by size.' },
    { name: 'Painting and touch-ups', from: 7500, unit: 'per room', icon: 'roller',
      about: 'Wall prep, filling and two coats. You choose the paint; its cost is shown separately from labour.' },
    { name: 'Carpentry and fixing', from: 1500, unit: 'per visit', icon: 'hammer',
      about: 'Door locks, hinges, cupboard repairs, curtain rods, wall shelves and TV mounting.' },
    { name: 'Pest control', from: 4500, unit: 'per home', icon: 'shield',
      about: 'Cockroach, termite and general spray. We explain how long to keep rooms empty before we begin.' },
    { name: 'Monthly office care', from: 18000, unit: 'a month', icon: 'office',
      about: 'Planned visits for small offices and shops: AC, lights, plumbing and small fixes through one number.' },
  ],
  steps: [
    ['Send your request', 'Use the form or WhatsApp. A photo of the problem helps us give a closer price.'],
    ['We confirm time and price range', 'You get a visit time and the starting price for the job, in writing on WhatsApp.'],
    ['Visit and check', 'We look at the work, explain what is needed and give the full cost. You decide.'],
    ['Job done, then you pay', 'We finish, clean up and show you the work. You pay once you are happy with it.'],
  ],
  faqs: [
    ['Is the "from" price the final price?', 'It is where the job starts. After a look at the work we tell you the full amount, and nothing starts until you agree.'],
    ['Which areas do you cover?', 'Most areas of {city}. Send your location on WhatsApp and we confirm the visit time.'],
    ['Can I come to your office instead?', 'Yes. Pick "I will come to your office" in the booking form, or just drop by during opening hours.'],
    ['Do you bring the parts?', 'We carry common parts. Anything else is bought with your approval, and the receipt is shared with you.'],
    ['How do I pay?', 'Cash or bank transfer after the job. Ask us on WhatsApp if you need another way to pay.'],
    ['Can I get a written quote for my office?', 'Yes. Tell us what you need and we send a written quote on WhatsApp after a visit.'],
  ],
  why: [
    ['Prices you see first', 'Every service has a starting price on this page, and the full cost is agreed before work.'],
    ['One number for everything', 'Repairs, cleaning and upkeep for your home or office through one WhatsApp chat.'],
    ['On time, or we tell you', 'If we are running late, you hear it from us before the visit time, not after.'],
    ['Clean finish', 'We cover floors and furniture while we work and clear up when we are done.'],
  ],
  reviews: [
    { who: 'Sample customer, home repair', stars: 5, text: 'They told me the price on WhatsApp before coming, and the bill matched it.' },
    { who: 'Sample customer, office upkeep', stars: 5, text: 'One number for our AC, lights and plumbing. Much easier than calling three people.' },
    { who: 'Sample customer, deep cleaning', stars: 4, text: 'The team came on time and left the kitchen spotless.' },
    { who: 'Sample customer, painting', stars: 5, text: 'Paint cost and labour were shown separately, so I knew exactly what I was paying for.' },
  ],
  social: { facebook: '#', instagram: '#' },
};

/* Example: a law office. Copy these lines over the matching ones above.
  kind: 'Law office',
  tagline: 'Family, property and business matters, explained in plain words',
  cta: { book: 'Book a consultation', quote: 'Ask about fees' },
  visit: { atCustomer: 'Call or video meeting', atOffice: 'I will come to your office' },
  services: [
    { name: 'First consultation', from: 5000, unit: 'per meeting', icon: 'scale', about: 'Sit with a lawyer, explain your matter and hear your options and likely costs.' },
    { name: 'Property papers check', from: 15000, unit: 'per file', icon: 'doc', about: 'We read the sale deed, transfer papers and record before you pay for a property.' },
    { name: 'Family matters', from: 25000, unit: 'per case stage', icon: 'shield', about: 'Guidance and court work for family cases, with each stage priced before it starts.' },
    { name: 'Agreements and contracts', from: 8000, unit: 'per document', icon: 'doc', about: 'Rent, partnership and service agreements written or checked in clear language.' },
  ],

Example: a laundry and dry cleaner.
  kind: 'Laundry and dry cleaning',
  tagline: 'Washed, pressed and folded, with pick-up from your door',
  cta: { book: 'Book a pick-up', quote: 'Ask for a price' },
  visit: { atCustomer: 'Pick up from my address', atOffice: 'I will drop off at your shop' },
  services: [
    { name: 'Wash and fold', from: 150, unit: 'per kg', icon: 'shirt', about: 'Everyday clothes washed, dried and folded, ready in 48 hours.' },
    { name: 'Shalwar kameez press', from: 120, unit: 'per suit', icon: 'shirt', about: 'Steam pressed and hung, ready to wear.' },
    { name: 'Dry cleaning', from: 600, unit: 'per suit', icon: 'spark', about: 'Suits, sherwanis and formal wear cleaned with care.' },
    { name: 'Curtains and bedding', from: 450, unit: 'per piece', icon: 'home', about: 'Heavy curtains, blankets and razai cleaned and returned folded.' },
  ],
*/
