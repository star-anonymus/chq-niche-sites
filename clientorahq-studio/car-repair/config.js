// Every business detail lives here. Change this file and the whole site changes.
// The link can replace name, city and phone: ?name=Al+Noor+Motors&city=Islamabad&phone=03001234567
window.SITE = {
  name: 'Rawal Auto Care',
  tagline: 'Honest car repair, servicing and denting & painting',
  city: 'Rawalpindi',
  address: 'Workshop 12, Service Road, Rawalpindi',
  phone: '03001234567',
  whatsapp: '923001234567',
  email: 'hello@example.com',
  hours: [
    ['Monday to Saturday', '9:00 am to 7:00 pm'],
    ['Sunday', 'Closed'],
  ],
  colors: { primary: '#e8590c', dark: '#12161c', light: '#f4f5f7' },
  // "Starting from" prices in PKR. Final price depends on the car; we confirm after inspection.
  services: [
    { id: 'Oil change', name: 'Oil change', note: 'Engine oil and oil filter, with a free top-up check of other fluids.', from: 4500, icon: 'oil' },
    { id: 'Engine tuning', name: 'Engine tuning', note: 'Spark plugs, throttle body clean, idle and fuel mix check.', from: 6500, icon: 'engine' },
    { id: 'Brake service', name: 'Brake service', note: 'Pads checked, discs cleaned, brake fluid level and pedal feel.', from: 3500, icon: 'brake' },
    { id: 'AC gas and service', name: 'AC gas and service', note: 'Gas refill, leak check, cooling test and cabin filter look.', from: 5000, icon: 'ac' },
    { id: 'Denting and painting', name: 'Denting and painting', note: 'Priced per panel. We match the colour code of your car.', from: 8000, unit: 'per panel', icon: 'paint' },
    { id: 'Computer scanning', name: 'Computer scanning', note: 'Reads fault codes and warning lights, with a printed report.', from: 2000, icon: 'scan' },
  ],
  makes: ['Suzuki', 'Toyota', 'Honda', 'KIA', 'Other'],
  // Maintenance reminder: kilometres between oil changes.
  oilIntervalKm: 5000,
  promises: [
    { title: 'Genuine parts on request', text: 'Ask for genuine parts and we will source them and show you the box and bill.' },
    { title: 'Old parts shown to you', text: 'Anything we replace is handed back or shown to you before it goes in the bin.' },
    { title: 'Price before work', text: 'We tell you the estimate first and call you before adding any extra job.' },
    { title: 'Pickup and drop', text: 'Cannot come in? Book pickup and drop and we collect and return the car.' },
  ],
  reviews: [
    { name: 'Sample customer, Suzuki Cultus', text: 'They showed me the old brake pads and explained why they needed changing. No surprise charges.' },
    { name: 'Sample customer, Toyota Corolla', text: 'AC was warm every summer. Leak was found and fixed, cooling is good now.' },
    { name: 'Sample customer, Honda City', text: 'Door dent and paint matched the original colour. Car came back on the day promised.' },
  ],
  social: { facebook: '#', instagram: '#' },
};
