// Every business detail lives here. Change this file and the whole site changes.
// The link can replace name, city and phone: ?name=Al+Shifa+Clinic&city=Lahore&phone=03001234567
window.SITE = {
  name: 'CareWell Clinic & Diagnostics',
  // What the place is. Shown in the hero and the page title. Examples: 'Family clinic',
  // 'Hospital and laboratory', 'Diagnostic lab and collection centre'.
  kind: 'Clinic, laboratory and diagnostics',
  promise: 'See a doctor without the long wait, get your tests done in the same building, and have the report on WhatsApp.',
  city: 'Karachi',
  // Do not write the city here: the page adds it, so it always matches the link.
  address: 'Ground floor, Plot 12, Main Boulevard',
  phone: '03001234567',
  whatsapp: '923001234567',
  email: 'care@carewell.example',
  emergency: '1122', // national emergency number shown on the page
  hours: [
    ['Monday to Saturday', '9:00 am to 10:00 pm'],
    ['Sunday', '11:00 am to 3:00 pm'],
    ['Lab sample collection', 'Daily from 7:30 am'],
  ],
  // Short facts shown under the hero buttons. Keep them true for the clinic.
  trust: ['Female doctor available', 'Lab on site', 'Home sample collection', 'Reports on WhatsApp'],
  // primary: deep blue buttons; dark: night-blue base; accent: soft green; light: cool page tint.
  colors: { primary: '#1D4E89', dark: '#0B2545', accent: '#8FD3B6', light: '#F3F7FB' },

  // Photos. Swap any URL for the clinic's own photo. Unsplash links get size settings added by script.js.
  images: {
    hero: { src: 'https://images.unsplash.com/photo-1758691462123-8a17ae95d203', alt: 'A doctor checking a patient’s blood pressure at a clinic desk' },
    consult: { src: 'https://images.unsplash.com/photo-1758691462126-2ee47c8bf9e7', alt: 'A doctor talking with a mother and her son' },
    consult2: { src: 'https://images.unsplash.com/photo-1758691462878-6edc3d3da1be', alt: 'A doctor listening to a patient across the desk' },
    waiting: { src: 'https://images.unsplash.com/photo-1580615633399-a69c661568c9', alt: 'Waiting area with rows of padded chairs by a bright window' },
    corridor: { src: 'https://images.unsplash.com/photo-1586534738560-438efdf1d205', alt: 'A clean, bright hospital corridor' },
    lab: { src: 'https://images.unsplash.com/photo-1602052577122-f73b9710adba', alt: 'Laboratory bench with a microscope and analysers' },
    microscope: { src: 'https://images.unsplash.com/photo-1639772823907-a716be4bdecc', alt: 'A gloved hand adjusting a microscope' },
    tubes: { src: 'https://images.unsplash.com/photo-1579154341184-22069e4614d2', alt: 'Blood sample tubes with coloured caps in a rack' },
    sample: { src: 'https://images.unsplash.com/photo-1639772823849-6efbd173043c', alt: 'A gloved hand holding a sample tube' },
  },

  // Short silent background videos from Pexels (free licence, hotlinked; see CREDITS.md).
  // sd is used on phones (under 768 px), hd on larger screens. Remove a line to show only the photo.
  videos: {
    hero: {
      sd: 'https://videos.pexels.com/video-files/5998352/5998352-sd_960_540_30fps.mp4',
      hd: 'https://videos.pexels.com/video-files/5998352/5998352-hd_1280_720_30fps.mp4',
    },
    lab: {
      sd: 'https://videos.pexels.com/video-files/6290535/6290535-sd_960_540_30fps.mp4',
      hd: 'https://videos.pexels.com/video-files/6290535/6290535-hd_1280_720_30fps.mp4',
    },
    // Hero playlist: the hero cross-fades through these clips (about 7 s each). Clip 1 is the hero clip above.
    heroPlaylist: [
      { sd: 'https://videos.pexels.com/video-files/5998352/5998352-sd_960_540_30fps.mp4', hd: 'https://videos.pexels.com/video-files/5998352/5998352-hd_1280_720_30fps.mp4' }, // doctor with a patient
      { sd: 'https://videos.pexels.com/video-files/4352135/4352135-sd_960_540_25fps.mp4', hd: 'https://videos.pexels.com/video-files/4352135/4352135-hd_1280_720_25fps.mp4' }, // blood pressure check
      { sd: 'https://videos.pexels.com/video-files/6290543/6290543-sd_960_540_30fps.mp4', hd: 'https://videos.pexels.com/video-files/6290543/6290543-hd_1280_720_30fps.mp4' }, // lab technician with samples
      { sd: 'https://videos.pexels.com/video-files/6997941/6997941-sd_960_540_25fps.mp4', hd: 'https://videos.pexels.com/video-files/6997941/6997941-hd_1280_720_25fps.mp4' }, // clinic reception
    ],
    // Videos inside page sections (start when scrolled to, pause when scrolled away). Remove one to show only its photo.
    sections: {
      book: { sd: 'https://videos.pexels.com/video-files/5998350/5998350-sd_960_540_30fps.mp4', hd: 'https://videos.pexels.com/video-files/5998350/5998350-hd_1280_720_30fps.mp4' },   // "Book a visit": doctor checking a child
      about: { sd: 'https://videos.pexels.com/video-files/6997951/6997951-sd_960_540_25fps.mp4', hd: 'https://videos.pexels.com/video-files/6997951/6997951-hd_1280_720_25fps.mp4' },  // "A calm place to be seen": reception desk
    },
  },

  // Services and specialities. from = consultation or service fee in PKR (shown as "from Rs ...").
  // icon: steth, child, female, heart, flask, home, scan, drop
  services: [
    { name: 'General physician (GP)', desc: 'Fever, flu, infections, blood pressure, sugar and everyday family health.', from: 1000, icon: 'steth' },
    { name: 'Child specialist', desc: 'Check-ups, fever and growth worries for babies and children.', from: 2000, icon: 'child' },
    { name: 'Gynaecology (female doctor)', desc: 'Women’s health and pregnancy check-ups with a lady doctor.', from: 2500, icon: 'female' },
    { name: 'Medical specialist', desc: 'Diabetes, blood pressure, thyroid and long-term follow-ups.', from: 2000, icon: 'heart' },
    { name: 'Laboratory tests', desc: 'Blood, urine and sugar tests with printed and WhatsApp reports.', from: 250, icon: 'flask' },
    { name: 'Home sample collection', desc: 'A trained person comes to your home to take the sample.', from: 300, icon: 'home' },
    { name: 'ECG, X-ray and ultrasound', desc: 'Basic diagnostics on site, read by a qualified doctor.', from: 800, icon: 'scan' },
    { name: 'Injections and dressing', desc: 'Drips, injections, BP and sugar checks, wound dressing.', from: 300, icon: 'drop' },
  ],

  // Sample doctors: replace with the clinic's real doctors. days: 0 = Sunday ... 6 = Saturday.
  // from / to are 24-hour times. fee is the consultation fee in PKR.
  doctors: [
    { name: 'Dr. Sana Malik', role: 'Family physician (GP)', days: [1, 2, 3, 4, 5, 6], from: '09:00', to: '14:00', fee: 1000, female: true },
    { name: 'Dr. Usman Tariq', role: 'General physician, evenings', days: [1, 2, 3, 4, 5, 6], from: '17:00', to: '22:00', fee: 1000 },
    { name: 'Dr. Hina Farooq', role: 'Gynaecologist', days: [1, 3, 5], from: '16:00', to: '19:00', fee: 2500, female: true },
    { name: 'Dr. Bilal Ahmed', role: 'Child specialist', days: [2, 4, 6], from: '18:00', to: '21:00', fee: 2000 },
    { name: 'Dr. Imran Qureshi', role: 'Medical specialist', days: [0, 3], from: '11:00', to: '15:00', fee: 2000 },
  ],

  // Lab tests. price in PKR, report = when the report is usually ready. popular: shown in the services price list.
  lab: {
    homeFee: 300, // home sample collection charge
    slots: ['7:30 am', '8:30 am', '9:30 am', '11:00 am', '1:00 pm', '4:00 pm', '6:00 pm'],
    tests: [
      { name: 'Complete blood count (CBC)', cat: 'Blood', price: 900, report: 'Same day, 4 hours', sample: 'Blood', popular: true },
      { name: 'Blood sugar, fasting', cat: 'Diabetes', price: 250, report: '1 hour', sample: 'Blood', fasting: true, popular: true },
      { name: 'Blood sugar, random', cat: 'Diabetes', price: 250, report: '1 hour', sample: 'Blood' },
      { name: 'HbA1c (3-month sugar)', cat: 'Diabetes', price: 1800, report: 'Same day', sample: 'Blood', popular: true },
      { name: 'Lipid profile (cholesterol)', cat: 'Heart', price: 2000, report: 'Same day', sample: 'Blood', fasting: true, popular: true },
      { name: 'Liver function tests (LFT)', cat: 'Liver and kidney', price: 1800, report: 'Same day', sample: 'Blood' },
      { name: 'Kidney function tests (RFT)', cat: 'Liver and kidney', price: 1600, report: 'Same day', sample: 'Blood' },
      { name: 'Serum electrolytes', cat: 'Liver and kidney', price: 1500, report: 'Same day', sample: 'Blood' },
      { name: 'Uric acid', cat: 'Liver and kidney', price: 600, report: 'Same day', sample: 'Blood' },
      { name: 'Thyroid (TSH)', cat: 'Hormones', price: 1500, report: 'Next day', sample: 'Blood', popular: true },
      { name: 'Vitamin D', cat: 'Hormones', price: 3500, report: 'Next day', sample: 'Blood', popular: true },
      { name: 'Vitamin B12', cat: 'Hormones', price: 2800, report: 'Next day', sample: 'Blood' },
      { name: 'Dengue NS1 antigen', cat: 'Fever', price: 2500, report: 'Same day, 3 hours', sample: 'Blood' },
      { name: 'Typhoid (Typhidot)', cat: 'Fever', price: 1200, report: 'Same day, 2 hours', sample: 'Blood' },
      { name: 'Malaria parasite (MP)', cat: 'Fever', price: 500, report: 'Same day, 2 hours', sample: 'Blood' },
      { name: 'CRP', cat: 'Fever', price: 1200, report: 'Same day', sample: 'Blood' },
      { name: 'ESR', cat: 'Blood', price: 400, report: 'Same day', sample: 'Blood' },
      { name: 'Hepatitis B (HBsAg)', cat: 'Screening', price: 900, report: 'Same day', sample: 'Blood' },
      { name: 'Hepatitis C (anti-HCV)', cat: 'Screening', price: 1000, report: 'Same day', sample: 'Blood' },
      { name: 'Urine complete examination', cat: 'Urine', price: 500, report: 'Same day, 2 hours', sample: 'Urine' },
      { name: 'Pregnancy test (urine)', cat: 'Urine', price: 400, report: '30 minutes', sample: 'Urine' },
      { name: 'ECG', cat: 'Diagnostics', price: 800, report: 'On the spot', sample: 'At the clinic' },
      { name: 'Chest X-ray', cat: 'Diagnostics', price: 1500, report: 'Same day', sample: 'At the clinic' },
      { name: 'Ultrasound, abdomen', cat: 'Diagnostics', price: 3000, report: 'On the spot', sample: 'At the clinic' },
    ],
  },

  about: [
    'Separate waiting area for women and families',
    'Lady doctor and female staff for women patients',
    'Clean, air-conditioned rooms with a generator backup',
    'Samples taken with new, sealed needles every time',
    'Printed report, and a copy on WhatsApp',
    'Wheelchair access on the ground floor',
  ],

  // Sample reviews: replace with real ones from Google or Facebook. rating is 1 to 5.
  reviews: [
    { name: 'Sample patient', rating: 5, text: 'Booked on WhatsApp in the morning and saw the doctor the same evening without a long wait.' },
    { name: 'Sample patient', rating: 5, text: 'They came home for my father’s blood sample at 8 am. The report was on my phone by afternoon.' },
    { name: 'Sample patient', rating: 4, text: 'The lady doctor was patient and explained everything. The waiting area is clean and quiet.' },
    { name: 'Sample patient', rating: 5, text: 'Prices for the tests were clear before we came. No surprises at the counter.' },
  ],
};
