// Every business detail lives here. Change this file and the whole site changes.
// The link can replace name, city and phone: ?name=Al+Noor+Salon&city=Islamabad&phone=03001234567
window.SITE = {
  name: 'Rose Petal Beauty Salon',
  tagline: 'Ladies hair, skin and bridal makeup in a private, female-only salon',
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
  colors: { primary: '#b83a64', dark: '#2a1020', light: '#fdf4f6' },
  social: { facebook: '#', instagram: '#' },
  slots: ['11:00 am to 1:00 pm', '1:00 pm to 3:00 pm', '3:00 pm to 5:00 pm', '5:00 pm to 8:00 pm', 'Bridal: early morning (call to confirm)'],
  // Service menu: tabs with PKR prices
  menu: [
    { id: 'hair', title: 'Hair', items: [
      ['Haircut and blow dry', 1500, 'Wash included'],
      ['Trim and set', 1000, ''],
      ['Hair colour (full)', 6000, 'Price depends on length'],
      ['Highlights', 8000, 'Per session'],
      ['Hair spa treatment', 3000, 'Deep conditioning and massage'],
      ['Keratin smoothing', 12000, 'Price depends on length'],
    ] },
    { id: 'skin', title: 'Skin & facials', items: [
      ['Classic facial', 2500, ''],
      ['Whitening glow facial', 4000, ''],
      ['Deep cleansing facial', 3500, 'For oily and acne-prone skin'],
      ['Hydra facial', 6500, ''],
      ['Threading (eyebrows and upper lip)', 300, ''],
      ['Manicure and pedicure combo', 3000, 'See the Nails tab'],
    ] },
    { id: 'makeup', title: 'Makeup & bridal', items: [
      ['Party makeup', 5000, 'With hair styling'],
      ['Engagement makeup', 12000, ''],
      ['Mehndi day makeup', 15000, ''],
      ['Bridal makeup (Barat)', 30000, 'Includes trial'],
      ['Bridal makeup (Walima)', 20000, ''],
      ['Saree or dupatta setting', 1000, ''],
    ] },
    { id: 'nails', title: 'Nails & waxing', items: [
      ['Manicure', 1200, ''],
      ['Pedicure', 1800, ''],
      ['Gel polish', 2000, ''],
      ['Full arms and legs wax', 2500, ''],
      ['Underarms wax', 400, ''],
      ['Full body wax', 5500, ''],
    ] },
  ],
  // Bridal and party packages
  packages: [
    { name: 'Engagement Package', price: 22000, tag: 'For the ring ceremony', includes: [
      'Engagement makeup', 'Hair styling', 'Dupatta setting', 'Manicure and pedicure', 'Skin prep facial the day before',
    ] },
    { name: 'Mehndi Package', price: 28000, tag: 'Most booked for events', featured: true, includes: [
      'Mehndi day makeup', 'Hair styling', 'Dupatta setting', 'Threading and touch-up kit', 'Manicure and pedicure',
    ] },
    { name: 'Barat Package', price: 55000, tag: 'The full bridal day', includes: [
      'Bridal makeup with trial', 'Bridal hair styling', 'Hair spa the week before', 'Whitening glow facial', 'Waxing, manicure and pedicure', 'Lehenga and dupatta setting',
    ] },
  ],
  promises: [
    ['Private rooms', 'Every chair is behind a curtain or door. Nobody sees you without your hijab or dupatta unless you want it.'],
    ['Female staff only', 'Our team and our guests are women. No male staff and no male visitors inside.'],
    ['Clean tools, every time', 'Combs, brushes and tools are cleaned between guests and we use fresh disposable items for waxing and nails.'],
    ['No surprise charges', 'We tell you the price before we start and write it down for bridal bookings.'],
  ],
  reviews: [
    ['Sample review: replace with a real one', 'Booked the Mehndi package for my sister. Everything was done on time and the room was private.', 'Sample customer, Rawalpindi'],
    ['Sample review: replace with a real one', 'The facial was gentle and she explained what products she was using. Prices were as quoted.', 'Sample customer, Islamabad'],
    ['Sample review: replace with a real one', 'Did a trial before my Barat day so I knew the look in advance. No stress on the day.', 'Sample customer, Rawalpindi'],
  ],
};
