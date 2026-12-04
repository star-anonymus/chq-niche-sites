// Every business detail lives here. Change this file and the whole site changes.
// The link can replace name, city and phone: ?name=Al+Noor+Dental&city=Multan&phone=03001234567
// For a general clinic: change name, tagline, kind, treatments, doctors, faq and photos below. Nothing else needs editing.
window.SITE = {
  name: 'Smile Care Dental Clinic',
  tagline: 'Calm, careful dental care, with the price explained before we start',
  kind: 'dental clinic',          // used in the page text: "dental clinic", "family clinic"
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
  closingTime: '8:00 pm',         // shown as "Open today till 8:00 pm"
  // Times a patient can request. The clinic confirms the final time on WhatsApp.
  slots: [
    { label: 'Morning', times: ['10:00 am', '10:30 am', '11:00 am', '11:30 am', '12:00 pm', '12:30 pm'] },
    { label: 'Evening', times: ['5:00 pm', '5:30 pm', '6:00 pm', '6:30 pm', '7:00 pm', '7:30 pm'] },
  ],
  // Shown in the hero proof row next to the star rating. Keep it true for the clinic.
  replyTime: 'Replies on WhatsApp within the hour',
  // Small trust strip under the hero buttons.
  trust: ['Price explained before treatment', 'Female dentist available', 'Walk-ins welcome'],
  // Three short notes beside the clinic photos.
  clinicNotes: [
    ['Clean, quiet rooms', 'Instruments are cleaned and sterilised between patients, and each chair is wiped down after every visit.'],
    ['A plan in plain words', 'The dentist shows you what they see, explains the options and the cost, and you decide.'],
    ['Comfortable waiting', 'A calm waiting area with seating for families. Tell reception if you are nervous: we will take it slowly.'],
  ],
  colors: { primary: '#0f6e6b', dark: '#0b3b3e', mint: '#9fe3c7' },
  // Photos: swap these for the clinic's own. Hotlinked from Unsplash (see CREDITS.md).
  photos: {
    hero: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09',
    reception: 'https://images.unsplash.com/photo-1629909614456-6b1c5c94cecc',
    room: 'https://images.unsplash.com/photo-1643660527071-52e37cf7c7ea',
    tools: 'https://images.unsplash.com/photo-1606811856475-5e6fcdc6e509',
    gloves: 'https://images.unsplash.com/photo-1771442873038-dda05b6ca447',
    consult: 'https://images.unsplash.com/photo-1777331903190-341a3dd0441b',
    smile: 'https://images.unsplash.com/photo-1489278353717-f64c6ee8a4d2',
  },
  // Short silent background videos from Pexels (free licence, hotlinked; see CREDITS.md).
  // sd is used on phones (under 768 px), hd on larger screens. Remove a line to show only the photo.
  videos: {
    hero: {
      sd: 'https://videos.pexels.com/video-files/6763242/6763242-sd_960_540_25fps.mp4',
      hd: 'https://videos.pexels.com/video-files/6763242/6763242-hd_1280_720_25fps.mp4',
    },
    prep: {
      sd: 'https://videos.pexels.com/video-files/5099642/5099642-sd_960_540_30fps.mp4',
      hd: 'https://videos.pexels.com/video-files/5099642/5099642-hd_1280_720_30fps.mp4',
    },
    // Hero playlist: the hero cross-fades through these clips (about 7 s each). Clip 1 is the hero clip above.
    heroPlaylist: [
      { sd: 'https://videos.pexels.com/video-files/6763242/6763242-sd_960_540_25fps.mp4', hd: 'https://videos.pexels.com/video-files/6763242/6763242-hd_1280_720_25fps.mp4' },   // treatment room
      { sd: 'https://videos.pexels.com/video-files/5356404/5356404-sd_960_540_25fps.mp4', hd: 'https://videos.pexels.com/video-files/5356404/5356404-hd_1280_720_25fps.mp4' },   // dentist and assistant at work
      { sd: 'https://videos.pexels.com/video-files/4489274/4489274-sd_960_540_25fps.mp4', hd: 'https://videos.pexels.com/video-files/4489274/4489274-hd_1920_1080_25fps.mp4' }, // smile check
      { sd: 'https://videos.pexels.com/video-files/5099635/5099635-sd_960_540_30fps.mp4', hd: 'https://videos.pexels.com/video-files/5099635/5099635-hd_1280_720_30fps.mp4' },   // sterilised instruments unpacked
    ],
    // Videos inside page sections (start when scrolled to, pause when scrolled away). Remove one to show only its photo.
    sections: {
      clinic: { sd: 'https://videos.pexels.com/video-files/4488843/4488843-sd_960_540_25fps.mp4', hd: 'https://videos.pexels.com/video-files/4488843/4488843-hd_1920_1080_25fps.mp4' },  // "Inside the clinic": clean instruments on a tray
      doctors: { sd: 'https://videos.pexels.com/video-files/5892117/5892117-sd_960_540_30fps.mp4', hd: 'https://videos.pexels.com/video-files/5892117/5892117-hd_1280_720_30fps.mp4' }, // "Our doctors": dentist with a patient
    },
  },
  treatments: [
    { name: 'Checkup and consultation', from: 1000, time: '20 to 30 min', text: 'The dentist looks at your teeth and gums, asks about your pain or worries, and explains what is needed and what it may cost.' },
    { name: 'Scaling and polishing', from: 3000, time: '30 to 45 min', text: 'Hardened plaque and stains are cleaned off your teeth. It helps with bad breath and bleeding gums.' },
    { name: 'Filling', from: 2500, time: '30 to 60 min', text: 'A cavity is cleaned out and filled with tooth-coloured material so the tooth can be used normally again.' },
    { name: 'Root canal treatment', from: 12000, time: '2 or more visits', text: 'When the inside of a tooth is infected, the dentist cleans it and seals it to try to save the tooth.' },
    { name: 'Braces', from: 60000, time: 'Many months', text: 'Braces slowly move crooked teeth into a better position. The dentist will check first whether they suit you.' },
    { name: 'Teeth whitening', from: 15000, time: 'About 1 hour', text: 'Makes teeth lighter by a few shades. Results differ from person to person and do not last forever.' },
    { name: 'Tooth extraction', from: 2000, time: '30 to 45 min', text: 'Removal of a tooth that cannot be saved. The area is numbed first. Wisdom tooth removal costs more.' },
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
    ['Can children be treated here?', 'Yes. Bring your child for a checkup from around the age of two or three. A parent stays in the room throughout.'],
  ],
  reviews: [
    ['Sample patient', 'Checkup', 'The dentist explained everything before starting and showed me the price first.'],
    ['Sample patient', 'Scaling and polishing', 'Clean clinic and I did not wait long. The staff answered all my questions.'],
    ['Sample patient', 'Root canal treatment', 'I came with a toothache and was given a clear plan for the next visits.'],
    ['Sample patient', 'Filling', 'My mother was nervous. They were patient with her and went slowly.'],
  ],
  social: { facebook: '#', instagram: '#' },
};
