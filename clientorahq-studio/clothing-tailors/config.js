// Every business detail lives here. Change this file and the whole site changes.
// The link can replace name, city and phone: ?name=Al+Noor+Boutique&city=Islamabad&phone=03001234567
window.SITE = {
  name: 'Gul Rang Boutique & Tailors',
  tagline: 'Ready-to-wear and custom stitching for ladies, gents and brides',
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
  eidNote: 'Eid rush: stitching takes 3 to 5 extra days. Book early; urgent orders may not be possible in the last week.',
  colors: { primary: '#8a1f4b', dark: '#2a0f1d', light: '#fbf5ee' },
  social: { facebook: '#', instagram: '#' },

  // Ready-to-wear catalogue. pattern: stripe | dots | check | floral | border | zigzag | plain
  items: [
    { name: 'Lawn Printed 3-Piece', cat: 'Ladies', price: 4800, pattern: 'floral', c1: '#e9b44c', c2: '#8a1f4b' },
    { name: 'Chikankari Kurti', cat: 'Ladies', price: 3200, pattern: 'dots', c1: '#f4efe6', c2: '#5b7f6a' },
    { name: 'Embroidered Chiffon Suit', cat: 'Ladies', price: 9500, pattern: 'border', c1: '#2f4b7c', c2: '#e9b44c' },
    { name: 'Wash & Wear Shalwar Kameez', cat: 'Gents', price: 3900, pattern: 'stripe', c1: '#e8e4da', c2: '#b9b2a0' },
    { name: 'Cotton Kurta Pajama', cat: 'Gents', price: 3400, pattern: 'check', c1: '#3d5a80', c2: '#98c1d9' },
    { name: 'Bridal Lehenga (ready sample)', cat: 'Bridal', price: 68000, pattern: 'border', c1: '#a3122f', c2: '#f0c35b' },
    { name: 'Walima Maxi Gown', cat: 'Bridal', price: 42000, pattern: 'zigzag', c1: '#d9a7a0', c2: '#fbf0e6' },
    { name: 'Kids Eid Frock', cat: 'Kids', price: 2800, pattern: 'dots', c1: '#f08a5d', c2: '#fff1d6' },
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
    { who: 'Customer, Saddar', text: 'Fitting was perfect and the suit was ready on the day promised.' },
    { who: 'Customer, Satellite Town', text: 'They matched the embroidery I showed on my phone. Clean finishing.' },
    { who: 'Customer, Westridge', text: 'Easy to order on WhatsApp and the shalwar kameez fitted well.' },
  ],
};
