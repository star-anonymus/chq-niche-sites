// Every business detail lives here. Change this file and the whole site changes.
// The link can replace name, city and phone: ?name=Al+Noor+Estate&city=Islamabad&phone=03001234567
// Sale prices are in PKR lakh (100 lakh = 1 crore). Rent prices are PKR per month.
window.SITE = {
  name: 'Margalla Property Advisors',
  tagline: 'Plots, houses and apartments to buy, sell or rent',
  city: 'Islamabad',
  address: 'Office 4, First Floor, Commercial Market, Islamabad',
  phone: '03001234567',
  whatsapp: '923001234567',
  email: 'hello@example.com',
  hours: [
    ['Monday to Saturday', '10:00 am to 8:00 pm'],
    ['Sunday', 'By appointment'],
  ],
  colors: { primary: '#b8863a', dark: '#0e3b32', light: '#f7f3ea' },
  societies: [
    { name: 'Bahria Town', note: 'Phases 1 to 8, Rawalpindi and Islamabad' },
    { name: 'DHA', note: 'Phases 1 to 5, Islamabad and Rawalpindi' },
    { name: 'Gulberg', note: 'Gulberg Greens and Gulberg Residencia' },
    { name: 'Bahria Enclave', note: 'Sectors A to N, Islamabad' },
  ],
  listings: [
    { id: 'p1', name: '10 marla house, Bahria Town Phase 7', mode: 'buy', type: 'House', society: 'Bahria Town', size: 10, unit: 'marla', price: 420, beds: 4, baths: 4 },
    { id: 'p2', name: '1 kanal plot, DHA Phase 2', mode: 'buy', type: 'Plot', society: 'DHA', size: 1, unit: 'kanal', price: 560 },
    { id: 'p3', name: '5 marla house, Gulberg Greens', mode: 'buy', type: 'House', society: 'Gulberg', size: 5, unit: 'marla', price: 215, beds: 3, baths: 3 },
    { id: 'p4', name: '2 bed apartment, Bahria Enclave', mode: 'rent', type: 'Apartment', society: 'Bahria Enclave', size: 1100, unit: 'sq ft', price: 55000, beds: 2, baths: 2 },
    { id: 'p5', name: '1 kanal house, DHA Phase 1', mode: 'rent', type: 'House', society: 'DHA', size: 1, unit: 'kanal', price: 250000, beds: 5, baths: 5 },
    { id: 'p6', name: '8 marla plot, Bahria Town Phase 8', mode: 'buy', type: 'Plot', society: 'Bahria Town', size: 8, unit: 'marla', price: 135 },
  ],
  steps: [
    ['Tell us what you need', 'Send a WhatsApp message with the society, size and budget.'],
    ['We shortlist', 'We share matching properties with details and a viewing time.'],
    ['Visit and check papers', 'See the property and go through the documents with you before any decision.'],
    ['Agree and close', 'We help both sides agree and arrange the paperwork with the usual authorities.'],
  ],
  reviews: [
    { who: 'Sample customer, Bahria Town', text: 'Quick replies on WhatsApp and clear details before the visit.' },
    { who: 'Sample customer, DHA', text: 'They explained the file and transfer steps in simple words.' },
    { who: 'Sample customer, Gulberg', text: 'Found a rental that matched my budget in two visits.' },
  ],
  social: { facebook: '#', instagram: '#' },
};
