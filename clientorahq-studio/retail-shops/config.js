// Every business detail lives here. Change this file and the whole site changes.
// The link can replace name, city and phone: ?name=Al+Noor+Boutique&city=Lahore&phone=03001234567
// Write {city} in any text below and the page shows the city from the link (or the city here).
window.SITE = {
  name: 'Gulnaar Boutique',
  // What the shop sells, in a few words. Used in the hero and the page title.
  kind: 'Shoes, jewellery, beauty and gifts',
  tagline: 'Shoes, jewellery, fragrance, gifts and sports gear, chosen with care',
  promise: 'Pick something lovely, send us a WhatsApp, and we bring it to your door. Pay in cash when it arrives.',
  city: 'Karachi',
  // Leave the city out of the address: the page adds it.
  address: 'Shop 14, Ground Floor, Main Boulevard',
  phone: '03001234567',
  whatsapp: '923001234567',
  email: 'hello@gulnaar.example',
  hours: [
    ['Monday to Thursday', '11:00 am to 10:00 pm'],
    ['Friday', '3:00 pm to 10:30 pm'],
    ['Saturday and Sunday', '11:00 am to 11:00 pm'],
  ],
  // Opening times for the live "Open now" note in the hero, Sunday first. 24-hour clock; null = closed.
  openTimes: [['11:00', '23:00'], ['11:00', '22:00'], ['11:00', '22:00'], ['11:00', '22:00'], ['11:00', '22:00'], ['15:00', '22:30'], ['11:00', '23:00']],
  // Short facts under the hero buttons. Keep them true for the shop.
  trust: ['Cash on delivery', 'Exchange within 7 days', 'Free gift wrapping', 'Delivery across {city}'],
  // gold: buttons and lines; goldInk: gold text on ivory (AA); ink: near-black; ivory: page; rose: gift finder.
  colors: { gold: '#C29A5B', goldInk: '#7A5622', ink: '#1C1714', ivory: '#F7F1E8', rose: '#EBD5CC' },
  social: { facebook: '#', instagram: '#' },

  // Videos (hotlinked from Pexels; see CREDITS.md). sd plays on phones, hd on wider screens.
  // Leave them empty for photos only: the hero photo is the poster and the fallback.
  video: {
    sd: 'https://videos.pexels.com/video-files/36353836/15419548_960_540_50fps.mp4',
    hd: 'https://videos.pexels.com/video-files/36353836/15419550_1280_720_50fps.mp4',
  },
  // Plays in the gift finder on wide screens while it waits for answers. The box is small, so one file serves.
  giftVideo: { sd: 'https://videos.pexels.com/video-files/3927678/3927678-sd_960_506_25fps.mp4' },
  // More video (video-kit.js, 4 Dec 2026). heroPlaylist: the hero arch shows these clips in turn, cross-fading
  // every few seconds; the first one is the hero video above. sections: looping clips in the shop and visit
  // sections, each over a photo that stays as the poster. Leave a section's sd and hd empty for the photo only.
  videos: {
    heroPlaylist: [
      { sd: 'https://videos.pexels.com/video-files/36353836/15419548_960_540_50fps.mp4', hd: 'https://videos.pexels.com/video-files/36353836/15419550_1280_720_50fps.mp4' },
      { sd: 'https://videos.pexels.com/video-files/5556434/5556434-sd_960_540_25fps.mp4', hd: 'https://videos.pexels.com/video-files/5556434/5556434-hd_1280_720_50fps.mp4' },
      { sd: 'https://videos.pexels.com/video-files/8447664/8447664-sd_960_506_25fps.mp4', hd: 'https://videos.pexels.com/video-files/8447664/8447664-hd_1366_720_25fps.mp4' },
      { sd: 'https://videos.pexels.com/video-files/11208309/11208309-sd_960_540_25fps.mp4', hd: 'https://videos.pexels.com/video-files/11208309/11208309-hd_1280_720_50fps.mp4' },
    ],
    sections: {
      // The shop: beside the heading, a shopper looking along a rail (the tile is small, so 960 px is the large file)
      shop: { sd: 'https://videos.pexels.com/video-files/7679423/7679423-sd_640_338_25fps.mp4', hd: 'https://videos.pexels.com/video-files/7679423/7679423-sd_960_506_25fps.mp4' },
      // Visit the shop: a bottle of scent beside white roses
      visit: { sd: 'https://videos.pexels.com/video-files/8447668/8447668-sd_960_506_25fps.mp4', hd: 'https://videos.pexels.com/video-files/8447668/8447668-hd_1366_720_25fps.mp4' },
    },
  },

  // Photos. Swap any URL for the shop's own photo. Unsplash links get size settings added by script.js.
  images: {
    hero: { src: 'https://images.unsplash.com/photo-1758995116383-f51775896add', alt: 'A row of carved gold bangles on a dark mirror' },
    heroShoe: { src: 'https://images.unsplash.com/photo-1590099033615-be195f8d575c', alt: 'Nude peep-toe heeled sandals' },
    heroScent: { src: 'https://images.unsplash.com/photo-1622618991746-fe6004db3a47', alt: 'Glass perfume bottle and cream jars in warm light' },
    bangles: { src: 'https://images.unsplash.com/photo-1728381031272-ba3f537feadd', alt: 'Pair of gold bangles on a velvet cushion' },
    hoops: { src: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638', alt: 'Twisted gold hoop earrings on white stones' },
    rings: { src: 'https://images.unsplash.com/photo-1631982690223-8aa4be0a2497', alt: 'Three gold rings in a ring box' },
    chain: { src: 'https://images.unsplash.com/photo-1611107683227-e9060eccd846', alt: 'Gold chain necklaces' },
    loafers: { src: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509', alt: 'Brown leather monk-strap shoes' },
    laceups: { src: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4', alt: 'Brown leather lace-up shoe' },
    heels: { src: 'https://images.unsplash.com/photo-1590099033615-be195f8d575c', alt: 'Nude peep-toe heeled sandals' },
    wedges: { src: 'https://images.unsplash.com/photo-1630386474440-8f2e6d752a98', alt: 'Printed wedge sandals' },
    sandalWall: { src: 'https://images.unsplash.com/photo-1559766084-38c917374a9a', alt: 'Shelves of ladies sandals and chappals in a shoe shop' },
    attar: { src: 'https://images.unsplash.com/photo-1646149757906-e6e9e9a7c77f', alt: 'Small glass bottle of attar' },
    scent: { src: 'https://images.unsplash.com/photo-1622618991746-fe6004db3a47', alt: 'Glass perfume bottle and cream jars in warm light' },
    brushes: { src: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348', alt: 'Make-up brushes, mascara, lipstick and compact powder' },
    lipstick: { src: 'https://images.unsplash.com/photo-1631214499500-2e34edcaccfe', alt: 'Four lipstick shades swatched side by side' },
    giftPink: { src: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48', alt: 'Pink gift box tied with a gold ribbon' },
    giftPair: { src: 'https://images.unsplash.com/photo-1674620213535-9b2a2553ef40', alt: 'Two gift boxes with satin bows' },
    giftRed: { src: 'https://images.unsplash.com/photo-1577217534079-41d6bb68ac50', alt: 'Gift wrapped in dotted paper with a red ribbon' },
    toyCars: { src: 'https://images.unsplash.com/photo-1560859251-d563a49c5e4a', alt: 'Wooden toy cars with little drivers' },
    blocks: { src: 'https://images.unsplash.com/photo-1777351396220-9a3801de44df', alt: 'Basket of colourful wooden building blocks' },
    cricket: { src: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da', alt: 'Red leather cricket ball on grass' },
    dumbbells: { src: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2', alt: 'Two dumbbells and a resistance band' },
    badminton: { src: 'https://images.unsplash.com/photo-1785449742068-6b329a8874cd', alt: 'Two badminton rackets and a shuttlecock on a court' },
  },

  // Catalogue departments. Each has a small round photo on its filter button.
  categories: [
    { name: 'Shoes', img: 'heels' },
    { name: 'Jewellery', img: 'bangles' },
    { name: 'Beauty & fragrance', img: 'attar' },
    { name: 'Gifts & toys', img: 'giftPink' },
    { name: 'Sports', img: 'cricket' },
  ],

  // cat must match a category name above. price is in PKR. img is a key from images.
  // sizes (optional) shows a size picker. isNew puts the item in the New arrivals strip.
  products: [
    { id: 's1', cat: 'Shoes', name: 'Peep-toe block heels', desc: 'Soft nude leather, 3 inch heel', price: 4200, img: 'heels', sizes: ['36', '37', '38', '39', '40', '41'], isNew: true },
    { id: 's2', cat: 'Shoes', name: 'Leather monk-strap shoes', desc: 'Hand-stitched, cushioned sole', price: 6500, img: 'loafers', sizes: ['40', '41', '42', '43', '44', '45'], isNew: true },
    { id: 's3', cat: 'Shoes', name: 'Printed wedge sandals', desc: 'Light, high and easy to walk in', price: 3900, img: 'wedges', sizes: ['36', '37', '38', '39', '40'] },
    { id: 's4', cat: 'Shoes', name: 'Oxford lace-ups', desc: 'Polished brown leather for office and events', price: 7200, img: 'laceups', sizes: ['40', '41', '42', '43', '44', '45'] },
    { id: 's5', cat: 'Shoes', name: 'Everyday chappals', desc: 'Many colours on the shelf, ask for photos', price: 1800, img: 'sandalWall', sizes: ['36', '37', '38', '39', '40', '41'] },
    { id: 'j1', cat: 'Jewellery', name: 'Carved bangle pair', desc: 'Gold-plated, bridal finish', price: 3200, img: 'bangles', sizes: ['2.4', '2.6', '2.8', '2.10'], isNew: true },
    { id: 'j2', cat: 'Jewellery', name: 'Twisted gold hoops', desc: 'Gold-plated, light for daily wear', price: 1800, img: 'hoops' },
    { id: 'j3', cat: 'Jewellery', name: 'Stone ring set of three', desc: 'Gold-plated, adjustable band', price: 1500, img: 'rings' },
    { id: 'j4', cat: 'Jewellery', name: 'Layered chain necklace', desc: 'Gold-plated, comes in a gift pouch', price: 2400, img: 'chain' },
    { id: 'b1', cat: 'Beauty & fragrance', name: 'Oud attar, 12 ml', desc: 'Alcohol-free, long lasting roll-on', price: 1800, img: 'attar', isNew: true },
    { id: 'b2', cat: 'Beauty & fragrance', name: 'Amber eau de parfum, 100 ml', desc: 'Warm and soft, our own blend', price: 4500, img: 'scent' },
    { id: 'b3', cat: 'Beauty & fragrance', name: 'Make-up brush kit', desc: 'Brushes, mascara, lip colour and compact', price: 3400, img: 'brushes' },
    { id: 'b4', cat: 'Beauty & fragrance', name: 'Matte lipstick, four shades', desc: 'Nude, peach, rose and red', price: 1600, img: 'lipstick' },
    { id: 'g1', cat: 'Gifts & toys', name: 'Ready gift box', desc: 'We fill it to your budget and wrap it', price: 3500, img: 'giftPink', isNew: true },
    { id: 'g2', cat: 'Gifts & toys', name: 'His and hers gift pair', desc: 'Two wrapped boxes, chosen together with you', price: 6000, img: 'giftPair' },
    { id: 'g3', cat: 'Gifts & toys', name: 'Wooden car set', desc: 'Five smooth wooden cars, age 2 and up', price: 1900, img: 'toyCars' },
    { id: 'g4', cat: 'Gifts & toys', name: 'Building blocks basket', desc: '60 painted wooden blocks, age 3 and up', price: 2600, img: 'blocks' },
    { id: 'p1', cat: 'Sports', name: 'Leather cricket ball', desc: 'Hard ball, hand-stitched seam', price: 950, img: 'cricket' },
    { id: 'p2', cat: 'Sports', name: 'Dumbbell pair and band', desc: 'Two 5 kg dumbbells with a resistance band', price: 5200, img: 'dumbbells', isNew: true },
    { id: 'p3', cat: 'Sports', name: 'Badminton set', desc: 'Two rackets and a tube of shuttles', price: 3200, img: 'badminton' },
  ],

  // Gift finder. Each idea points to a product id. for and occasions use the ids listed in who and occasions.
  giftFinder: {
    who: [
      { id: 'her', label: 'Her' },
      { id: 'him', label: 'Him' },
      { id: 'kids', label: 'Kids' },
      { id: 'parents', label: 'Parents' },
    ],
    budgets: [
      { label: 'Under Rs 2,000', min: 0, max: 2000 },
      { label: 'Rs 2,000 to 4,000', min: 2000, max: 4000 },
      { label: 'Rs 4,000 and up', min: 4000, max: 1000000 },
    ],
    occasions: [
      { id: 'birthday', label: 'Birthday' },
      { id: 'eid', label: 'Eid' },
      { id: 'wedding', label: 'Wedding or mehndi' },
      { id: 'thanks', label: 'Just to say thanks' },
    ],
    ideas: [
      { product: 'j1', for: ['her'], occasions: ['wedding', 'eid'], why: 'Bangles are the gift every mehndi and Eid remembers.' },
      { product: 'j2', for: ['her'], occasions: ['birthday', 'thanks'], why: 'Light enough to wear every day, so she will.' },
      { product: 'j3', for: ['her'], occasions: ['birthday', 'thanks', 'eid'], why: 'A set of three to mix and stack.' },
      { product: 'j4', for: ['her', 'parents'], occasions: ['wedding', 'birthday', 'eid'], why: 'Arrives in a gift pouch, ready to hand over.' },
      { product: 'b1', for: ['him', 'parents'], occasions: ['eid', 'thanks', 'birthday'], why: 'Attar is a gift for Eid morning and Friday prayers.' },
      { product: 'b2', for: ['her', 'him'], occasions: ['birthday', 'wedding'], why: 'A full bottle of a warm, soft scent.' },
      { product: 'b3', for: ['her'], occasions: ['birthday', 'wedding'], why: 'Everything for a party look in one kit.' },
      { product: 'b4', for: ['her'], occasions: ['thanks', 'birthday', 'eid'], why: 'Four shades, so one is sure to suit her.' },
      { product: 's1', for: ['her'], occasions: ['wedding', 'eid', 'birthday'], why: 'Heels she can wear for a whole wedding night.' },
      { product: 's2', for: ['him'], occasions: ['eid', 'wedding', 'birthday'], why: 'Smart with shalwar kameez and with jeans.' },
      { product: 's4', for: ['him'], occasions: ['wedding', 'birthday'], why: 'Polished lace-ups for the baraat and the office.' },
      { product: 's5', for: ['her', 'parents'], occasions: ['eid', 'thanks'], why: 'Comfort for every day, in her favourite colour.' },
      { product: 'g1', for: ['her', 'him', 'kids', 'parents'], occasions: ['birthday', 'eid', 'wedding', 'thanks'], why: 'Tell us the budget and we fill and wrap it for you.' },
      { product: 'g2', for: ['parents'], occasions: ['wedding', 'eid'], why: 'Two gifts chosen to go together, for a couple.' },
      { product: 'g3', for: ['kids'], occasions: ['birthday', 'eid', 'thanks'], why: 'Smooth wooden cars, safe for small hands.' },
      { product: 'g4', for: ['kids'], occasions: ['birthday', 'eid'], why: 'Hours of building, no batteries needed.' },
      { product: 'p1', for: ['kids', 'him'], occasions: ['birthday', 'thanks', 'eid'], why: 'Every street team needs a proper hard ball.' },
      { product: 'p2', for: ['him', 'her'], occasions: ['birthday'], why: 'A home workout set for the new year.' },
      { product: 'p3', for: ['kids', 'him', 'her', 'parents'], occasions: ['eid', 'birthday'], why: 'A game the whole family plays on the roof.' },
    ],
    wrapNote: 'Gift wrapping and a handwritten card are free.',
  },

  // Size help. Shoe sizes are EU with the UK size beside them. Bangle sizes are the usual Pakistani sizes.
  sizes: {
    ladies: [['36', '3', '23 cm'], ['37', '4', '23.7 cm'], ['38', '5', '24.4 cm'], ['39', '6', '25 cm'], ['40', '7', '25.7 cm'], ['41', '7.5', '26.3 cm']],
    gents: [['40', '6.5', '25.4 cm'], ['41', '7', '26 cm'], ['42', '8', '26.7 cm'], ['43', '9', '27.3 cm'], ['44', '10', '28 cm'], ['45', '11', '28.6 cm']],
    bangles: [['2.4', 'Small hand', '5.7 cm across'], ['2.6', 'Medium hand', '6 cm across'], ['2.8', 'Large hand', '6.4 cm across'], ['2.10', 'Extra large', '6.7 cm across']],
  },

  // The shop's own promises. Change them to what the shop really offers.
  delivery: [
    { icon: 'cash', title: 'Cash on delivery', text: 'Pay when the parcel is in your hands. Bank transfer and wallets also welcome.' },
    { icon: 'truck', title: 'Delivery times', text: 'Across {city} in 1 to 2 days, Rs 200. Other cities by courier in 3 to 5 days, Rs 350.' },
    { icon: 'swap', title: 'Easy exchange', text: 'Wrong size or colour? Exchange within 7 days, unused and with the tag. Our promise, no arguments.' },
    { icon: 'gift', title: 'Gift wrapping', text: 'Free wrapping and a handwritten card. We can deliver straight to the person.' },
  ],

  // Sample reviews: replace with real ones from Google or Facebook. rating is 1 to 5.
  reviews: [
    { name: 'Sample customer', rating: 5, text: 'Ordered bangles for my sister\'s mehndi on WhatsApp. They came wrapped, a day early.' },
    { name: 'Sample customer', rating: 5, text: 'The shoes were a size small. They exchanged them the next day without any fuss.' },
    { name: 'Sample customer', rating: 4, text: 'Good attar, lasts the whole day. Paid cash at the door.' },
    { name: 'Sample customer', rating: 5, text: 'Told them my budget for a birthday box and they sent photos before packing it.' },
  ],
};
