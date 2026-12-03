// Every business detail lives here. Change this file and the whole site changes.
// The link can replace name, city and phone: ?name=Al+Noor+Dental&city=Multan&phone=03001234567
// For a general clinic: change name, tagline, treatments, doctors and faq below. Nothing else needs editing.
window.SITE = {
  name: 'Smile Care Dental Clinic',
  tagline: 'Gentle, clear and affordable dental care',
  kind: 'dental clinic',          // used in the page text: "dental clinic", "clinic"
  city: 'Rawalpindi',
  address: 'Shop 12, Main Bazaar Road, Satellite Town, Rawalpindi',
  phone: '03001234567',
  whatsapp: '923001234567',
  email: 'hello@example.com',
  hours: [
    ['Monday to Saturday', '10:00 am to 8:00 pm'],
    ['Sunday', 'Closed'],
  ],
  closedDays: [0],                // 0 = Sunday ... 6 = Saturday: days the clinic is closed (not offered in booking)
  slots: [
    ['Morning', '10:00 am to 1:00 pm'],
    ['Evening', '5:00 pm to 8:00 pm'],
  ],
  colors: { primary: '#0f8f87', dark: '#0b2a33', light: '#eef8f7' },
  treatments: [
    { name: 'Checkup and consultation', from: 1000, text: 'The dentist looks at your teeth and gums, asks about your pain or worries, and explains what is needed and what it may cost.' },
    { name: 'Scaling and polishing', from: 3000, text: 'Hardened plaque and stains are cleaned off your teeth. It helps with bad breath and bleeding gums.' },
    { name: 'Filling', from: 2500, text: 'A cavity is cleaned out and filled with tooth-coloured material so the tooth can be used normally again.' },
    { name: 'Root canal treatment', from: 12000, text: 'When the inside of a tooth is infected, the dentist cleans it and seals it to try to save the tooth. Often needs more than one visit.' },
    { name: 'Braces', from: 60000, text: 'Braces slowly move crooked teeth into a better position. Treatment usually takes many months. The dentist will check if they suit you.' },
    { name: 'Teeth whitening', from: 15000, text: 'A professional cleaning that makes teeth lighter by a few shades. Results differ from person to person and do not last forever.' },
    { name: 'Tooth extraction', from: 2000, text: 'Removal of a tooth that cannot be saved. The area is numbed first. Wisdom tooth removal costs more.' },
  ],
  treatmentNote: 'Prices are "starting from" and depend on your tooth and the dentist\'s examination. You get the exact price before any treatment starts.',
  doctors: [
    { name: 'Dr. Ayesha Khan', role: 'Dentist', qualification: 'BDS (sample qualification: replace with the real one)', timings: 'Mon to Sat, 10:00 am to 2:00 pm' },
    { name: 'Dr. Hamza Malik', role: 'Dentist', qualification: 'BDS, RDS (sample qualification: replace with the real one)', timings: 'Mon to Sat, 5:00 pm to 8:00 pm' },
  ],
  faq: [
    ['Will it hurt?', 'Most treatments are done after numbing the area, so you should feel pressure but little pain. Everyone is different, so tell the dentist if you feel any discomfort and they will stop and help. You may feel some soreness for a day or two afterwards.'],
    ['How long does a visit take?', 'A checkup takes about 20 to 30 minutes. A cleaning or filling is usually 30 to 60 minutes. Root canal treatment and braces need several visits. The dentist will tell you the plan after examining you.'],
    ['How do I pay?', 'You can pay in cash or by bank transfer after each visit. For longer treatments, ask the clinic whether the payment can be split over visits. The price is explained before work starts.'],
    ['Do I need a booking?', 'Booking helps us keep your time, but you can also walk in. If you are in pain, message us and we will try to fit you in the same day.'],
  ],
  reviews: [
    ['Sample patient', 'The dentist explained everything before starting and showed me the price first.'],
    ['Sample patient', 'Clean clinic and I did not wait long. The staff answered all my questions.'],
    ['Sample patient', 'I came with a toothache and was given a clear plan for the next visits.'],
  ],
  social: { facebook: '#', instagram: '#' },
};
