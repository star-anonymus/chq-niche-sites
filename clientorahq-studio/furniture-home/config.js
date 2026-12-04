// Every business detail lives here. Change this file and the whole site changes.
// The link can replace name, city and phone: ?name=Al+Noor+Furniture&city=Lahore&phone=03001234567
window.SITE = {
  name: 'Walnut & Stone Home Centre',
  // What the shop sells, in a few words. Shown in the hero and the page title ("... in Karachi").
  kind: 'Furniture, interiors and home finishing',
  promise: 'Furniture, tiles, sanitary, paint and hardware for the whole house, chosen with you and delivered to your door.',
  city: 'Karachi',
  // Street address WITHOUT the city: the page adds the city itself.
  address: 'Shop 12, Main Boulevard, near the furniture market',
  phone: '03001234567',
  whatsapp: '923001234567',
  email: 'hello@walnutstone.example',
  hours: [
    ['Saturday to Thursday', '11:00 am to 9:00 pm'],
    ['Friday', '3:00 pm to 9:00 pm'],
  ],
  // Short facts shown under the hero buttons. Keep them true for the shop.
  trust: ['Free site visit for measuring', 'Delivery across the city', 'Prices in writing on WhatsApp'],
  // dark: walnut base; accent: brass; light: stone page.
  colors: { dark: '#2E211A', accent: '#B4894A', light: '#ECE9E3' },

  // Photos. Swap any URL for the shop's own photo. Unsplash links get size settings added by script.js.
  images: {
    hero: { src: 'https://images.unsplash.com/photo-1774200981075-a728eaaa3824', alt: 'Living room with a wooden coffee table, cream sofa and warm wood panelling' },
    living: { src: 'https://images.unsplash.com/photo-1763827513396-5917fc6c84f3', alt: 'Living room with a green sofa and a wooden chest' },
    marble: { src: 'https://images.unsplash.com/photo-1782805153016-c2b9f4f02c11', alt: 'Bathroom with marble wall tiles, two basins and a brass towel rail' },
    swatches: { src: 'https://images.unsplash.com/photo-1716471330475-f0669db8947a', alt: 'Fan of paint colour cards' },
    tiling: { src: 'https://images.unsplash.com/photo-1782805180061-3d131e792074', alt: 'Bathroom with green wall tiles, a grey vanity and a brass tap' },
  },

  // Silent looping videos from Pexels (free licence, hotlinked; see CREDITS.md). sd plays on phones, hd on
  // wider screens. Remove a block (or leave sd and hd empty) to show the photo only.
  videos: {
    hero: {
      sd: 'https://videos.pexels.com/video-files/18366463/18366463-sd_960_540_30fps.mp4',
      hd: 'https://videos.pexels.com/video-files/18366463/18366463-hd_1280_720_30fps.mp4',
    },
    // Upright clip for the tall photo in "Why buy here".
    sofa: {
      sd: 'https://videos.pexels.com/video-files/5824193/5824193-sd_360_640_24fps.mp4',
      hd: 'https://videos.pexels.com/video-files/5824193/5824193-hd_720_1280_24fps.mp4',
    },
    // Hero clips that take turns (video-kit.js cross-fades every 7-8 s). Clip 1 is the hero clip above.
    heroPlaylist: [
      { sd: 'https://videos.pexels.com/video-files/18366463/18366463-sd_960_540_30fps.mp4',
        hd: 'https://videos.pexels.com/video-files/18366463/18366463-hd_1280_720_30fps.mp4' }, // craftsman sanding wood
      { sd: 'https://videos.pexels.com/video-files/34955003/14807003_960_540_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/34955003/14807005_1280_720_25fps.mp4' }, // styled living room
      { sd: 'https://videos.pexels.com/video-files/4729560/4729560-sd_640_360_30fps.mp4',
        hd: 'https://videos.pexels.com/video-files/4729560/4729560-hd_1280_720_60fps.mp4' }, // floor tiles being laid
      { sd: 'https://videos.pexels.com/video-files/9823147/9823147-sd_640_360_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/9823147/9823147-hd_1280_720_25fps.mp4' }, // paint roller on a wall
    ],
    // Videos further down the page, loaded only when scrolled near. The photo shows before and under them.
    sections: {
      // Beside the calculator heading.
      tiling: {
        sd: 'https://videos.pexels.com/video-files/40773985/17415567_960_540_60fps.mp4',
        hd: 'https://videos.pexels.com/video-files/40773985/17415569_1280_720_60fps.mp4',
      },
      // In the quotation section, over the living room photo.
      living: {
        sd: 'https://videos.pexels.com/video-files/34955010/14806982_960_540_25fps.mp4',
        hd: 'https://videos.pexels.com/video-files/34955010/14806983_1280_720_25fps.mp4',
      },
    },
  },

  // The catalogue. Each department has a photo; items list a price and its unit.
  departments: [
    { name: 'Furniture', note: 'Solid sheesham and engineered wood, made to your size on request.',
      img: { src: 'https://images.unsplash.com/photo-1718894071402-fb944e2a1849', alt: 'Bed set with a wooden frame, headboard and two side tables' } },
    { name: 'Interiors', note: 'Wardrobes, panelling, ceilings and blinds, measured and fitted.',
      img: { src: 'https://images.unsplash.com/photo-1757344454333-cc666252e596', alt: 'Bedroom with a wooden wardrobe wall and soft lighting' } },
    { name: 'Tiles & sanitary', note: 'Floor and wall tiles, vanities, commodes and fittings.',
      img: { src: 'https://images.unsplash.com/photo-1782805180061-3d131e792074', alt: 'Bathroom with green wall tiles, a grey vanity and a brass tap' } },
    { name: 'Paint', note: 'Interior, exterior and wood finishes, with shade matching.',
      img: { src: 'https://images.unsplash.com/photo-1784887830054-ea5fbe193e7c', alt: 'Open tins of paint in warm colours' } },
    { name: 'Hardware', note: 'Locks, hinges, channels, fixings and tools.',
      img: { src: 'https://images.unsplash.com/photo-1617048530929-0edab8608369', alt: 'Hand tools and drill bits on a wooden table' } },
  ],
  // dept must match a department name. price in PKR. unit is shown after the price.
  // finish is a colour chip drawn next to the item (a wood, stone or paint tone).
  products: [
    { dept: 'Furniture', name: 'Sheesham sofa set, 5 seater', spec: '3 + 1 + 1, fabric of your choice', price: 145000, unit: 'set', finish: '#6B4428' },
    { dept: 'Furniture', name: 'King bed set', spec: 'Bed, 2 side tables, dressing table', price: 285000, unit: 'set', finish: '#4A3022' },
    { dept: 'Furniture', name: 'Dining table, 6 chairs', spec: 'Solid wood top, cushioned seats', price: 165000, unit: 'set', finish: '#7A5232' },
    { dept: 'Furniture', name: 'Centre table', spec: 'Walnut finish, 48 x 24 in', price: 38000, unit: 'each', finish: '#5A3A26' },
    { dept: 'Furniture', name: 'Three-door wardrobe', spec: 'With mirror and locker', price: 95000, unit: 'each', finish: '#8A6A4E' },
    { dept: 'Interiors', name: 'Fitted wardrobe', spec: 'Laminated board, soft-close fittings', price: 9500, unit: 'per running ft', finish: '#9C7B5B' },
    { dept: 'Interiors', name: 'Kitchen cabinets', spec: 'Upper and lower, with worktop', price: 14500, unit: 'per running ft', finish: '#3F3A36' },
    { dept: 'Interiors', name: 'Wall panelling', spec: 'Fluted WPC or wooden strips', price: 450, unit: 'per sq ft', finish: '#7B5A40' },
    { dept: 'Interiors', name: 'Gypsum false ceiling', spec: 'With cove lighting channel', price: 180, unit: 'per sq ft', finish: '#E8E4DC' },
    { dept: 'Interiors', name: 'Blinds and curtains', spec: 'Roller, zebra or curtain track', price: 350, unit: 'per sq ft', finish: '#C9BFAF' },
    { dept: 'Tiles & sanitary', name: 'Porcelain floor tile', spec: '24 x 24 in, matt or glossy, box of 4', price: 3400, unit: 'per box', finish: '#D9D4CB' },
    { dept: 'Tiles & sanitary', name: 'Glazed wall tile', spec: '12 x 24 in, box of 6', price: 2600, unit: 'per box', finish: '#5E7A70' },
    { dept: 'Tiles & sanitary', name: 'Wall-hung commode', spec: 'With concealed cistern', price: 48000, unit: 'set', finish: '#F3F1EC' },
    { dept: 'Tiles & sanitary', name: 'Vanity with basin and mirror', spec: '24 in, moisture-resistant board', price: 65000, unit: 'set', finish: '#4B4F52' },
    { dept: 'Tiles & sanitary', name: 'Shower mixer set', spec: 'Rain shower, hand shower, mixer', price: 18500, unit: 'set', finish: '#B4894A' },
    { dept: 'Paint', name: 'Matt emulsion, interior', spec: 'Washable, any shade', price: 5200, unit: 'per gallon', finish: '#D8C7B0' },
    { dept: 'Paint', name: 'Weather coat, exterior', spec: 'For walls facing sun and rain', price: 7800, unit: 'per gallon', finish: '#B9A58C' },
    { dept: 'Paint', name: 'Wall primer', spec: 'Before the first coat', price: 3400, unit: 'per gallon', finish: '#F0EEE9' },
    { dept: 'Paint', name: 'Wood lacquer and polish', spec: 'Clear, matt or gloss', price: 2200, unit: 'per litre', finish: '#8B5A2B' },
    { dept: 'Paint', name: 'Painter, labour only', spec: 'Wall preparation and two coats', price: 25, unit: 'per sq ft', finish: '#A35D3E' },
    { dept: 'Hardware', name: 'Mortise door lock set', spec: 'Handles, lock body and 3 keys', price: 4500, unit: 'set', finish: '#B4894A' },
    { dept: 'Hardware', name: 'Soft-close hinges', spec: 'For cabinets and wardrobes', price: 1200, unit: 'pair', finish: '#9A9A96' },
    { dept: 'Hardware', name: 'Drawer channels, 18 in', spec: 'Ball-bearing, full extension', price: 1600, unit: 'pair', finish: '#8C8C88' },
    { dept: 'Hardware', name: 'Cordless drill kit', spec: 'Two batteries and a bit set', price: 18000, unit: 'kit', finish: '#3A3A38' },
    { dept: 'Hardware', name: 'Hand tool set, 40 pieces', spec: 'Hammer, pliers, screwdrivers, tape', price: 6500, unit: 'kit', finish: '#6E6A64' },
  ],

  // Tile and paint calculator. Results are estimates; the shop confirms on site.
  calculator: {
    // perBox: tiles in one box; pricePerBox in PKR (0 hides the cost line).
    tiles: [
      { label: '12 x 12 in', w: 12, h: 12, perBox: 11, pricePerBox: 2200 },
      { label: '16 x 16 in', w: 16, h: 16, perBox: 8, pricePerBox: 2700 },
      { label: '24 x 24 in', w: 24, h: 24, perBox: 4, pricePerBox: 3400 },
      { label: '12 x 24 in', w: 12, h: 24, perBox: 6, pricePerBox: 2600 },
      { label: '24 x 48 in', w: 24, h: 48, perBox: 2, pricePerBox: 5200 },
    ],
    wastagePercent: 10,
    // Paint: square feet one litre covers in one coat, and the tin sizes sold.
    sqftPerLitrePerCoat: 110,
    gallonLitres: 3.64,
    pricePerGallon: 5200,
    doorSqft: 21,
    windowSqft: 15,
    shades: [
      { name: 'Warm stone', hex: '#D6CBBB' },
      { name: 'Ivory', hex: '#EFE8DA' },
      { name: 'Sage', hex: '#A9B3A0' },
      { name: 'Clay', hex: '#C0896B' },
      { name: 'Slate', hex: '#7E8A90' },
      { name: 'Walnut', hex: '#6A4A36' },
    ],
  },

  about: [
    'Furniture, finishing and fittings from one counter, so one person answers for the whole job',
    'Free site visit to measure rooms before a quotation',
    'Furniture made to your size and wood finish',
    'Tiles and paint matched to samples you can take home',
    'Delivery and fitting by our own team',
    'Every price in writing on WhatsApp before you pay',
  ],

  // Sample reviews: replace with real ones from Google or Facebook. rating is 1 to 5.
  reviews: [
    { name: 'Sample customer', rating: 5, text: 'They measured the lounge, sent the quotation the same evening and the sofa set fitted exactly.' },
    { name: 'Sample customer', rating: 5, text: 'Bought the bathroom tiles, vanity and fittings in one go. The box count was right, nothing left over.' },
    { name: 'Sample customer', rating: 4, text: 'Took three shade cards home before choosing. The painter finished two rooms in four days.' },
    { name: 'Sample customer', rating: 5, text: 'Hinges, channels and locks for the whole kitchen, and they told me what I did not need.' },
  ],
};
