// Every business detail lives here. Change this file and the whole site changes.
// The link can replace name, city and phone: ?name=Al+Noor+Guest+House&city=Lahore&phone=03001234567
// The address is written WITHOUT the city: the page adds the city (from the link or from `city` below).
// Prices are PKR. unit: 'night' (per room per night), 'head' (per guest), 'event' (one price for the event),
// 'person' (per traveller). price: 0 means "ask for today's price".
// Photos: Unsplash URLs (see CREDITS.md). To use your own photos, replace a URL with your own image link.
window.SITE = {
  name: 'Noor Grand Hospitality',
  // What kind of business this is, in a few words. Shown in the hero and the page title.
  // e.g. 'Hotel and guest house', 'Banquet hall and marquee', 'Travel and Umrah agency'
  kind: 'Hotel, banquet halls and travel desk',
  tagline: 'Rooms to stay, halls to celebrate, journeys to remember',
  promise: 'Clean family rooms, wedding halls with in-house catering, and tours or Umrah packages planned end to end. Send your dates on WhatsApp and get a clear quote.',
  city: 'Karachi',
  address: 'Plot 12, Main Boulevard, near the city centre',
  phone: '03001234567',
  whatsapp: '923001234567',
  email: 'hello@example.com',
  hours: [
    ['Front desk', 'Open 24 hours'],
    ['Hall bookings', 'Daily, 11:00 am to 10:00 pm'],
    ['Travel desk', 'Monday to Saturday, 10:00 am to 7:00 pm'],
  ],
  // Short facts under the hero buttons.
  trust: ['Front desk open 24 hours', 'Family friendly', 'Halls for 150 to 1,000 guests'],
  // Turn a tab off (false) if you do not offer it. The booking form follows.
  show: { rooms: true, halls: true, packages: true },
  colors: { primary: '#C9A55C', dark: '#0D1A33', light: '#F4F2EE' },
  images: {
    // The three arches at the top: a room, an event, a journey.
    arch1: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1000&q=70&auto=format&fit=crop',
    arch1Alt: 'A hotel bedroom with a wooden bed and a garden view',
    arch2: 'https://images.unsplash.com/photo-1745573673583-a51f665ae48e?w=1000&q=70&auto=format&fit=crop',
    arch2Alt: 'A wedding stage decorated with red and white roses and a gold sofa',
    arch3: 'https://images.unsplash.com/photo-1602147557719-1d65f9e58a24?w=1000&q=70&auto=format&fit=crop',
    arch3Alt: 'A lake with a wooden house and mountains reflected in the water',
    booking: 'https://images.unsplash.com/photo-1573052905904-34ad8c27f0cc?w=1600&q=70&auto=format&fit=crop',
  },
  // Background videos from Pexels (free licence, hotlinked, credits in CREDITS.md). sd plays on phones,
  // hd on bigger screens; poster shows until the video plays (and instead of it with reduced motion or
  // data saver). Delete a video (or set it to null) and only the photo shows.
  // A hotel or guest house can put this room clip in the hero instead of the wedding hall (Alex Kad on Pexels):
  //   sd: 'https://videos.pexels.com/video-files/11051002/11051002-sd_960_540_30fps.mp4',
  //   hd: 'https://videos.pexels.com/video-files/11051002/11051002-hd_1920_1080_60fps.mp4',
  //   poster: 'https://images.unsplash.com/photo-1631049552057-403cdb8f0658?w=1000&q=70&auto=format&fit=crop',
  videos: {
    hero: {
      sd: 'https://videos.pexels.com/video-files/11918022/11918022-sd_960_540_25fps.mp4',
      hd: 'https://videos.pexels.com/video-files/11918022/11918022-hd_1920_1080_50fps.mp4',
      poster: 'https://images.unsplash.com/photo-1791791759125-921a90203790?w=1000&q=70&auto=format&fit=crop',
      posterAlt: 'A banquet hall with crystal chandeliers and rows of sofas',
    },
    // Behind the tours and Umrah strip: Saif ul Malook lake.
    tours: {
      sd: 'https://videos.pexels.com/video-files/8898104/8898104-sd_960_540_25fps.mp4',
      hd: 'https://videos.pexels.com/video-files/8898104/8898104-hd_1920_1080_25fps.mp4',
      poster: 'https://images.unsplash.com/photo-1709634483655-c0384d8a100f?w=1000&q=70&auto=format&fit=crop',
    },
    // Hero playlist (video-kit.js): these clips take turns in the hero, cross-fading every 7-8 seconds.
    // The first one is the hero clip above. Delete lines to show fewer; one clip (or none) and the hero stays still.
    heroPlaylist: [
      { sd: 'https://videos.pexels.com/video-files/11918022/11918022-sd_960_540_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/11918022/11918022-hd_1920_1080_50fps.mp4' },  // decorated wedding hall
      { sd: 'https://videos.pexels.com/video-files/19403230/19403230-sd_960_540_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/19403230/19403230-hd_1280_720_25fps.mp4' },   // hotel room
      { sd: 'https://videos.pexels.com/video-files/19150353/19150353-sd_960_540_30fps.mp4',
        hd: 'https://videos.pexels.com/video-files/19150353/19150353-hd_1280_720_60fps.mp4' },   // Hunza valley in autumn
      { sd: 'https://videos.pexels.com/video-files/29693438/12769987_960_540_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/29693438/12769988_1280_720_25fps.mp4' },      // mosque dome and minaret at dusk
    ],
    // Videos inside sections (video-kit.js loads each one only when it comes near the screen).
    // The section's own photo stays underneath and shows instead with reduced motion or data saver.
    sections: {
      // Behind the booking form (under the dark shade).
      booking: { sd: 'https://videos.pexels.com/video-files/5378937/5378937-sd_960_506_25fps.mp4',
                 hd: 'https://videos.pexels.com/video-files/5378937/5378937-hd_2048_1080_25fps.mp4' },   // front-desk bell
      // In the big first tile of the gallery (the lobby photo).
      gallery: { sd: 'https://videos.pexels.com/video-files/855139/855139-sd_960_540_30fps.mp4',
                 hd: 'https://videos.pexels.com/video-files/855139/855139-hd_1920_1080_30fps.mp4' },     // hotel lounge with chandeliers
    },
  },
  // Feature 1: rooms, halls and packages. capacity = guests per room / per hall / per group.
  // minGuests (halls): the smallest booking you take, the estimate never goes below it.
  rooms: [
    { id: 'r1', name: 'Deluxe double room', price: 14000, unit: 'night', capacity: 2,
      features: ['Queen bed', 'Breakfast for two', 'Wi-Fi and smart TV'],
      img: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1000&q=70&auto=format&fit=crop', alt: 'A made bed with white linen and soft pillows' },
    { id: 'r2', name: 'Executive room', price: 18500, unit: 'night', capacity: 2,
      features: ['King bed and work desk', 'Breakfast for two', 'Sitting area'],
      img: 'https://images.unsplash.com/photo-1631049552057-403cdb8f0658?w=1000&q=70&auto=format&fit=crop', alt: 'A bright hotel room with a large bed, sofa and wide windows' },
    { id: 'r3', name: 'Family suite', price: 28000, unit: 'night', capacity: 5,
      features: ['Two rooms with lounge', 'Breakfast for the family', 'Extra mattress on request'],
      img: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1000&q=70&auto=format&fit=crop', alt: 'A spacious suite with a wooden bed and a lounge by large windows' },
  ],
  halls: [
    { id: 'h1', name: 'Grand banquet hall', price: 2800, unit: 'head', capacity: 600, minGuests: 150,
      features: ['Two-dish menu with naan, salad and dessert', 'Stage, sound and lighting', 'Separate family seating'],
      img: 'https://images.unsplash.com/photo-1791791759125-921a90203790?w=1000&q=70&auto=format&fit=crop', alt: 'A banquet hall with crystal chandeliers and rows of sofas' },
    { id: 'h2', name: 'Lawn marquee', price: 2300, unit: 'head', capacity: 1000, minGuests: 300,
      features: ['Covered marquee with lighting', 'Valet parking', 'Generator backup'],
      img: 'https://images.unsplash.com/photo-1780900589725-ee4943662391?w=1000&q=70&auto=format&fit=crop', alt: 'Inside a marquee with draped ceilings, warm lights and white blossoms' },
    { id: 'h3', name: 'Stage and decor package', price: 150000, unit: 'event', capacity: 0,
      features: ['Fresh flower stage', 'Entry walkway and lights', 'Bridal room on the day'],
      img: 'https://images.unsplash.com/photo-1745573674471-e057af420757?w=1000&q=70&auto=format&fit=crop', alt: 'A wedding stage with a gold sofa framed by roses and white drapes' },
  ],
  packages: [
    { id: 'p1', name: 'Umrah package, 15 days', price: 345000, unit: 'person', capacity: 0,
      features: ['Visa, return air ticket', 'Hotels in Makkah and Madinah', 'Ziyarat and transport'],
      img: 'https://images.unsplash.com/photo-1580418827493-f2b22c0a76cb?w=1000&q=70&auto=format&fit=crop', alt: 'Pilgrims around the Kaaba with the clock tower behind' },
    { id: 'p2', name: 'Hunza family tour, 5 days', price: 65000, unit: 'person', capacity: 0,
      features: ['Travel by coaster with driver', 'Hotels and breakfast', 'Attabad Lake and Karimabad'],
      img: 'https://images.unsplash.com/photo-1514558427911-8e293bebf18c?w=1000&q=70&auto=format&fit=crop', alt: 'A turquoise river winding through a mountain valley' },
    { id: 'p3', name: 'Air tickets and visas', price: 0, unit: 'person', capacity: 0,
      features: ['Domestic and international', 'Visit visa help', 'Group bookings'],
      img: 'https://images.unsplash.com/photo-1639598003276-8a70fcaaad6c?w=1000&q=70&auto=format&fit=crop', alt: 'Three blue suitcases standing together' },
  ],
  // Feature 3: the tours and Umrah strip. from = starting price per person.
  tours: [
    { name: 'Umrah', days: '15 to 21 days', from: 345000,
      img: 'https://images.unsplash.com/photo-1565019001609-0e34a6a22189?w=800&q=70&auto=format&fit=crop', alt: 'The Kaaba in Makkah surrounded by pilgrims' },
    { name: 'Hunza and Attabad', days: '5 days', from: 65000,
      img: 'https://images.unsplash.com/photo-1612128952123-88ed13410495?w=800&q=70&auto=format&fit=crop', alt: 'Boats on a blue mountain lake' },
    { name: 'Skardu and Shangrila', days: '6 days', from: 78000,
      img: 'https://images.unsplash.com/photo-1679951124125-50cc4029d727?w=800&q=70&auto=format&fit=crop', alt: 'A calm lake surrounded by mountains and trees' },
    { name: 'Naran and Kaghan', days: '4 days', from: 42000,
      img: 'https://images.unsplash.com/photo-1709634483655-c0384d8a100f?w=800&q=70&auto=format&fit=crop', alt: 'A lake with boats below snow-covered mountains' },
    { name: 'Swat and Kalam', days: '4 days', from: 45000,
      img: 'https://images.unsplash.com/photo-1592875146220-b769961ebe54?w=800&q=70&auto=format&fit=crop', alt: 'Snow-covered peaks under a cloudy sky' },
  ],
  // icon: wifi, desk, family, car, power, prayer, food, stage, plane, shield
  amenities: [
    { icon: 'desk', text: 'Front desk open 24 hours' },
    { icon: 'wifi', text: 'Free Wi-Fi in rooms and lobby' },
    { icon: 'family', text: 'Family rooms and separate seating' },
    { icon: 'prayer', text: 'Prayer area' },
    { icon: 'power', text: 'Generator backup' },
    { icon: 'car', text: 'Parking and airport pick-up' },
    { icon: 'food', text: 'In-house kitchen and catering' },
    { icon: 'plane', text: 'Tickets, visas and tours' },
  ],
  gallery: [
    { img: 'https://images.unsplash.com/photo-1573052905904-34ad8c27f0cc?w=1000&q=70&auto=format&fit=crop', alt: 'A lobby with armchairs, a patterned carpet and an arched doorway', label: 'Lobby' },
    { img: 'https://images.unsplash.com/photo-1745573673786-d462f0ac2690?w=1000&q=70&auto=format&fit=crop', alt: 'A decorated wedding stage with flowers and drapes', label: 'Wedding stage' },
    { img: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1000&q=70&auto=format&fit=crop', alt: 'A hotel bedroom with a wooden bed and teal pillows', label: 'Rooms' },
    { img: 'https://images.unsplash.com/photo-1791791759125-921a90203790?w=1000&q=70&auto=format&fit=crop', alt: 'A banquet hall with a carved ceiling and chandeliers', label: 'Banquet hall' },
    { img: 'https://images.unsplash.com/photo-1514558427911-8e293bebf18c?w=1000&q=70&auto=format&fit=crop', alt: 'A river valley in the northern mountains', label: 'Northern tours' },
    { img: 'https://images.unsplash.com/photo-1502301197179-65228ab57f78?w=1000&q=70&auto=format&fit=crop', alt: 'An open suitcase with a hat and travel things', label: 'Travel desk' },
  ],
  reviews: [
    { who: 'Sample guest, family stay', stars: 5, text: 'The room was clean, the staff were polite and breakfast came on time every morning.' },
    { who: 'Sample client, walima booking', stars: 5, text: 'Food was served hot for every table and the stage looked exactly like the photo we picked.' },
    { who: 'Sample traveller, Umrah group', stars: 5, text: 'Visa, tickets and hotels were all confirmed in writing before we paid the balance.' },
    { who: 'Sample guest, business trip', stars: 4, text: 'Quiet room, good Wi-Fi and the airport pick-up was waiting when we landed.' },
  ],
  social: { facebook: '#', instagram: '#' },
};
