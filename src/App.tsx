import { useState } from 'react';

const DRIVE_LINK =
  'https://drive.google.com/drive/folders/1axynhc_dDAif9sknNIH8fKiO7U1dlP0e';
const TRICOUNT_LINK = 'https://tricount.com/tPPpXwxBcKEhzMzUNX';

const tagColors = {
  Travel: '#6B7280',
  Hotel: '#0369A1',
  Nature: '#15803D',
  Heritage: '#92400E',
  Leisure: '#7C3AED',
  Shopping: '#B45309',
  Food: '#DC2626',
  Culture: '#1D4ED8',
  'Must-see': '#C2410C',
  Spiritual: '#6D28D9',
  Train: '#0F766E',
};

const days = [
  {
    id: 1,
    date: 'Wed Jun 11',
    label: 'Arrival',
    color: '#1A3A5C',
    accent: '#2E86C1',
    bg: '#EBF5FB',
    emoji: '🚄',
    tagline: 'Pathankot → Panchpula → Gandhi Chowk',
    timeline: [
      {
        time: '11:00 AM',
        icon: '🚄',
        title: 'Arrive Pathankot',
        desc: 'Board private bus at Pathankot Railway Station.',
        tag: 'Travel',
      },
      {
        time: '1:00 PM',
        icon: '🏨',
        title: 'Hotel Moonglade, Banikhet',
        desc: 'Check-in, freshen up & lunch. 11 km from Gandhi Chowk on Dalhousie–Khajjiar Road.',
        tag: 'Hotel',
        maps: 'https://maps.google.com/?q=Hotel+Moonglade+Banikhet+Dalhousie',
      },
      {
        time: '3:15 PM',
        icon: '💧',
        title: 'Satdhara Falls',
        desc: 'Seven natural springs at 2,036 m. Easy flat walk, great for kids. Entry free. 30 min.',
        tag: 'Nature',
        dist: '6 km from hotel',
        maps: 'https://maps.google.com/?q=Satdhara+Falls+Dalhousie',
      },
      {
        time: '3:55 PM',
        icon: '🌊',
        title: 'Panchpula',
        desc: 'Waterfall & picnic area. Ziplining & Burma Bridge for older kids. Sardar Ajit Singh memorial. 45 min.',
        tag: 'Nature',
        dist: '+1.5 km',
        maps: 'https://maps.google.com/?q=Panchpula+Dalhousie',
      },
      {
        time: '5:00 PM',
        icon: '⛪',
        title: 'St. Francis Church',
        desc: 'British-era colonial architecture & interiors.',
        tag: 'Heritage',
        dist: '+3.5 km',
        maps: 'https://maps.google.com/?q=St+Francis+Church+Dalhousie',
      },
      {
        time: '5:30 PM',
        icon: '⛪',
        title: "St. John's Church",
        desc: 'Beautiful stained glass windows & captivating sunset views from the premises.',
        tag: 'Heritage',
        dist: '+0.8 km',
        maps: 'https://maps.google.com/?q=St+Johns+Church+Dalhousie',
      },
      {
        time: '6:00 PM',
        icon: '🌲',
        title: 'Garam Sadak Walk',
        desc: 'Flat tree-lined colonial road — perfect leisurely family stroll.',
        tag: 'Leisure',
        maps: 'https://maps.google.com/?q=Garam+Sadak+Dalhousie',
      },
      {
        time: '6:30 PM',
        icon: '🛍️',
        title: 'Gandhi Chowk Market',
        desc: 'Street food, chai, woolens, handicrafts — heart of Dalhousie.',
        tag: 'Shopping',
        maps: 'https://maps.google.com/?q=Gandhi+Chowk+Dalhousie',
      },
      {
        time: '7:30 PM',
        icon: '🍽️',
        title: 'Dinner at Gandhi Chowk',
        desc: 'Kwality Restaurant (dal makhani, momos) or Café Dalhousie (apple tea, pancakes).',
        tag: 'Food',
      },
      {
        time: '8:15 PM',
        icon: '🏨',
        title: 'Return to Hotel',
        desc: '11 km · 30 min',
        tag: 'Travel',
      },
    ],
    eat: [
      {
        name: 'Kwality Restaurant',
        loc: 'Gandhi Chowk, Mall Rd',
        order: 'Dal makhani, momos, North Indian',
        cost: '₹400–600',
        maps: 'https://maps.google.com/?q=Kwality+Restaurant+Dalhousie',
      },
      {
        name: 'Café Dalhousie',
        loc: 'Gandhi Chowk',
        order: 'Fish finger, pancakes, apple tea, Oreo shake',
        cost: '₹350–500',
        maps: 'https://maps.google.com/?q=Cafe+Dalhousie+Gandhi+Chowk',
      },
      {
        name: "Monga's Café",
        loc: 'Gandhi Chowk, The Mall',
        order: 'Pizzas, green apple tea',
        cost: '₹300–450',
        maps: 'https://maps.google.com/?q=Mongas+Cafe+Dalhousie',
      },
      {
        name: 'Bon Appétit Bakes n Fries',
        loc: 'Near Gandhi Chowk',
        order: 'Kulhad pizza, sandwiches, fries',
        cost: '₹200–350',
        maps: 'https://maps.google.com/?q=Bon+Appetit+Bakes+Fries+Dalhousie',
      },
    ],
    shop: [
      {
        name: 'Gandhi Chowk Market',
        spec: 'Woolens, handicrafts, souvenirs, street food',
        tip: 'First look & price comparison',
        maps: 'https://maps.google.com/?q=Gandhi+Chowk+Market+Dalhousie',
      },
      {
        name: 'Indo-Tibetan Market (Moti Tibba)',
        spec: 'Kashmiri shawls, jewellery, carpets, copper diyas, Buddhist art',
        tip: 'BARGAIN — prices not fixed!',
        maps: 'https://maps.google.com/?q=Indo+Tibetan+Market+Dalhousie+Moti+Tibba',
      },
      {
        name: 'Bhuttico',
        spec: 'Pashmina, Angora & Lamb wool shawls — since 1944',
        tip: 'Fixed price, guaranteed quality',
        maps: 'https://maps.google.com/?q=Bhuttico+Dalhousie',
      },
    ],
  },
  {
    id: 2,
    date: 'Thu Jun 12',
    label: 'Khajjiar',
    color: '#145A32',
    accent: '#27AE60',
    bg: '#EAFAF1',
    emoji: '🌿',
    tagline: 'Kalatop Wildlife → Khajjiar Meadow → Gandhi Chowk',
    timeline: [
      {
        time: '9:00 AM',
        icon: '🚌',
        title: 'Depart Hotel',
        desc: 'Forward on Khajjiar Road — sequential, no backtracking.',
        tag: 'Travel',
      },
      {
        time: '9:30 AM',
        icon: '🌲',
        title: 'Kalatop Wildlife Sanctuary',
        desc: 'Dense pine & deodar forests. Spot Himalayan Black Bears & exotic birds. Easy 30-min flat walk — perfect for kids.',
        tag: 'Nature',
        dist: '13 km from hotel',
        maps: 'https://maps.google.com/?q=Kalatop+Wildlife+Sanctuary+Dalhousie',
      },
      {
        time: '10:45 AM',
        icon: '🏔️',
        title: 'Khajjiar — Mini Switzerland',
        desc: 'Rolling green meadow, dreamy lake, deodar trees. Horse riding (₹200–300), paragliding (₹800–1,200), boating. Iconic photo spot! Spend 2.5–3 hrs.',
        tag: 'Must-see',
        dist: '+11 km',
        maps: 'https://maps.google.com/?q=Khajjiar+Lake',
      },
      {
        time: '1:30 PM',
        icon: '🍽️',
        title: 'Lunch at Khajjiar',
        desc: 'Local dhabas at meadow entrance — Rajma-Chawal, Aloo Paratha, Maggi & chai.',
        tag: 'Food',
      },
      {
        time: '2:30 PM',
        icon: '🚌',
        title: 'Depart to Gandhi Chowk',
        desc: '~24 km · ~1 hour',
        tag: 'Travel',
      },
      {
        time: '3:30 PM',
        icon: '🌿',
        title: 'Subhash Baoli',
        desc: 'Natural spring associated with Subhash Chandra Bose — easy flat walk, 30 min.',
        tag: 'Heritage',
        dist: '2 km from Gandhi Chowk',
        maps: 'https://maps.google.com/?q=Subhash+Baoli+Dalhousie',
      },
      {
        time: '4:15 PM',
        icon: '🥾',
        title: 'Bakrota Hills (partial loop)',
        desc: '5 km scenic loop with valley views & birds. Do a light 1.5–2 km stretch with kids — 45 min.',
        tag: 'Nature',
        dist: '+1 km',
        maps: 'https://maps.google.com/?q=Bakrota+Hills+Dalhousie',
      },
      {
        time: '5:15 PM',
        icon: '🛍️',
        title: 'Gandhi Chowk Shopping',
        desc: 'Tibetan jewellery, woolens, local jams & handicrafts.',
        tag: 'Shopping',
      },
      {
        time: '7:30 PM',
        icon: '🍽️',
        title: 'Dinner at Gandhi Chowk',
        desc: 'Old Sher-e-Punjab (Amritsari kulcha, chana masala) or Napoli Restaurant (tandoori).',
        tag: 'Food',
      },
      {
        time: '8:30 PM',
        icon: '🏨',
        title: 'Return to Hotel',
        desc: '11 km · 30 min',
        tag: 'Travel',
      },
    ],
    eat: [
      {
        name: 'Khajjiar Meadow Dhabas',
        loc: 'Meadow entrance, Khajjiar',
        order: 'Rajma-Chawal, Aloo Paratha, Maggi, chai',
        cost: '₹150–300',
      },
      {
        name: 'Old Sher-e-Punjab',
        loc: 'Subhash Chowk, Dalhousie',
        order: 'Amritsari kulcha, chana masala, tandoori paratha',
        cost: '₹350–500',
        maps: 'https://maps.google.com/?q=Old+Sher+e+Punjab+Dalhousie+Subhash+Chowk',
      },
      {
        name: 'Napoli Restaurant',
        loc: 'Near Gandhi Chowk',
        order: 'Tandoori items, Chicken Mexican, Continental',
        cost: '₹400–600',
        maps: 'https://maps.google.com/?q=Napoli+Restaurant+Dalhousie',
      },
      {
        name: 'Moti Mahal Delux',
        loc: 'Mall Road, Gandhi Chowk',
        order: 'Tandoori Roti, Paneer Butter Masala',
        cost: '₹350–500',
        maps: 'https://maps.google.com/?q=Moti+Mahal+Dalhousie',
      },
    ],
    shop: [
      {
        name: 'Himachal Handloom Emporium',
        spec: 'Premium Himachali woolen shawls',
        tip: 'Fixed price, certified quality',
        maps: 'https://maps.google.com/?q=Himachal+Handloom+Emporium+Thandi+Sarak+Dalhousie',
      },
      {
        name: 'Tibetan Handicrafts Centre',
        spec: 'Tibetan carpets, handlooms, mats',
        tip: 'Bakrota Hills — authentic quality',
        maps: 'https://maps.google.com/?q=Tibetan+Handicrafts+Centre+Bakrota+Hills+Dalhousie',
      },
      {
        name: 'Indo-Tibetan Market',
        spec: 'Bags, jewellery, Buddhist art, copper diyas',
        tip: 'BARGAIN hard — great value',
        maps: 'https://maps.google.com/?q=Indo+Tibetan+Market+Dalhousie+Moti+Tibba',
      },
    ],
  },
  {
    id: 3,
    date: 'Fri Jun 13',
    label: 'Chamba',
    color: '#7D3C11',
    accent: '#E67E22',
    bg: '#FEF9F0',
    emoji: '🏛️',
    tagline: 'Chamera Lake Boating → Chamba Town → Norwood',
    timeline: [
      {
        time: '9:00 AM',
        icon: '🚌',
        title: 'Depart Hotel',
        desc: 'Sequential Chamba direction — no backtracking all day.',
        tag: 'Travel',
      },
      {
        time: '10:00 AM',
        icon: '🚤',
        title: 'Chamera Lake',
        desc: 'Reservoir on Ravi River. Boating ₹300/adult ₹200/child per 30 min. Kayaking, canoeing, pedal boats. Lakeside picnic. 1.5–2 hrs.',
        tag: 'Must-see',
        dist: '22 km from hotel',
        maps: 'https://maps.google.com/?q=Chamera+Lake+Chamba',
      },
      {
        time: '12:00 PM',
        icon: '🚌',
        title: 'Continue to Chamba Town',
        desc: '28 km further · ~1 hour',
        tag: 'Travel',
      },
      {
        time: '1:00 PM',
        icon: '🍽️',
        title: 'Lunch in Chamba',
        desc: 'Madra Restaurant near Laxmi Narayan Temple — authentic Madra, Siddu & Chaa Gosht.',
        tag: 'Food',
      },
      {
        time: '2:00 PM',
        icon: '🛕',
        title: 'Laxmi Narayan Temple Complex',
        desc: 'Group of 7 ancient stone temples — most stunning in Chamba. Flat easy walk for kids.',
        tag: 'Heritage',
        maps: 'https://maps.google.com/?q=Laxmi+Narayan+Temple+Chamba',
      },
      {
        time: '2:30 PM',
        icon: '🛕',
        title: 'Champavati Temple',
        desc: 'Hilltop temple with sweeping valley views — short gentle climb.',
        tag: 'Heritage',
        maps: 'https://maps.google.com/?q=Champavati+Temple+Chamba',
      },
      {
        time: '2:50 PM',
        icon: '🏛️',
        title: 'Bhuri Singh Museum',
        desc: 'Pahari miniature paintings & local artefacts. Kids enjoy the exhibits.',
        tag: 'Culture',
        maps: 'https://maps.google.com/?q=Bhuri+Singh+Museum+Chamba',
      },
      {
        time: '3:15 PM',
        icon: '🏰',
        title: 'Rang Mahal',
        desc: 'Former royal palace with intricate murals.',
        tag: 'Heritage',
        maps: 'https://maps.google.com/?q=Rang+Mahal+Chamba',
      },
      {
        time: '3:35 PM',
        icon: '🌊',
        title: 'Chaugan + Ravi Riverside',
        desc: 'Large open ground — kids run freely! Peaceful riverside walk.',
        tag: 'Leisure',
        maps: 'https://maps.google.com/?q=Chaugan+Chamba',
      },
      {
        time: '4:00 PM',
        icon: '🛍️',
        title: 'Chamba Market',
        desc: 'Buy famous Chamba Chappals & Rumal embroidery — exclusive to Chamba!',
        tag: 'Shopping',
      },
      {
        time: '4:30 PM',
        icon: '🚌',
        title: 'Depart Chamba',
        desc: '50 km back to hotel · ~1.5 hrs',
        tag: 'Travel',
      },
      {
        time: '6:00 PM',
        icon: '🏨',
        title: 'Reach Hotel Moonglade',
        desc: '',
        tag: 'Hotel',
      },
      {
        time: '6:30 PM',
        icon: '🕌',
        title: 'Norwood Paramdham',
        desc: 'Serene ashram near Bakrota Hills — peaceful walk. 45 min.',
        tag: 'Spiritual',
        dist: '~2 km from hotel',
        maps: 'https://maps.google.com/?q=Norwood+Paramdham+Dalhousie',
      },
      {
        time: '8:00 PM',
        icon: '🍽️',
        title: 'Dinner at Hotel · Pack Bags',
        desc: 'Last dinner at Hotel Moonglade.',
        tag: 'Food',
      },
    ],
    eat: [
      {
        name: 'Madra Restaurant',
        loc: 'Near Laxmi Narayan Temple, Chamba',
        order: 'Madra, Siddu, Chaa Gosht',
        cost: '₹300–500',
        maps: 'https://maps.google.com/?q=Madra+Restaurant+Chamba',
      },
      {
        name: 'Chowgan Restaurant',
        loc: 'Hotel Iravati, Moholla Sapri',
        order: 'Kangra tea, Tudkiya Bhath, North Indian',
        cost: '₹350–500',
        maps: 'https://maps.google.com/?q=Chowgan+Restaurant+Chamba',
      },
      {
        name: 'Café Ravi View',
        loc: 'Jansali, Chamba',
        order: 'Indian & Chinese — beautiful Ravi River view',
        cost: '₹300–450',
        maps: 'https://maps.google.com/?q=Cafe+Ravi+View+Jansali+Chamba',
      },
      {
        name: 'Tasty Tibet',
        loc: 'Chamba town',
        order: 'Thupka, Thankthuk noodle soups — kids love it!',
        cost: '₹150–250',
        maps: 'https://maps.google.com/?q=Tasty+Tibet+Chamba',
      },
    ],
    shop: [
      {
        name: 'Chamba Main Bazaar',
        spec: 'Chamba Chappals — handmade leather footwear ₹300–900',
        tip: 'EXCLUSIVE to Chamba — must buy!',
        maps: 'https://maps.google.com/?q=Main+Bazaar+Chamba+Himachal+Pradesh',
      },
      {
        name: 'Himachal Emporium, Chamba',
        spec: 'Chamba Rumal embroidery (UNESCO-recognised), Pahari paintings',
        tip: 'Fixed govt prices',
        maps: 'https://maps.google.com/?q=Himachal+Emporium+Chamba',
      },
      {
        name: 'Local Stores, Chamba',
        spec: 'Chukh (spicy pickle), walnuts, pine nuts (chilgoza) ₹80–600',
        tip: 'Great edible gifts to carry home',
        maps: 'https://maps.google.com/?q=Chamba+Himachal+Pradesh',
      },
    ],
  },
  {
    id: 4,
    date: 'Sat Jun 14',
    label: 'Departure',
    color: '#4A235A',
    accent: '#8E44AD',
    bg: '#F5EEF8',
    emoji: '🚄',
    tagline: 'Hotel → Pathankot → Delhi · 5:30 PM Vande Bharat',
    timeline: [
      {
        time: 'Morning',
        icon: '☕',
        title: 'Leisurely Breakfast',
        desc: 'Enjoy mountain view from balcony. No rush.',
        tag: 'Leisure',
      },
      {
        time: '11:00 AM',
        icon: '🏨',
        title: 'Hotel Checkout',
        desc: 'Checkout time 11 AM. Luggage into the bus.',
        tag: 'Hotel',
      },
      {
        time: '11 AM–1:30 PM',
        icon: '🍵',
        title: 'Relax at Banikhet',
        desc: 'Tea at Banikhet town, last look at the mountains.',
        tag: 'Leisure',
      },
      {
        time: '2:00 PM',
        icon: '🚌',
        title: 'Depart for Pathankot',
        desc: '72 km · ~2 hours',
        tag: 'Travel',
      },
      {
        time: '4:00–4:15 PM',
        icon: '📍',
        title: 'Arrive Pathankot Railway Station',
        desc: '1 hr 15 min buffer before train.',
        tag: 'Travel',
        maps: 'https://maps.google.com/?q=Pathankot+Railway+Station',
      },
      {
        time: '5:30 PM',
        icon: '🚄',
        title: 'Vande Bharat Departs! 🎉',
        desc: 'Pathankot → Delhi. Safe travels & wonderful memories!',
        tag: 'Train',
      },
    ],
    eat: [],
    shop: [],
  },
];

const localFood = [
  {
    dish: 'Madra',
    desc: "Chickpeas/rajma in yogurt with cloves, cinnamon & cardamom — Chamba's pride",
    where: 'Chamba restaurants',
    veg: true,
  },
  {
    dish: 'Siddu',
    desc: 'Steamed stuffed wheat bread — eaten with ghee or mutton curry',
    where: 'Chamba dhabas',
    veg: false,
  },
  {
    dish: 'Tudkiya Bhath',
    desc: 'Pulao-like rice with lentils, potatoes & yogurt, spiced with bay leaves',
    where: 'Chowgan Restaurant',
    veg: true,
  },
  {
    dish: 'Dham',
    desc: 'Festive platter — rajma, dal, rice, boor ki kadi & jaggery',
    where: 'Community feasts',
    veg: true,
  },
  {
    dish: 'Babru',
    desc: 'Flat bread stuffed with black gram paste, eaten with tamarind chutney',
    where: 'Street stalls, Chamba',
    veg: true,
  },
  {
    dish: 'Aloo Palda',
    desc: 'Potato curry in yogurt — creamy sweet-sour Himachali staple',
    where: 'Dalhousie & Chamba',
    veg: true,
  },
  {
    dish: 'Apple Tea',
    desc: "Sweet aromatic mountain tea — Dalhousie's signature beverage",
    where: 'Every tea stall',
    veg: true,
  },
  {
    dish: 'Momos',
    desc: 'Steamed/fried dumplings — available everywhere in Dalhousie',
    where: 'Gandhi Chowk stalls',
    veg: false,
  },
];

const shoppingList = [
  {
    item: 'Pashmina / Angora / Kullu Shawls',
    where: 'Bhuttico, Tibetan Market',
    price: '₹500–5,000',
    note: 'Bhuttico = guaranteed quality',
  },
  {
    item: 'Tibetan Carpets & Rugs',
    where: 'Tibetan Handicrafts Centre',
    price: '₹800–3,000',
    note: 'Bakrota Hills',
  },
  {
    item: 'Copper & Silver Diyas',
    where: 'Indo-Tibetan Market',
    price: '₹150–600',
    note: 'Bargain freely',
  },
  {
    item: 'Buddhist Paintings / Thangkas',
    where: 'Indo-Tibetan Market',
    price: '₹300–2,000',
    note: 'Bargain freely',
  },
  {
    item: 'Tibetan Jewellery',
    where: 'Indo-Tibetan Market',
    price: '₹100–800',
    note: 'Bargain freely',
  },
  {
    item: 'Local Jams & Pickles',
    where: 'Gandhi Chowk shops',
    price: '₹80–200',
    note: 'Apple, apricot flavours',
  },
  {
    item: 'Woolen Caps, Socks, Gloves',
    where: 'Tibetan Market stalls',
    price: '₹100–350',
    note: 'Hand-woven, genuinely warm',
  },
  {
    item: 'Chamba Chappals',
    where: 'Chamba Main Bazaar',
    price: '₹300–900',
    note: 'EXCLUSIVE to Chamba',
  },
  {
    item: 'Chamba Rumal Embroidery',
    where: 'Himachal Emporium, Chamba',
    price: '₹500–5,000',
    note: 'UNESCO-recognised craft',
  },
  {
    item: 'Chukh (Chamba pickle)',
    where: 'Local stores, Chamba',
    price: '₹80–150',
    note: 'Great edible gift',
  },
  {
    item: 'Walnuts & Pine Nuts',
    where: 'Chamba Market',
    price: '₹200–600',
    note: 'Fresh mountain dry fruits',
  },
  {
    item: 'Miniature Pahari Paintings',
    where: 'Tibetan Market',
    price: '₹200–1,500',
    note: 'Take time to pick good ones',
  },
];

// Tab configs for the top bar
// section: "day1".."day4" | "album" | "expenses"
const TOP_TABS = [
  { id: 'day1', emoji: '🚄', short: 'Day 1', sub: 'Jun 11' },
  { id: 'day2', emoji: '🌿', short: 'Day 2', sub: 'Jun 12' },
  { id: 'day3', emoji: '🏛️', short: 'Day 3', sub: 'Jun 13' },
  { id: 'day4', emoji: '🚄', short: 'Day 4', sub: 'Jun 14' },
  { id: 'album', emoji: '📸', short: 'Album', sub: 'Photos' },
  { id: 'expenses', emoji: '💰', short: 'Expenses', sub: 'Tricount' },
];

// Per-section accent colours for active tab highlight
const sectionMeta = {
  day1: { color: '#1A3A5C', accent: '#2E86C1', light: '#DBEAFE' },
  day2: { color: '#145A32', accent: '#27AE60', light: '#D1FAE5' },
  day3: { color: '#7D3C11', accent: '#E67E22', light: '#FEF3C7' },
  day4: { color: '#4A235A', accent: '#8E44AD', light: '#EDE9FE' },
  album: { color: '#0F5132', accent: '#198754', light: '#D1E7DD' },
  expenses: { color: '#1A3A5C', accent: '#2E86C1', light: '#DBEAFE' },
};

export default function UtsahiApp() {
  const [section, setSection] = useState('day1');
  const [dayTab, setDayTab] = useState('schedule');
  const [expandedStop, setExpandedStop] = useState(null);
  const [checkedItems, setCheckedItems] = useState({});
  const [globalTab, setGlobalTab] = useState(null); // "food" | "checklist"

  const checkedCount = Object.values(checkedItems).filter(Boolean).length;

  const dayIndex = ['day1', 'day2', 'day3', 'day4'].indexOf(section);
  const day = dayIndex >= 0 ? days[dayIndex] : null;
  const meta = sectionMeta[section] || sectionMeta.day1;

  const switchSection = (id) => {
    setSection(id);
    setDayTab('schedule');
    setExpandedStop(null);
    setGlobalTab(null);
  };
  const toggleGlobal = (tab) => setGlobalTab((g) => (g === tab ? null : tab));

  const isDay = dayIndex >= 0 && !globalTab;
  const isAlbum = section === 'album' && !globalTab;
  const isExpenses = section === 'expenses' && !globalTab;
  const isFood = globalTab === 'food';
  const isCheck = globalTab === 'checklist';

  // ── Tab bar: inactive bg so tabs pop against cream body
  // Active tab = white pill with colour border; Inactive = slate-blue tinted pill
  const TAB_BAR_BG = '#1E3A5F'; // same dark navy as header
  const TAB_INACTIVE_BG = 'rgba(255,255,255,0.10)';
  const TAB_INACTIVE_COL = 'rgba(255,255,255,0.72)';

  return (
    <div
      style={{
        minHeight: '100vh',
        background:
          'linear-gradient(160deg,#F7F3EC 0%,#FDFAF5 60%,#F0EDE6 100%)',
        fontFamily: "'Palatino Linotype','Book Antiqua',Georgia,serif",
        color: '#2C3E50',
      }}
    >
      {/* ══ STICKY HEADER + TABS ════════════════════════════════════════════ */}
      <div
        style={{
          background: 'linear-gradient(135deg,#1A3A5C 0%,#1e4880 100%)',
          position: 'sticky',
          top: 0,
          zIndex: 50,
          boxShadow: '0 4px 24px rgba(26,58,92,0.30)',
        }}
      >
        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          {/* ── Logo row ── */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '14px 14px 10px',
            }}
          >
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: 12,
                flexShrink: 0,
                background: 'linear-gradient(135deg,#E67E22,#F39C12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 22,
                boxShadow: '0 3px 10px rgba(230,126,34,0.45)',
              }}
            >
              🏔️
            </div>
            <div>
              <div
                style={{
                  fontSize: 17,
                  fontWeight: 'bold',
                  color: '#FFF8F0',
                  letterSpacing: 0.3,
                }}
              >
                Utsahi Family Trip
              </div>
              <div
                style={{
                  fontSize: 9,
                  color: 'rgba(255,248,240,0.50)',
                  letterSpacing: 2.2,
                  textTransform: 'uppercase',
                  marginTop: 1,
                }}
              >
                Dalhousie · June 11–14, 2025
              </div>
            </div>
            <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
              <div style={{ fontSize: 9, color: 'rgba(255,248,240,0.40)' }}>
                Hotel Moonglade
              </div>
              <div style={{ fontSize: 9, color: 'rgba(255,248,240,0.40)' }}>
                Banikhet
              </div>
            </div>
          </div>

          {/* ── Tab strip ── */}
          {/* Thin divider above tabs to separate from logo area */}
          <div
            style={{
              borderTop: '1px solid rgba(255,255,255,0.12)',
              background: 'rgba(0,0,0,0.18)', // distinctly darker than cream body
              padding: '6px 10px 0',
              display: 'flex',
              gap: 4,
              overflowX: 'auto',
            }}
          >
            {TOP_TABS.map((tab) => {
              const active = section === tab.id && !globalTab;
              const m = sectionMeta[tab.id];
              return (
                <button
                  key={tab.id}
                  onClick={() => switchSection(tab.id)}
                  style={{
                    flex: '0 0 auto',
                    minWidth: 0,
                    width: `calc(100% / ${TOP_TABS.length} - 4px)`,
                    padding: '7px 2px 8px',
                    border: 'none',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    borderRadius: '8px 8px 0 0',
                    // Active: white background, coloured text — pops clearly
                    // Inactive: semi-transparent white pill on dark strip
                    background: active ? 'white' : TAB_INACTIVE_BG,
                    color: active ? m.accent : TAB_INACTIVE_COL,
                    borderBottom: active
                      ? `3px solid ${m.accent}`
                      : '3px solid transparent',
                    transition: 'all 0.18s',
                  }}
                >
                  <div style={{ fontSize: 14, lineHeight: 1 }}>{tab.emoji}</div>
                  <div
                    style={{
                      fontWeight: 'bold',
                      fontSize: 10,
                      marginTop: 3,
                      letterSpacing: 0.2,
                      // Active text gets the accent colour; inactive stays readable white
                      color: active ? m.accent : TAB_INACTIVE_COL,
                    }}
                  >
                    {tab.short}
                  </div>
                  <div
                    style={{
                      fontSize: 8,
                      marginTop: 1,
                      color: active ? m.color + '99' : 'rgba(255,255,255,0.45)',
                      fontWeight: active ? 'bold' : 'normal',
                    }}
                  >
                    {tab.sub}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ══ SECTION HERO ════════════════════════════════════════════════════ */}
      {(isDay || isAlbum || isExpenses) && (
        <div
          style={{
            background: `linear-gradient(135deg,${meta.color}12 0%,${meta.color}06 100%)`,
            borderBottom: `3px solid ${meta.color}1A`,
            padding: '13px 14px',
          }}
        >
          <div
            style={{
              maxWidth: 680,
              margin: '0 auto',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: 11,
                flexShrink: 0,
                background: `linear-gradient(135deg,${meta.color},${meta.accent})`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 20,
                boxShadow: `0 3px 12px ${meta.color}40`,
              }}
            >
              {section === 'album'
                ? '📸'
                : section === 'expenses'
                ? '💰'
                : day?.emoji}
            </div>
            <div>
              <div
                style={{ fontSize: 15, fontWeight: 'bold', color: meta.color }}
              >
                {section === 'album' && 'Trip Album'}
                {section === 'expenses' && 'Trip Expenses'}
                {day && `Day ${day.id} — ${day.label}`}
              </div>
              <div style={{ fontSize: 10.5, color: '#7F8C8D', marginTop: 1 }}>
                {section === 'album' &&
                  'Upload & browse your trip photos on Google Drive'}
                {section === 'expenses' &&
                  'Track & split expenses fairly with Tricount'}
                {day && day.tagline}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ══ GLOBAL HEADER (food / checklist) ════════════════════════════════ */}
      {globalTab && (
        <div
          style={{
            background: 'white',
            borderBottom: '2px solid #EDE9E0',
            boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
            padding: '0 14px',
          }}
        >
          <div style={{ maxWidth: 680, margin: '0 auto' }}>
            <div
              style={{
                fontSize: 14,
                fontWeight: 'bold',
                color: '#2C3E50',
                padding: '12px 0 10px',
              }}
            >
              {isFood && '🫕 Local Himachali Food'}
              {isCheck && '🛒 Shopping Checklist'}
            </div>
          </div>
        </div>
      )}

      {/* ══ DAY SUB-TABS ════════════════════════════════════════════════════ */}
      {isDay && (
        <div
          style={{
            background: '#fff',
            borderBottom: '2px solid #EDE9E0',
            boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
          }}
        >
          <div style={{ maxWidth: 680, margin: '0 auto', display: 'flex' }}>
            {[
              { id: 'schedule', label: '📋 Schedule' },
              ...(day.eat.length ? [{ id: 'eat', label: '🍽️ Eat' }] : []),
              ...(day.shop.length ? [{ id: 'shop', label: '🛍️ Shop' }] : []),
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setDayTab(tab.id)}
                style={{
                  padding: '10px 14px',
                  border: 'none',
                  cursor: 'pointer',
                  background: 'transparent',
                  fontFamily: 'inherit',
                  whiteSpace: 'nowrap',
                  color: dayTab === tab.id ? meta.accent : '#7F8C8D',
                  borderBottom: `2.5px solid ${
                    dayTab === tab.id ? meta.accent : 'transparent'
                  }`,
                  fontSize: 12,
                  fontWeight: 'bold',
                  transition: 'all 0.18s',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ══ MAIN CONTENT ════════════════════════════════════════════════════ */}
      <div style={{ maxWidth: 680, margin: '0 auto', padding: '14px' }}>
        {/* ── SCHEDULE ── */}
        {isDay &&
          dayTab === 'schedule' &&
          day.timeline.map((stop, i) => {
            const exp = expandedStop === i;
            return (
              <div
                key={i}
                style={{
                  display: 'flex',
                  gap: 10,
                  cursor: stop.desc ? 'pointer' : 'default',
                }}
                onClick={() => stop.desc && setExpandedStop(exp ? null : i)}
              >
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    minWidth: 30,
                  }}
                >
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: '50%',
                      flexShrink: 0,
                      background: exp
                        ? `linear-gradient(135deg,${meta.accent},${meta.color})`
                        : meta.light,
                      border: `2px solid ${
                        exp ? meta.accent : meta.color + '25'
                      }`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 14,
                      transition: 'all 0.2s',
                      boxShadow: exp ? `0 0 10px ${meta.accent}45` : 'none',
                    }}
                  >
                    {stop.icon}
                  </div>
                  {i < day.timeline.length - 1 && (
                    <div
                      style={{
                        width: 2,
                        flexGrow: 1,
                        minHeight: 8,
                        background: `${meta.color}18`,
                        margin: '2px 0',
                      }}
                    />
                  )}
                </div>
                <div
                  style={{
                    flex: 1,
                    padding: '6px 12px 10px',
                    marginBottom: 6,
                    borderRadius: 10,
                    background: exp ? meta.light : 'white',
                    border: `1px solid ${exp ? meta.accent + '45' : '#EDE9E0'}`,
                    boxShadow: exp
                      ? `0 2px 12px ${meta.accent}18`
                      : '0 1px 3px rgba(0,0,0,0.04)',
                    transition: 'all 0.2s',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      flexWrap: 'wrap',
                    }}
                  >
                    <span
                      style={{
                        fontSize: 10,
                        color: '#95A5A6',
                        fontStyle: 'italic',
                        minWidth: 78,
                      }}
                    >
                      {stop.time}
                    </span>
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: 'bold',
                        color: '#2C3E50',
                        flex: 1,
                      }}
                    >
                      {stop.title}
                    </span>
                    <span
                      style={{
                        fontSize: 9,
                        padding: '2px 7px',
                        borderRadius: 999,
                        letterSpacing: 0.3,
                        whiteSpace: 'nowrap',
                        background: (tagColors[stop.tag] || '#666') + '16',
                        color: tagColors[stop.tag] || '#666',
                        border: `1px solid ${tagColors[stop.tag] || '#666'}28`,
                      }}
                    >
                      {stop.tag}
                    </span>
                  </div>
                  {stop.dist && (
                    <div
                      style={{
                        fontSize: 10,
                        color: meta.accent,
                        marginTop: 2,
                        fontWeight: 'bold',
                      }}
                    >
                      📍 {stop.dist}
                    </div>
                  )}
                  {exp && stop.desc && (
                    <div
                      style={{
                        marginTop: 8,
                        fontSize: 12,
                        color: '#5D6D7E',
                        lineHeight: 1.6,
                      }}
                    >
                      {stop.desc}
                    </div>
                  )}
                  {exp && stop.maps && (
                    <a
                      href={stop.maps}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        marginTop: 8,
                        fontSize: 11,
                        color: '#2E86C1',
                        background: '#EBF5FB',
                        padding: '5px 12px',
                        borderRadius: 6,
                        textDecoration: 'none',
                        border: '1px solid #AED6F1',
                        fontWeight: 'bold',
                      }}
                    >
                      🗺️ Open in Google Maps
                    </a>
                  )}
                </div>
              </div>
            );
          })}

        {/* ── EAT ── */}
        {isDay && dayTab === 'eat' && (
          <div>
            <div
              style={{
                fontSize: 11,
                color: '#95A5A6',
                marginBottom: 12,
                fontStyle: 'italic',
              }}
            >
              Tap Google Maps for directions
            </div>
            {day.eat.map((r, i) => (
              <div
                key={i}
                style={{
                  background: '#fff',
                  borderRadius: 12,
                  padding: '12px 14px',
                  marginBottom: 10,
                  border: `1px solid #EDE9E0`,
                  borderLeft: `4px solid ${meta.accent}`,
                  boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: 8,
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 'bold',
                        color: '#2C3E50',
                      }}
                    >
                      {r.name}
                    </div>
                    <div
                      style={{ fontSize: 11, color: '#95A5A6', marginTop: 2 }}
                    >
                      📍 {r.loc}
                    </div>
                    <div
                      style={{ fontSize: 12, color: '#5D6D7E', marginTop: 6 }}
                    >
                      <span style={{ color: meta.accent, fontWeight: 'bold' }}>
                        Must order:{' '}
                      </span>
                      {r.order}
                    </div>
                  </div>
                  <div
                    style={{
                      background: meta.light,
                      padding: '4px 8px',
                      borderRadius: 6,
                      fontSize: 12,
                      color: meta.color,
                      whiteSpace: 'nowrap',
                      border: `1px solid ${meta.accent}35`,
                      fontWeight: 'bold',
                      flexShrink: 0,
                    }}
                  >
                    {r.cost}
                  </div>
                </div>
                {r.maps && (
                  <a
                    href={r.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      marginTop: 8,
                      fontSize: 11,
                      color: '#2E86C1',
                      background: '#EBF5FB',
                      padding: '4px 10px',
                      borderRadius: 6,
                      textDecoration: 'none',
                      border: '1px solid #AED6F1',
                    }}
                  >
                    🗺️ Google Maps
                  </a>
                )}
              </div>
            ))}
          </div>
        )}

        {/* ── SHOP ── */}
        {isDay && dayTab === 'shop' && (
          <div>
            {day.shop.map((s, i) => (
              <div
                key={i}
                style={{
                  background: '#fff',
                  borderRadius: 12,
                  padding: '12px 14px',
                  marginBottom: 10,
                  border: '1px solid #EDE9E0',
                  borderLeft: '4px solid #8E44AD',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                }}
              >
                <div
                  style={{ fontSize: 14, fontWeight: 'bold', color: '#2C3E50' }}
                >
                  {s.name}
                </div>
                <div style={{ fontSize: 12, color: '#5D6D7E', marginTop: 6 }}>
                  {s.spec}
                </div>
                <div
                  style={{
                    display: 'inline-block',
                    marginTop: 8,
                    fontSize: 11,
                    background: '#F5EEF8',
                    padding: '3px 8px',
                    borderRadius: 6,
                    color: '#8E44AD',
                    border: '1px solid #D7BDE2',
                  }}
                >
                  💡 {s.tip}
                </div>
                {s.maps && (
                  <div>
                    <a
                      href={s.maps}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        marginTop: 8,
                        fontSize: 11,
                        color: '#2E86C1',
                        background: '#EBF5FB',
                        padding: '4px 10px',
                        borderRadius: 6,
                        textDecoration: 'none',
                        border: '1px solid #AED6F1',
                      }}
                    >
                      🗺️ Google Maps
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* ══ ALBUM ═══════════════════════════════════════════════════════════ */}
        {isAlbum && (
          <div>
            <div
              style={{
                borderRadius: 18,
                overflow: 'hidden',
                marginBottom: 16,
                boxShadow: '0 6px 28px rgba(15,81,50,0.18)',
              }}
            >
              <div
                style={{
                  background:
                    'linear-gradient(135deg,#0F5132 0%,#198754 60%,#20C997 100%)',
                  padding: '24px 20px 20px',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: 44, marginBottom: 6 }}>🏔️📸</div>
                <div
                  style={{
                    fontSize: 18,
                    fontWeight: 'bold',
                    color: 'white',
                    letterSpacing: 0.4,
                  }}
                >
                  Utsahi Family Trip Album
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: 'rgba(255,255,255,0.75)',
                    marginTop: 4,
                  }}
                >
                  Dalhousie · June 11–14, 2025
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: 8,
                    marginTop: 14,
                    flexWrap: 'wrap',
                  }}
                >
                  {[
                    'Day 1 Arrival',
                    'Day 2 Khajjiar',
                    'Day 3 Chamba',
                    'Memories',
                  ].map((l, i) => (
                    <div
                      key={i}
                      style={{
                        fontSize: 10,
                        padding: '3px 10px',
                        borderRadius: 999,
                        background: 'rgba(255,255,255,0.2)',
                        color: 'white',
                        border: '1px solid rgba(255,255,255,0.3)',
                      }}
                    >
                      {l}
                    </div>
                  ))}
                </div>
              </div>
              <div
                style={{
                  background: 'white',
                  padding: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <a
                  href={DRIVE_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 10,
                    width: '100%',
                    padding: '15px',
                    borderRadius: 12,
                    boxSizing: 'border-box',
                    background: 'linear-gradient(135deg,#0F5132,#198754)',
                    color: 'white',
                    fontSize: 15,
                    fontWeight: 'bold',
                    textDecoration: 'none',
                    boxShadow: '0 4px 16px rgba(15,81,50,0.35)',
                    letterSpacing: 0.3,
                  }}
                >
                  <span style={{ fontSize: 22 }}>📤</span> Upload Your Photos
                </a>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 10,
                    background: '#F0FFF4',
                    borderRadius: 10,
                    padding: '12px 14px',
                    border: '1px solid #A3D9B0',
                    width: '100%',
                    boxSizing: 'border-box',
                  }}
                >
                  <span style={{ fontSize: 18, flexShrink: 0 }}>ℹ️</span>
                  <div
                    style={{ fontSize: 11, color: '#155724', lineHeight: 1.6 }}
                  >
                    <b>How to use:</b>
                    <br />
                    1. Tap <b>Upload Your Photos</b> — opens Google Drive
                    <br />
                    2. Upload photos directly to the shared folder
                    <br />
                    3. Everyone in the group can view & download all photos
                  </div>
                </div>
              </div>
            </div>
            <a
              href={DRIVE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                background: 'white',
                borderRadius: 14,
                padding: '14px 16px',
                textDecoration: 'none',
                border: '2px solid #A3D9B0',
                boxShadow: '0 2px 10px rgba(15,81,50,0.1)',
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 10,
                  flexShrink: 0,
                  background: 'linear-gradient(135deg,#D1E7DD,#A3D9B0)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 22,
                }}
              >
                🖼️
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{ fontSize: 14, fontWeight: 'bold', color: '#0F5132' }}
                >
                  Browse All Photos
                </div>
                <div style={{ fontSize: 11, color: '#6C8C74', marginTop: 2 }}>
                  View, download & enjoy everyone's memories
                </div>
              </div>
              <div style={{ fontSize: 18, color: '#198754' }}>→</div>
            </a>
            <div
              style={{
                background: '#FFF8E7',
                borderRadius: 12,
                padding: '12px 14px',
                marginTop: 14,
                border: '1px solid #FFD970',
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 'bold',
                  color: '#856404',
                  marginBottom: 6,
                }}
              >
                📌 Tips for a great album
              </div>
              {[
                'Add a caption or date when uploading so photos are easy to find',
                'Create sub-folders: Day 1, Day 2, Day 3 inside the shared drive',
                'Videos are welcome too — relive those Khajjiar horse rides!',
                'Use Google Photos if you prefer auto-backup from your phone',
              ].map((t, i) => (
                <div
                  key={i}
                  style={{
                    fontSize: 11,
                    color: '#664d03',
                    lineHeight: 1.5,
                    paddingLeft: 14,
                    position: 'relative',
                    marginBottom: 3,
                  }}
                >
                  <span style={{ position: 'absolute', left: 0 }}>•</span>
                  {t}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══ EXPENSES ════════════════════════════════════════════════════════ */}
        {isExpenses && (
          <div>
            <div
              style={{
                borderRadius: 18,
                overflow: 'hidden',
                marginBottom: 16,
                boxShadow: '0 6px 28px rgba(26,58,92,0.16)',
              }}
            >
              <div
                style={{
                  background:
                    'linear-gradient(135deg,#1A3A5C 0%,#2E86C1 70%,#5DADE2 100%)',
                  padding: '24px 20px 22px',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: 44, marginBottom: 6 }}>💰</div>
                <div
                  style={{
                    fontSize: 18,
                    fontWeight: 'bold',
                    color: 'white',
                    letterSpacing: 0.4,
                  }}
                >
                  Trip Expenses
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: 'rgba(255,255,255,0.7)',
                    marginTop: 4,
                  }}
                >
                  Track & split all expenses fairly with Tricount
                </div>
              </div>
              <div style={{ background: 'white', padding: '20px' }}>
                <a
                  href={TRICOUNT_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 10,
                    width: '100%',
                    padding: '16px',
                    borderRadius: 12,
                    boxSizing: 'border-box',
                    background: 'linear-gradient(135deg,#1A3A5C,#2E86C1)',
                    color: 'white',
                    fontSize: 15,
                    fontWeight: 'bold',
                    textDecoration: 'none',
                    boxShadow: '0 4px 16px rgba(26,58,92,0.35)',
                    letterSpacing: 0.3,
                  }}
                >
                  <span style={{ fontSize: 22 }}>📊</span> Open Tricount — Split
                  Expenses
                </a>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 10,
                    marginTop: 14,
                    background: '#EBF5FB',
                    borderRadius: 10,
                    padding: '12px 14px',
                    border: '1px solid #AED6F1',
                  }}
                >
                  <span style={{ fontSize: 18, flexShrink: 0 }}>ℹ️</span>
                  <div
                    style={{ fontSize: 11, color: '#1A5276', lineHeight: 1.6 }}
                  >
                    <b>How to use:</b>
                    <br />
                    1. Tap <b>Open Tricount</b> above
                    <br />
                    2. Add an expense whenever someone pays for the group
                    <br />
                    3. Tricount automatically calculates who owes whom
                    <br />
                    4. Settle up at the end of the trip!
                  </div>
                </div>
              </div>
            </div>
            <div
              style={{
                background: 'white',
                borderRadius: 14,
                padding: '14px 16px',
                border: '1px solid #EDE9E0',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 'bold',
                  color: '#2C3E50',
                  marginBottom: 12,
                }}
              >
                💡 Common expense categories
              </div>
              {[
                {
                  icon: '🚌',
                  label: 'Transport',
                  desc: 'Bus fuel, tolls, parking',
                },
                {
                  icon: '🏨',
                  label: 'Hotel',
                  desc: 'Hotel Moonglade, Banikhet',
                },
                {
                  icon: '🍽️',
                  label: 'Food & Dining',
                  desc: 'Restaurants, dhabas, snacks',
                },
                {
                  icon: '🎡',
                  label: 'Activities',
                  desc: 'Boating, horse riding, paragliding, entry fees',
                },
                {
                  icon: '🛍️',
                  label: 'Shopping',
                  desc: 'Shawls, Chamba Chappals, souvenirs',
                },
                {
                  icon: '⛽',
                  label: 'Misc / Fuel',
                  desc: 'Any other shared expenses',
                },
              ].map((c, i, arr) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '8px 0',
                    borderBottom:
                      i < arr.length - 1 ? '1px solid #F4F0E8' : 'none',
                  }}
                >
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 8,
                      flexShrink: 0,
                      background: '#F4F6F8',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 17,
                    }}
                  >
                    {c.icon}
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 'bold',
                        color: '#2C3E50',
                      }}
                    >
                      {c.label}
                    </div>
                    <div style={{ fontSize: 11, color: '#95A5A6' }}>
                      {c.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div
              style={{
                background: '#FFF8E7',
                borderRadius: 12,
                padding: '12px 14px',
                border: '1px solid #FFD970',
              }}
            >
              <div style={{ fontSize: 11, color: '#664d03', lineHeight: 1.6 }}>
                <b>📌 Tip:</b> Add expenses in real-time as you spend — it's
                easy to forget later! Take a photo of the bill and add the
                amount to Tricount immediately.
              </div>
            </div>
          </div>
        )}

        {/* ══ GLOBAL: LOCAL FOOD ══════════════════════════════════════════════ */}
        {isFood &&
          localFood.map((f, i) => (
            <div
              key={i}
              style={{
                background: '#fff',
                border: '1px solid #EDE9E0',
                borderRadius: 10,
                padding: '10px 12px',
                marginBottom: 8,
                display: 'flex',
                gap: 10,
                boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
              }}
            >
              <div style={{ fontSize: 18, marginTop: 1 }}>
                {f.veg ? '🟢' : '🔴'}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span
                    style={{
                      fontSize: 14,
                      fontWeight: 'bold',
                      color: '#2C3E50',
                    }}
                  >
                    {f.dish}
                  </span>
                  <span
                    style={{
                      fontSize: 9,
                      padding: '1px 6px',
                      borderRadius: 999,
                      background: f.veg ? '#E9F7EF' : '#FDEDEC',
                      color: f.veg ? '#1E8449' : '#C0392B',
                      border: `1px solid ${f.veg ? '#A9DFBF' : '#F1948A'}`,
                    }}
                  >
                    {f.veg ? 'VEG' : 'NON-VEG'}
                  </span>
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: '#5D6D7E',
                    marginTop: 4,
                    lineHeight: 1.5,
                  }}
                >
                  {f.desc}
                </div>
                <div style={{ fontSize: 11, color: '#E67E22', marginTop: 4 }}>
                  📍 {f.where}
                </div>
              </div>
            </div>
          ))}

        {/* ══ GLOBAL: CHECKLIST ═══════════════════════════════════════════════ */}
        {isCheck && (
          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 14,
              }}
            >
              <div
                style={{ fontSize: 12, color: '#7F8C8D', fontStyle: 'italic' }}
              >
                Tap to check off as you buy
              </div>
              <div
                style={{
                  fontSize: 12,
                  padding: '4px 12px',
                  borderRadius: 999,
                  background: '#F5EEF8',
                  color: '#8E44AD',
                  border: '1px solid #D7BDE2',
                  fontWeight: 'bold',
                }}
              >
                {checkedCount}/{shoppingList.length} bought
              </div>
            </div>
            {shoppingList.map((s, i) => {
              const bought = checkedItems[s.item];
              return (
                <div
                  key={i}
                  onClick={() =>
                    setCheckedItems((p) => ({ ...p, [s.item]: !p[s.item] }))
                  }
                  style={{
                    display: 'flex',
                    gap: 10,
                    alignItems: 'flex-start',
                    padding: '10px 12px',
                    borderRadius: 10,
                    marginBottom: 8,
                    cursor: 'pointer',
                    background: bought ? '#EAFAF1' : 'white',
                    border: `1px solid ${bought ? '#A9DFBF' : '#EDE9E0'}`,
                    opacity: bought ? 0.65 : 1,
                    transition: 'all 0.2s',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
                  }}
                >
                  <div
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: 6,
                      flexShrink: 0,
                      marginTop: 1,
                      background: bought ? '#27AE60' : 'transparent',
                      border: `2px solid ${bought ? '#27AE60' : '#BDC3C7'}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 13,
                      color: 'white',
                      transition: 'all 0.2s',
                    }}
                  >
                    {bought ? '✓' : ''}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 'bold',
                        color: bought ? '#95A5A6' : '#2C3E50',
                        textDecoration: bought ? 'line-through' : 'none',
                      }}
                    >
                      {s.item}
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        gap: 8,
                        marginTop: 4,
                        flexWrap: 'wrap',
                      }}
                    >
                      <span style={{ fontSize: 11, color: '#95A5A6' }}>
                        {s.where}
                      </span>
                      <span
                        style={{
                          fontSize: 11,
                          color: '#E67E22',
                          fontWeight: 'bold',
                        }}
                      >
                        {s.price}
                      </span>
                    </div>
                    <div
                      style={{
                        fontSize: 11,
                        color: '#BDC3C7',
                        marginTop: 2,
                        fontStyle: 'italic',
                      }}
                    >
                      {s.note}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      {/* end main content */}

      {/* ══ BOTTOM NAV — only Food & Checklist ══════════════════════════════ */}
      <div
        style={{
          position: 'sticky',
          bottom: 0,
          zIndex: 50,
          background: 'white',
          borderTop: '2px solid #EDE9E0',
          padding: '8px 14px 10px',
          boxShadow: '0 -4px 16px rgba(0,0,0,0.08)',
        }}
      >
        <div
          style={{ maxWidth: 680, margin: '0 auto', display: 'flex', gap: 8 }}
        >
          {[
            { id: 'food', label: '🫕 Local Food', col: '#E67E22' },
            {
              id: 'checklist',
              label: `🛒 Checklist${
                checkedCount > 0 ? ` (${checkedCount})` : ''
              }`,
              col: '#8E44AD',
            },
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => toggleGlobal(btn.id)}
              style={{
                flex: 1,
                padding: '9px 6px',
                borderRadius: 10,
                border: 'none',
                cursor: 'pointer',
                background: globalTab === btn.id ? `${btn.col}14` : '#F2EDE4',
                color: globalTab === btn.id ? btn.col : '#7F8C8D',
                fontSize: 12,
                fontFamily: 'inherit',
                fontWeight: 'bold',
                border: `1.5px solid ${
                  globalTab === btn.id ? btn.col + '55' : '#DDD6CC'
                }`,
                transition: 'all 0.18s',
              }}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
