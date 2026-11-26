import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft, ArrowRight, ArrowUpRight, ArrowLeftRight, BadgeCheck, Bell,
  CalendarDays, Check, ChevronDown, ChevronUp, CircleDollarSign,
  Clock3, Compass, Download, FileCheck2, FileText, Globe2, Headphones,
  HeartHandshake, Hotel, LayoutDashboard, ListFilter, LockKeyhole, LogOut,
  Mail, MapPin, Menu, MessageCircle, Minus, MoreHorizontal, Navigation, Pencil,
  PhoneCall, Plane, Plus, Search, Send, Settings2, ShieldCheck,
  SlidersHorizontal, Sparkles, TrendingUp, UserRound, Users, X, Zap,
  CarFront, Coffee, Gauge, Ruler, Briefcase, Wifi, Cpu,
} from 'lucide-react';

const IMAGES = {
  hero: 'https://framerusercontent.com/images/5Hv5K48Mn8saYhkRWMoyeu06vM.png?width=2081&height=1800',
  difference: 'https://framerusercontent.com/images/iEBnM3iJQeOgg2rrLr9f8t3t6I.jpg?width=2400&height=1800',
  experience: 'https://framerusercontent.com/images/KCRHAIL9qHKYv8p9z5nAjGxxuDU.jpg?width=2400&height=1489',
  cabin: 'https://framerusercontent.com/images/nqme2OSkKXzS2dMKbj7iKqaP0Y.jpg?width=1200&height=900',
  booking: 'https://framerusercontent.com/images/KvysRhmaPy70TuQF1xGXCrM2c.jpg?width=2400&height=1600',
  membership: 'https://framerusercontent.com/images/6baQWeOpq1BoAgnRDIU967Q2uQ.jpg?width=2000&height=1500',
  support: 'https://framerusercontent.com/images/rFCFwwOmrbX9dbNiETO1cglf08w.jpg?width=1800&height=2200',
  thumb1: 'https://framerusercontent.com/images/zTPhS4NLmiPuwAp7Gj7X4Ta9PJ8.jpg?width=800&height=600',
  thumb2: 'https://framerusercontent.com/images/YWqqynXU8lk3SD0XScnDkGUA.jpg?width=800&height=600',
  thumb3: 'https://framerusercontent.com/images/Xiq8F2kOGmQGuCOvI1NpikSOEo.jpg?width=800&height=600',
  finalCta: 'https://framerusercontent.com/images/Fmb3A2lTRzBoo7lTKJ86pCZuVKg.jpg?width=2400&height=1600',
};

const FLEET_GALLERY = [
  IMAGES.experience,
  IMAGES.difference,
  IMAGES.membership,
  IMAGES.booking,
  IMAGES.thumb1,
  IMAGES.thumb2,
  IMAGES.thumb3,
  IMAGES.finalCta,
];

const OPERATOR_CATEGORIES = [
  { id: 'All Operators', label: 'All Operators' },
  { id: 'Private Jet Operators (NSOP)', label: 'Private Jet Operators' },
  { id: 'VIP Helicopter Operators', label: 'VIP Helicopters' },
  { id: 'Commercial Airliner Group Charters', label: 'Commercial Group Charters' },
];

const OPERATORS = [
  {
    slug: 'taj-air',
    name: 'Taj Air',
    wordmark: 'TAJ AIR',
    submark: 'TATA GROUP AVIATION',
    logoMeta: 'Mumbai · 4 Aircraft',
    category: 'Private Jet Operators (NSOP)',
    badge: 'DGCA NSOP · Tata Group',
    baseHub: 'Mumbai (VABB)',
    fleetSummary: 'Dassault Falcon 2000LX · Executive Heavy Jets',
    description: 'Tata Group’s flagship private aviation arm delivering bespoke long-range executive charter and private lounge handling out of Mumbai.',
    indicativeRate: 'From ₹ 4.20L / hr',
    homeSpecsLine: 'Heavy Jet · Dassault Falcon 2000LX',
    homeSubLabel: '₹ 4.20L / hr · Indicative wet-lease rate',
    image: '/fleet-falcon-2000lxs.jpg',
  },
  {
    slug: 'karnavati-aviation',
    name: 'Karnavati Aviation',
    wordmark: 'KARNAVATI',
    submark: 'AVIATION',
    logoMeta: 'Ahmedabad & Mumbai · 10 Aircraft',
    category: 'Private Jet Operators (NSOP)',
    badge: 'DGCA NSOP · Active',
    baseHub: 'Ahmedabad & Mumbai',
    fleetSummary: '10 Aircraft · Bombardier Global 6500, Embraer Legacy 650, Challenger 605, Pilatus PC-24',
    description: 'One of India’s premier business jet fleets operating ultra-long-range intercontinental cabins and versatile short-runway executive jets.',
    indicativeRate: 'From ₹ 2.40L / hr',
    homeSpecsLine: '10 Aircraft · Global 6500 & Legacy 650',
    homeSubLabel: '₹ 2.40L / hr · Indicative wet-lease rate',
    image: '/hero-jet-twilight.jpg',
  },
  {
    slug: 'vsr-ventures',
    name: 'VSR Ventures',
    wordmark: 'VSR VENTURES',
    submark: 'EXECUTIVE CHARTER',
    logoMeta: 'New Delhi · 14 Aircraft',
    category: 'Private Jet Operators (NSOP)',
    badge: 'DGCA NSOP · Active',
    baseHub: 'New Delhi (VIDP)',
    fleetSummary: '14 Aircraft · Embraer Legacy 600, Learjet 45XR, Beechcraft King Air B200',
    description: 'High-frequency domestic and international executive charter fleet specializing in rapid-dispatch corporate missions across India and the Middle East.',
    indicativeRate: 'From ₹ 1.85L / hr',
    homeSpecsLine: '14 Aircraft · Legacy 600 & Learjet 45XR',
    homeSubLabel: '₹ 1.85L / hr · Indicative wet-lease rate',
    image: '/fleet-legacy-650.jpg',
  },
  {
    slug: 'air-charter-services',
    name: 'Air Charter Services (ACS)',
    wordmark: 'ACS',
    submark: 'AIR CHARTER SERVICES',
    logoMeta: 'New Delhi · 11 Aircraft',
    category: 'Private Jet Operators (NSOP)',
    badge: 'DGCA NSOP · Active',
    baseHub: 'New Delhi (VIDP)',
    fleetSummary: '11 Aircraft · Dassault Falcon 6X, Hawker 850XP, Super King Air B200, Agusta A109S',
    description: 'Established fixed-wing and rotary charter operator offering wide-cabin international jets alongside regional turboprops and VIP helicopters.',
    indicativeRate: 'From ₹ 1.95L / hr',
    image: '/fleet-cj4-gen2.jpg',
  },
  {
    slug: 'indo-pacific-aviation',
    name: 'Indo Pacific Aviation',
    wordmark: 'INDO PACIFIC',
    submark: 'AVIATION',
    logoMeta: 'New Delhi & Mumbai · 10 Aircraft',
    category: 'Private Jet Operators (NSOP)',
    badge: 'DGCA NSOP · Active',
    baseHub: 'New Delhi & Mumbai',
    fleetSummary: '10 Aircraft · Bombardier Global 6000, Challenger 605, Cessna Citation XLS+',
    description: 'Institutional corporate aviation operator trusted by global principals for non-stop intercontinental range and multi-city roadshows.',
    indicativeRate: 'From ₹ 2.60L / hr',
    image: '/9dc1c5af-e7bb-4ba6-807a-c25751363406.png',
  },
  {
    slug: 'club-one-air',
    name: 'AR Airways (Club One Air)',
    wordmark: 'CLUB ONE AIR',
    submark: 'AR AIRWAYS',
    logoMeta: 'New Delhi & Mumbai · 7 Aircraft',
    category: 'Private Jet Operators (NSOP)',
    badge: 'DGCA NSOP · Active',
    baseHub: 'New Delhi & Mumbai',
    fleetSummary: '7 Aircraft · Dassault Falcon 2000, Cessna Citation 560XL',
    description: 'India’s oldest fractional and executive jet charter operator delivering high-availability midsize and heavy-jet dispatch across metro hubs.',
    indicativeRate: 'From ₹ 2.30L / hr',
    image: '/fleet-phenom-300e.jpg',
  },
  {
    slug: 'poonawalla-aviation',
    name: 'Poonawalla Aviation',
    wordmark: 'POONAWALLA',
    submark: 'AVIATION',
    logoMeta: 'Pune & Mumbai · 6 Aircraft',
    category: 'Private Jet Operators (NSOP)',
    badge: 'DGCA NSOP · Active',
    baseHub: 'Pune & Mumbai',
    fleetSummary: '6 Aircraft · Bombardier Global 6000, Gulfstream G550, Airbus H145',
    description: 'Ultra-high-specification corporate fleet operating flagship long-range business jets and twin-engine VIP helicopters out of Western India.',
    indicativeRate: 'From ₹ 4.80L / hr',
    image: '/fleet-hero-banner.jpg',
  },
  {
    slug: 'global-vectra',
    name: 'Global Vectra Helicorp',
    wordmark: 'GLOBAL VECTRA',
    submark: 'HELICORP',
    logoMeta: 'Mumbai & Delhi · 25 Helicopters',
    category: 'VIP Helicopter Operators',
    badge: 'DGCA NSOP · Largest Rotary Fleet',
    baseHub: 'Mumbai & Delhi',
    fleetSummary: '25 Helicopters · Bell 412, Airbus H135, AgustaWestland AW139',
    description: 'India’s largest private helicopter operator providing twin-engine IFR offshore, corporate point-to-point, and VIP heliport transfers.',
    indicativeRate: 'From ₹ 1.45L / hr',
    image: '/fleet-vip-helicopter.jpg',
  },
  {
    slug: 'heligo-charters',
    name: 'Heligo Charters',
    wordmark: 'HELIGO',
    submark: 'CHARTERS',
    logoMeta: 'Mumbai · 16 Helicopters',
    category: 'VIP Helicopter Operators',
    badge: 'DGCA NSOP · Active',
    baseHub: 'Mumbai (Juhu & VABB)',
    fleetSummary: '16 Helicopters · Airbus H145, Airbus Dauphin AS365 N3, Bell 412',
    description: 'All-weather twin-engine VIP helicopter operator specializing in executive airport-to-city transfers, industrial site visits, and coastal routes.',
    indicativeRate: 'From ₹ 1.40L / hr',
    image: '/fleet-bell-412.jpg',
  },
  {
    slug: 'air-india-charters',
    name: 'Air India Group Charters',
    wordmark: 'AIR INDIA',
    submark: 'GROUP CHARTERS',
    logoMeta: 'New Delhi & Mumbai · Full-Plane AOC',
    category: 'Commercial Airliner Group Charters',
    badge: 'Scheduled AOC · Full Aircraft Charter',
    baseHub: 'New Delhi & Mumbai',
    fleetSummary: 'Airbus A320neo (180 Pax), Boeing 787-8 Dreamliner (256 Pax)',
    description: 'Dedicated full-aircraft commercial charters for international corporate delegations, diplomatic missions, and large-scale destination events.',
    indicativeRate: 'Custom Sector Quote',
    image: '/fleet-boeing-787.jpg',
  },
  {
    slug: 'indigo-charters',
    name: 'IndiGo Charter Services',
    wordmark: 'INDIGO',
    submark: 'CHARTER SERVICES',
    logoMeta: 'Delhi & Bengaluru · Full-Plane AOC',
    category: 'Commercial Airliner Group Charters',
    badge: 'Scheduled AOC · Full Aircraft Charter',
    baseHub: 'Gurugram, Delhi & Bengaluru',
    fleetSummary: 'Airbus A320neo (186 Pax), ATR 72-600 (78 Pax)',
    description: 'High-punctuality domestic and short-haul international group charters connecting metro hubs and Tier-2/Tier-3 regional airports.',
    indicativeRate: 'Custom Sector Quote',
    image: '/fleet-a320neo.jpg',
  },
  {
    slug: 'spicejet-charters',
    name: 'SpiceJet Charter Services',
    wordmark: 'SPICEJET',
    submark: 'CHARTER SERVICES',
    logoMeta: 'Gurugram & Delhi · Full-Plane AOC',
    category: 'Commercial Airliner Group Charters',
    badge: 'Scheduled AOC · Full Aircraft Charter',
    baseHub: 'Gurugram & New Delhi',
    fleetSummary: 'Boeing 737-800 (189 Pax), De Havilland Dash 8 Q400 (78 Pax)',
    description: 'Flexible full-plane passenger and MICE charters engineered for large corporate offsites, sports teams, and regional airfield access.',
    indicativeRate: 'Custom Sector Quote',
    image: '/fleet-atr-72.jpg',
  },
];

const homeFaqs = [
  { q: 'What is private jet charter with La Castle?', a: 'La Castle is an enquiry-led private aviation concierge marketplace. Rather than a self-service checkout, we pair your itinerary with vetted charter operators, side-by-side indicative pricing, and a dedicated coordinator who arranges everything offline.' },
  { q: 'How do I request a flight or compare operator rates?', a: 'You can inspect verified DGCA NSOP operators and technical aircraft specs across our Operators and Fleet directories, or share your route and dates with our desk. A La Castle Flight Director responds within 30 minutes with tailored options.' },
  { q: 'Does sending a request confirm my booking?', a: 'No. Submitting a request or message carries zero obligation and no online payment. Your booking is only confirmed once you review the tailored proposal, operator terms, and finalize arrangements offline with your coordinator.' },
  { q: 'Can I choose my own departure time?', a: 'Yes. Private charter is planned around your schedule. Tell us your ideal departure window and we coordinate slots, FBO lounge access, and crew readiness around your timing.' },
  { q: 'Can you help with multi-city itineraries and ground stays?', a: 'Absolutely. Beyond the aircraft, our concierge team coordinates multi-leg routings, tarmac or helipad transfers, preferred hotel stays, catering, and visa guidance through vetted partners.' },
  { q: 'How is charter pricing calculated?', a: 'Prices shown on operator profiles and aircraft cards are indicative starting points. Final quotes reflect aircraft category, sector length, positioning, airport handling, taxes, and any bespoke cabin or ground requests.' },
  { q: 'What does “verified operator” mean on La Castle?', a: 'Every operator in our directory holds an active DGCA NSOP or Scheduled AOC and undergoes review of operating licences, hull and liability insurance, safety history, fleet maintenance records, and service consistency.' },
  { q: 'Who do I contact if my plans change?', a: 'Your named La Castle Flight Director remains your single point of contact from enquiry through touchdown, handling schedule shifts, passenger updates, or cancellation guidance directly.' },
];

const enquiries = [
  { id: 'LC-2481', initials: 'AK', name: 'Arjun Kapoor', route: 'Mumbai → Dubai', date: '18–21 Nov 2026', passengers: '6 guests', vendor: 'Taj Air', status: 'New', statusTone: 'new', value: '₹ 16.8L', assignee: 'Maya R.' },
  { id: 'LC-2479', initials: 'LM', name: 'Leena Mehta', route: 'Delhi → London', date: '03–09 Dec 2026', passengers: '10 guests', vendor: 'Karnavati Aviation', status: 'Quote sent', statusTone: 'quote', value: '₹ 58.0L', assignee: 'Daniel S.' },
  { id: 'LC-2475', initials: 'RS', name: 'Rohan Shah', route: 'Delhi → Bengaluru', date: '26–29 Nov 2026', passengers: '6 guests', vendor: 'VSR Ventures', status: 'Contacted', statusTone: 'contacted', value: '₹ 9.2L', assignee: 'Maya R.' },
  { id: 'LC-2468', initials: 'NS', name: 'Nisha Sethi', route: 'Mumbai → Singapore', date: '12–15 Jan 2027', passengers: '8 guests', vendor: 'Indo Pacific Aviation', status: 'Negotiation', statusTone: 'negotiation', value: '₹ 24.5L', assignee: 'Ibrahim K.' },
  { id: 'LC-2459', initials: 'VD', name: 'Vikram Dutta', route: 'Mumbai → Pune', date: '28 Nov 2026', passengers: '5 guests', vendor: 'Global Vectra Helicorp', status: 'Confirmed', statusTone: 'confirmed', value: '₹ 2.9L', assignee: 'Daniel S.' },
  { id: 'LC-2450', initials: 'TM', name: 'Tara Menon', route: 'Delhi → Udaipur', date: '05–08 Dec 2026', passengers: '180 guests', vendor: 'IndiGo Charter Services', status: 'Completed', statusTone: 'completed', value: '₹ 38.0L', assignee: 'Maya R.' },
];

const FLEET_CATEGORIES = [
  'All Aircraft',
  'Light Jets',
  'Midsize & Super-Midsize',
  'Heavy & Ultra-Long Range',
  'VIP Helicopters',
  'Commercial Airliners',
];

const FLEET_AIRCRAFT = [
  {
    id: 'bombardier-global-6500',
    name: 'Bombardier Global 6500',
    eyebrowLabel: 'HEAVY & ULTRA-LONG RANGE JET',
    operators: ['karnavati-aviation', 'indo-pacific-aviation', 'poonawalla-aviation'],
    category: 'Heavy & Ultra-Long Range',
    fleetClass: 'Ultra-Long-Range Flagship Jet',
    auditBadge: 'DGCA NSOP · Audited',
    image: '/hero-jet-twilight.jpg',
    hourlyRate: '₹ 6.80L / hr',
    passengers: 'Up to 14 Pax',
    passengersShort: '14 Pax',
    cruiseSpeed: '513 kts (950 km/h · Mach 0.90)',
    cruiseSpeedShort: '513 kts',
    range: '6,600 nm (12,223 km)',
    rangeShort: '6,600 nm',
    propulsionSummary: '2 × Rolls-Royce Pearl 15 Turbofans (15,125 lbf thrust each)',
    engineModel: '2 × Rolls-Royce Pearl 15 Turbofans',
    thrust: '15,125 lbf thrust each',
    serviceCeiling: '51,000 ft',
    runwayLabel: 'Minimum Takeoff Runway',
    runwayRequired: '6,370 ft',
    cabinHeight: '6.2 ft (1.88 m)',
    cabinWidth: '7.9 ft (2.41 m)',
    cabinLength: '43.3 ft (13.18 m)',
    cabinDimensions: '6.2 ft H × 7.9 ft W × 43.3 ft L (3 living zones + private stateroom)',
    seatingConfig: 'Up to 14 Pax · 3 living zones, private rear stateroom & up to 7 sleeping berths',
    baggageCapacity: '195 cu ft (Up to 18 full-size suitcases)',
    wifiSystem: 'Ka-Band / Starlink Global High-Speed Wi-Fi',
    avionicsSuite: 'Bombardier Vision Flight Deck · Synthetic Vision · HEPA air filtration',
    crewComplement: '2 Captain-Rated Pilots + Augmented Crew + 1–2 Flight Attendants',
    safetyStandard: 'DGCA NSOP / ARGUS / Wyvern Audited',
    exampleRoutes: [
      { route: 'Mumbai → London', duration: '9h 15m' },
      { route: 'Delhi → New York', duration: '14h 10m' },
      { route: 'Delhi → Tokyo', duration: '7h 15m' },
      { route: 'Mumbai → Geneva', duration: '8h 45m' },
    ],
  },
  {
    id: 'dassault-falcon-2000lx',
    name: 'Dassault Falcon 6X / 2000LX',
    eyebrowLabel: 'HEAVY & ULTRA-LONG RANGE JET',
    operators: ['taj-air', 'air-charter-services', 'club-one-air'],
    category: 'Heavy & Ultra-Long Range',
    fleetClass: 'Large-Cabin Heavy Business Jet',
    auditBadge: 'DGCA NSOP · Audited',
    image: '/fleet-falcon-2000lxs.jpg',
    hourlyRate: '₹ 4.20L / hr',
    passengers: '10–12 Pax',
    passengersShort: '10–12 Pax',
    cruiseSpeed: '482 kts (893 km/h · Mach 0.84)',
    cruiseSpeedShort: '482 kts',
    range: '4,000–5,500 nm (7,408–10,186 km)',
    rangeShort: '4,000–5,500 nm',
    propulsionSummary: '2 × Pratt & Whitney PW308C / PW812D Turbofans (7,000–13,500 lbf thrust each)',
    engineModel: '2 × Pratt & Whitney PW308C / PW812D Turbofans',
    thrust: '7,000–13,500 lbf thrust each',
    serviceCeiling: '47,000–51,000 ft',
    runwayLabel: 'Minimum Takeoff Runway',
    runwayRequired: '4,675 ft (Steep-approach certified for London City / Lugano)',
    cabinHeight: '6.2–6.5 ft (1.88–1.98 m)',
    cabinWidth: '7.7–8.5 ft (2.34–2.58 m)',
    cabinLength: '26.2–40.3 ft (7.98–12.30 m)',
    cabinDimensions: '6.2–6.5 ft H × 7.7–8.5 ft W × 26.2–40.3 ft L',
    seatingConfig: '10–12 Pax · Acoustic-quiet widebody cabin + 4–6 flat-bed berths',
    baggageCapacity: '131–155 cu ft (Up to 14–16 large suitcases)',
    wifiSystem: 'FalconCabin HD+ Ka-Band High-Speed Wi-Fi',
    avionicsSuite: 'Dassault EASy Digital Flight Deck · Head-Up Display · Steep-approach',
    crewComplement: '2 Captain-Rated Pilots + 1 Dedicated Flight Attendant',
    safetyStandard: 'DGCA NSOP / ARGUS / Wyvern Audited',
    exampleRoutes: [
      { route: 'Mumbai → Geneva', duration: '8h 10m' },
      { route: 'Delhi → Frankfurt', duration: '7h 50m' },
      { route: 'Mumbai → Singapore', duration: '5h 15m' },
      { route: 'Bengaluru → Dubai', duration: '3h 50m' },
    ],
  },
  {
    id: 'embraer-legacy-650',
    name: 'Embraer Legacy 650 / 600',
    eyebrowLabel: 'HEAVY & ULTRA-LONG RANGE JET',
    operators: ['karnavati-aviation', 'vsr-ventures'],
    category: 'Heavy & Ultra-Long Range',
    fleetClass: 'Large-Cabin Heavy Jet',
    auditBadge: 'DGCA NSOP · Audited',
    image: '/fleet-legacy-650.jpg',
    hourlyRate: '₹ 3.60L / hr',
    passengers: 'Up to 13 Pax',
    passengersShort: '13 Pax',
    cruiseSpeed: '459 kts (850 km/h · Mach 0.80)',
    cruiseSpeedShort: '459 kts',
    range: '3,900 nm (7,223 km)',
    rangeShort: '3,900 nm',
    propulsionSummary: '2 × Rolls-Royce AE 3007A2 Turbofans (9,020 lbf thrust each)',
    engineModel: '2 × Rolls-Royce AE 3007A2 Turbofans',
    thrust: '9,020 lbf thrust each',
    serviceCeiling: '41,000 ft',
    runwayLabel: 'Minimum Takeoff Runway',
    runwayRequired: '5,614 ft',
    cabinHeight: '6.0 ft (1.83 m)',
    cabinWidth: '6.9 ft (2.11 m)',
    cabinLength: '42.4 ft (12.95 m)',
    cabinDimensions: '6.0 ft H × 6.9 ft W × 42.4 ft L (3 cabin zones)',
    seatingConfig: 'Up to 13 Pax · 3 distinct cabin zones, conference table & up to 6 sleeping berths',
    baggageCapacity: '286 cu ft (Largest-in-class · Up to 22 suitcases)',
    wifiSystem: 'High-Speed Satcom / SwiftBroadband Wi-Fi',
    avionicsSuite: 'Honeywell Primus Elite Avionics · Dual FMS · Weather Radar',
    crewComplement: '2 Captain-Rated Pilots + 1 Cabin Flight Attendant',
    safetyStandard: 'DGCA NSOP / ARGUS / Wyvern Audited',
    exampleRoutes: [
      { route: 'Mumbai → Singapore', duration: '5h 30m' },
      { route: 'Delhi → Zurich', duration: '8h 25m' },
      { route: 'Mumbai → Dubai', duration: '2h 55m' },
      { route: 'Delhi → Male', duration: '4h 05m' },
    ],
  },
  {
    id: 'bombardier-challenger-605',
    name: 'Bombardier Challenger 605',
    eyebrowLabel: 'MIDSIZE & SUPER-MIDSIZE JET',
    operators: ['karnavati-aviation', 'indo-pacific-aviation'],
    category: 'Midsize & Super-Midsize',
    fleetClass: 'Wide-Body Super-Midsize / Large Jet',
    auditBadge: 'DGCA NSOP · Audited',
    image: '/9dc1c5af-e7bb-4ba6-807a-c25751363406.png',
    hourlyRate: '₹ 3.10L / hr',
    passengers: '10–12 Pax',
    passengersShort: '10–12 Pax',
    cruiseSpeed: '470 kts (870 km/h · Mach 0.82)',
    cruiseSpeedShort: '470 kts',
    range: '4,000 nm (7,408 km)',
    rangeShort: '4,000 nm',
    propulsionSummary: '2 × General Electric CF34-3B Turbofans (8,729 lbf thrust each)',
    engineModel: '2 × General Electric CF34-3B Turbofans',
    thrust: '8,729 lbf thrust each',
    serviceCeiling: '41,000 ft',
    runwayLabel: 'Minimum Takeoff Runway',
    runwayRequired: '5,840 ft',
    cabinHeight: '6.1 ft (1.85 m)',
    cabinWidth: '8.2 ft (2.49 m)',
    cabinLength: '28.3 ft (8.63 m)',
    cabinDimensions: '6.1 ft H × 8.2 ft W × 28.3 ft L (Wide-body stand-up cabin)',
    seatingConfig: '10–12 Pax · Widest stand-up cabin in class + 4–5 berthable club seats & divan',
    baggageCapacity: '115 cu ft (Up to 12 full-size suitcases)',
    wifiSystem: 'High-Speed In-Flight Ka/Ku Satcom Wi-Fi',
    avionicsSuite: 'Rockwell Collins Pro Line 21 · Electronic Flight Bag · MultiScan Radar',
    crewComplement: '2 Captain-Rated Pilots + 1 Cabin Flight Attendant',
    safetyStandard: 'DGCA NSOP / ARGUS / Wyvern Audited',
    exampleRoutes: [
      { route: 'Mumbai → Singapore', duration: '5h 20m' },
      { route: 'Delhi → Rome', duration: '7h 55m' },
      { route: 'Bengaluru → Dubai', duration: '3h 50m' },
      { route: 'Mumbai → Bangkok', duration: '4h 15m' },
    ],
  },
  {
    id: 'hawker-850xp',
    name: 'Hawker 850XP / Cessna Citation 560XL',
    eyebrowLabel: 'MIDSIZE & SUPER-MIDSIZE JET',
    operators: ['air-charter-services', 'club-one-air', 'indo-pacific-aviation'],
    category: 'Midsize & Super-Midsize',
    fleetClass: 'Midsize Business Jet',
    auditBadge: 'DGCA NSOP · Audited',
    image: '/fleet-cj4-gen2.jpg',
    hourlyRate: '₹ 2.30L / hr',
    passengers: 'Up to 8 Pax',
    passengersShort: '8 Pax',
    cruiseSpeed: '448 kts (830 km/h · Mach 0.78)',
    cruiseSpeedShort: '448 kts',
    range: '2,642 nm (4,893 km)',
    rangeShort: '2,642 nm',
    propulsionSummary: '2 × Honeywell TFE731-5BR / PW545C Turbofans (4,660 lbf thrust each)',
    engineModel: '2 × Honeywell TFE731-5BR / PW545C Turbofans',
    thrust: '4,660 lbf thrust each',
    serviceCeiling: '41,000–45,000 ft',
    runwayLabel: 'Minimum Takeoff Runway',
    runwayRequired: '5,032 ft',
    cabinHeight: '5.7 ft (1.75 m)',
    cabinWidth: '6.0 ft (1.83 m)',
    cabinLength: '21.3 ft (6.50 m)',
    cabinDimensions: '5.7 ft H × 6.0 ft W × 21.3 ft L',
    seatingConfig: 'Up to 8 Pax · Stand-up club cabin, 3-place executive divan & enclosed lavatory',
    baggageCapacity: '50–80 cu ft (Up to 8–10 suitcases)',
    wifiSystem: 'On-Demand Air-to-Ground / Satcom Executive Wi-Fi',
    avionicsSuite: 'Collins Pro Line 21 / Honeywell Primus 1000 · Dual Flight Directors',
    crewComplement: '2 Captain-Rated Pilots + Optional Cabin Hostess',
    safetyStandard: 'DGCA NSOP / ARGUS / Wyvern Audited',
    exampleRoutes: [
      { route: 'Mumbai → Dubai', duration: '3h 05m' },
      { route: 'Delhi → Bengaluru', duration: '2h 35m' },
      { route: 'Mumbai → Male', duration: '2h 50m' },
      { route: 'Delhi → Kathmandu', duration: '1h 30m' },
    ],
  },
  {
    id: 'pilatus-pc-24',
    name: 'Pilatus PC-24 / Learjet 45XR',
    eyebrowLabel: 'LIGHT EXECUTIVE JET',
    operators: ['karnavati-aviation', 'vsr-ventures'],
    category: 'Light Jets',
    fleetClass: 'Super-Versatile Light Jet',
    auditBadge: 'DGCA NSOP · Audited',
    image: '/fleet-phenom-300e.jpg',
    hourlyRate: '₹ 1.85L / hr',
    passengers: 'Up to 8 Pax',
    passengersShort: '8 Pax',
    cruiseSpeed: '440–465 kts (815–861 km/h · Mach 0.77)',
    cruiseSpeedShort: '440–465 kts',
    range: '2,000 nm (3,704 km)',
    rangeShort: '2,000 nm',
    propulsionSummary: '2 × Williams FJ44-4A / Honeywell TFE731-20BR Turbofans (3,500 lbf thrust each)',
    engineModel: '2 × Williams FJ44-4A / Honeywell TFE731-20BR Turbofans',
    thrust: '3,500 lbf thrust each',
    serviceCeiling: '45,000–51,000 ft',
    runwayLabel: 'Minimum Takeoff Runway',
    runwayRequired: '2,930 ft (Unpaved & short-strip capable)',
    cabinHeight: '5.1 ft (1.55 m)',
    cabinWidth: '5.6 ft (1.69 m)',
    cabinLength: '23.0 ft (7.01 m)',
    cabinDimensions: '5.1 ft H × 5.6 ft W × 23.0 ft L',
    seatingConfig: 'Up to 8 Pax · Flat-floor double-club executive cabin + enclosed lavatory',
    baggageCapacity: '90 cu ft (8–10 suitcases · Pallet-sized rear cargo door on PC-24)',
    wifiSystem: 'High-Speed Regional Connectivity & Cabin Power',
    avionicsSuite: 'Honeywell ACE Advanced Cockpit / Primus 1000 · Auto-Throttle',
    crewComplement: '2 Type-Rated Pilots',
    safetyStandard: 'DGCA NSOP / ARGUS / Wyvern Audited',
    exampleRoutes: [
      { route: 'Mumbai → Bengaluru', duration: '1h 35m' },
      { route: 'Delhi → Goa', duration: '2h 25m' },
      { route: 'Mumbai → Male', duration: '2h 45m' },
      { route: 'Delhi → Udaipur', duration: '1h 10m' },
    ],
  },
  {
    id: 'beechcraft-king-air-b200',
    name: 'Beechcraft Super King Air B200',
    eyebrowLabel: 'EXECUTIVE TWIN-TURBOPROP',
    operators: ['vsr-ventures', 'air-charter-services'],
    category: 'Light Jets',
    fleetClass: 'Executive Twin-Turboprop',
    auditBadge: 'DGCA NSOP · Audited',
    image: '/fleet-king-air-b200.jpg',
    hourlyRate: '₹ 1.35L / hr',
    passengers: '7–8 Pax',
    passengersShort: '7–8 Pax',
    cruiseSpeed: '289 kts (535 km/h)',
    cruiseSpeedShort: '289 kts',
    range: '1,580 nm (2,926 km)',
    rangeShort: '1,580 nm',
    propulsionSummary: '2 × Pratt & Whitney PT6A-42 Twin Turboprops (850 shp each)',
    engineModel: '2 × Pratt & Whitney PT6A-42 Twin Turboprops',
    thrust: '850 shp each',
    serviceCeiling: '35,000 ft',
    runwayLabel: 'Minimum Takeoff Runway',
    runwayRequired: '2,579 ft (Accesses remote regional & industrial airstrips)',
    cabinHeight: '4.8 ft (1.45 m)',
    cabinWidth: '4.5 ft (1.37 m)',
    cabinLength: '16.7 ft (5.08 m)',
    cabinDimensions: '4.8 ft H × 4.5 ft W × 16.7 ft L',
    seatingConfig: '7–8 Pax · Pressurized squared-oval executive club seating',
    baggageCapacity: '55 cu ft (Up to 7 cabin bags / suitcases)',
    wifiSystem: 'Regional Voice, Messaging & Executive Power Outlets',
    avionicsSuite: 'Collins Pro Line Fusion / Pro Line 21 Touch-Screen Glass Cockpit',
    crewComplement: '2 IFR-Rated Pilots',
    safetyStandard: 'DGCA NSOP / ARGUS / Wyvern Audited',
    exampleRoutes: [
      { route: 'Mumbai → Goa', duration: '1h 15m' },
      { route: 'Delhi → Dehradun', duration: '0h 55m' },
      { route: 'Bengaluru → Coimbatore', duration: '0h 50m' },
      { route: 'Mumbai → Shirdi', duration: '0h 45m' },
    ],
  },
  {
    id: 'airbus-h145',
    name: 'Airbus H145 / AgustaWestland AW139',
    eyebrowLabel: 'TWIN-ENGINE VIP HELICOPTER',
    operators: ['poonawalla-aviation', 'global-vectra', 'heligo-charters', 'air-charter-services'],
    category: 'VIP Helicopters',
    fleetClass: 'Twin-Engine VIP Rotorcraft',
    auditBadge: 'DGCA NSOP · Audited',
    image: '/fleet-vip-helicopter.jpg',
    hourlyRate: '₹ 1.45L / hr',
    passengers: '6–10 VIP Pax',
    passengersShort: '6–10 VIP',
    cruiseSpeed: '133–165 kts (246–306 km/h)',
    cruiseSpeedShort: '133–165 kts',
    range: '351–573 nm (650–1,061 km)',
    rangeShort: '351–573 nm',
    propulsionSummary: '2 × Safran Arriel 2E / Pratt & Whitney PT6C-67C Twin Turboshafts (894–1,531 shp each · Cat A IFR)',
    engineModel: '2 × Safran Arriel 2E / Pratt & Whitney PT6C-67C Twin Turboshafts (Cat A IFR)',
    thrust: '894–1,531 shp each',
    serviceCeiling: '20,000 ft',
    runwayLabel: 'Landing / Helipad Requirement',
    runwayRequired: 'Private Helipad / Rooftop / Offshore Deck',
    cabinHeight: '4.7 ft (1.42 m)',
    cabinWidth: '6.9 ft (2.10 m)',
    cabinLength: '11.2 ft (3.42 m)',
    cabinDimensions: '4.7 ft H × 6.9 ft W × 11.2 ft L (Soundproofed VIP club seating)',
    seatingConfig: '6–10 VIP Pax · Soundproofed hand-stitched leather VIP club cabin',
    baggageCapacity: '35–120 cu ft (6–10 cabin bags / golf sets)',
    wifiSystem: 'Executive Satcom, Active Noise-Cancelling Headsets & Intercom',
    avionicsSuite: 'Helionix / Primus Epic 4-Axis Digital Autopilot · Night & All-Weather IFR',
    crewComplement: '2 IFR-Certified Twin-Engine Helicopter Pilots',
    safetyStandard: 'DGCA NSOP / ARGUS / Wyvern Audited',
    exampleRoutes: [
      { route: 'Mumbai VABB → Pune', duration: '0h 40m' },
      { route: 'Mumbai Juhu → Lonavala', duration: '0h 25m' },
      { route: 'Bengaluru HAL → Coorg', duration: '1h 05m' },
      { route: 'Mumbai → Alibaug', duration: '0h 15m' },
    ],
  },
  {
    id: 'bell-412ep',
    name: 'Bell 412EP / Airbus Dauphin AS365 N3',
    eyebrowLabel: 'TWIN-ENGINE VIP HELICOPTER',
    operators: ['global-vectra', 'heligo-charters'],
    category: 'VIP Helicopters',
    fleetClass: 'Medium Twin-Engine VIP Helicopter',
    auditBadge: 'DGCA NSOP · Audited',
    image: '/fleet-bell-412.jpg',
    hourlyRate: '₹ 1.40L / hr',
    passengers: '8–12 Pax',
    passengersShort: '8–12 Pax',
    cruiseSpeed: '122–145 kts (226–269 km/h)',
    cruiseSpeedShort: '122–145 kts',
    range: '360–446 nm (667–826 km)',
    rangeShort: '360–446 nm',
    propulsionSummary: '2 × Pratt & Whitney PT6T-3D Twin-Pac / Safran Arriel 2C2 Turboshafts (1,800 shp total)',
    engineModel: '2 × Pratt & Whitney PT6T-3D Twin-Pac / Safran Arriel 2C2 Turboshafts',
    thrust: '1,800 shp total',
    serviceCeiling: '20,000 ft',
    runwayLabel: 'Landing / Helipad Requirement',
    runwayRequired: 'Private Helipad / Tarmac / Industrial Plant Pad',
    cabinHeight: '4.3 ft (1.31 m)',
    cabinWidth: '6.3 ft (1.92 m)',
    cabinLength: '9.2 ft (2.80 m)',
    cabinDimensions: '4.3 ft H × 6.3 ft W × 9.2 ft L',
    seatingConfig: '8–12 Pax · Executive corporate shuttle & industrial delegation seating',
    baggageCapacity: '28–70 cu ft (6–8 cabin bags)',
    wifiSystem: 'VHF / Satcom Flight Tracking & Cabin Intercom',
    avionicsSuite: 'Dual-Pilot IFR Glass Cockpit · Weather Radar · Dual Digital AFCS',
    crewComplement: '2 IFR-Certified Helicopter Pilots',
    safetyStandard: 'DGCA NSOP / ARGUS / Wyvern Audited',
    exampleRoutes: [
      { route: 'Mumbai Juhu → Nashik', duration: '0h 50m' },
      { route: 'Mumbai → Alibaug', duration: '0h 18m' },
      { route: 'Delhi → Agra', duration: '1h 00m' },
      { route: 'Mumbai → Offshore Deck', duration: '0h 45m' },
    ],
  },
  {
    id: 'airbus-a320neo',
    name: 'Airbus A320neo (Executive / Group Charter Config)',
    eyebrowLabel: 'COMMERCIAL GROUP CHARTER AIRLINER',
    operators: ['air-india-charters', 'indigo-charters'],
    category: 'Commercial Airliners',
    fleetClass: 'Narrow-Body Full-Aircraft Charter',
    auditBadge: 'Scheduled AOC · Audited',
    image: '/fleet-a320neo.jpg',
    hourlyRate: 'Custom Sector Quote',
    passengers: '180–186 Pax',
    passengersShort: '180–186 Pax',
    cruiseSpeed: '454 kts (841 km/h · Mach 0.78)',
    cruiseSpeedShort: '454 kts',
    range: '3,400 nm (6,300 km)',
    rangeShort: '3,400 nm',
    propulsionSummary: '2 × CFM LEAP-1A / PW1127G High-Bypass Turbofans (27,120 lbf thrust each)',
    engineModel: '2 × CFM LEAP-1A / PW1127G High-Bypass Turbofans',
    thrust: '27,120 lbf thrust each',
    serviceCeiling: '39,800 ft',
    runwayLabel: 'Minimum Takeoff Runway',
    runwayRequired: '6,800 ft',
    cabinHeight: '7.3 ft (2.22 m)',
    cabinWidth: '12.1 ft (3.70 m)',
    cabinLength: '90.3 ft (27.51 m)',
    cabinDimensions: '7.3 ft H × 12.1 ft W × 90.3 ft L (Full commercial cabin + overhead bins)',
    seatingConfig: '180–186 Pax · Dedicated full-aircraft corporate, wedding & diplomatic charter',
    baggageCapacity: '1,321 cu ft cargo hold (Full group luggage + event freight)',
    wifiSystem: 'Custom Charter Check-In, Branded Headrests & Tailored Meal Service',
    avionicsSuite: 'Airbus Fly-By-Wire Glass Cockpit · CAT IIIB Autoland Certified',
    crewComplement: '2 Airline Captains + Full Cabin Crew Complement (4–6)',
    safetyStandard: 'DGCA Scheduled AOC / IOSA Safety Audited',
    exampleRoutes: [
      { route: 'Delhi → Dubai', duration: '3h 35m' },
      { route: 'Mumbai → Singapore', duration: '5h 30m' },
      { route: 'Delhi → Goa', duration: '2h 30m' },
      { route: 'Mumbai → Udaipur', duration: '1h 20m' },
    ],
  },
  {
    id: 'boeing-737-800',
    name: 'Boeing 737-800 / Boeing 787-8 Dreamliner',
    eyebrowLabel: 'COMMERCIAL GROUP CHARTER AIRLINER',
    operators: ['spicejet-charters', 'air-india-charters'],
    category: 'Commercial Airliners',
    fleetClass: 'Single-Aisle & Widebody Group Charter',
    auditBadge: 'Scheduled AOC · Audited',
    image: '/fleet-boeing-787.jpg',
    hourlyRate: 'Custom Sector Quote',
    passengers: '189 (B737) / 256 (B787)',
    passengersShort: '189–256 Pax',
    cruiseSpeed: '453–488 kts (839–903 km/h · Mach 0.85)',
    cruiseSpeedShort: '453–488 kts',
    range: '2,935–7,305 nm (5,436–13,530 km)',
    rangeShort: '2,935–7,305 nm',
    propulsionSummary: '2 × CFM56-7B27 (27,300 lbf each) / 2 × GEnx-1B Turbofans (64,000 lbf each)',
    engineModel: '2 × CFM56-7B27 / 2 × GEnx-1B Turbofans',
    thrust: '27,300 lbf (B737) / 64,000 lbf (B787) each',
    serviceCeiling: '41,000–43,000 ft',
    runwayLabel: 'Minimum Takeoff Runway',
    runwayRequired: '7,500–8,500 ft',
    cabinHeight: '7.3–7.9 ft (2.20–2.41 m)',
    cabinWidth: '11.6 ft (3.54 m) / 18.0 ft (5.49 m widebody)',
    cabinLength: '98.5–138.0 ft (30.0–42.1 m)',
    cabinDimensions: 'Single-aisle (11.6 ft W) or Twin-aisle widebody (18.0 ft W)',
    seatingConfig: '189 Pax (B737-800) / 256 Pax with Lie-Flat Business Suite (B787-8 Dreamliner)',
    baggageCapacity: '1,555–4,400 cu ft cargo hold',
    wifiSystem: 'Long-Haul Cabin Connectivity & Seatback IFE (B787)',
    avionicsSuite: 'Boeing Next-Gen / Dreamliner Dual HUD Flight Deck · CAT III Certified',
    crewComplement: 'Airline Flight Deck Crew + Full International Cabin Crew',
    safetyStandard: 'DGCA Scheduled AOC / IOSA Safety Audited',
    exampleRoutes: [
      { route: 'Delhi → London', duration: '9h 05m' },
      { route: 'Mumbai → Frankfurt', duration: '8h 30m' },
      { route: 'Delhi → Singapore', duration: '5h 40m' },
      { route: 'Mumbai → Bali', duration: '7h 15m' },
    ],
  },
  {
    id: 'atr-72-600',
    name: 'ATR 72-600 / De Havilland Dash 8 Q400',
    eyebrowLabel: 'REGIONAL GROUP CHARTER AIRCRAFT',
    operators: ['indigo-charters', 'spicejet-charters'],
    category: 'Commercial Airliners',
    fleetClass: 'Regional Group Charter Turboprop',
    auditBadge: 'Scheduled AOC · Audited',
    image: '/fleet-atr-72.jpg',
    hourlyRate: 'Custom Sector Quote',
    passengers: 'Up to 78 Pax',
    passengersShort: '78 Pax',
    cruiseSpeed: '275–360 kts (510–667 km/h)',
    cruiseSpeedShort: '275–360 kts',
    range: '825–1,100 nm (1,528–2,040 km)',
    rangeShort: '825–1,100 nm',
    propulsionSummary: '2 × Pratt & Whitney PW127M / PW150A Twin Turboprops (2,750–5,071 shp each)',
    engineModel: '2 × Pratt & Whitney PW127M / PW150A Twin Turboprops',
    thrust: '2,750–5,071 shp each',
    serviceCeiling: '25,000–27,000 ft',
    runwayLabel: 'Minimum Takeoff Runway',
    runwayRequired: '4,373 ft (Short-runway Tier-2 & Tier-3 regional airfields)',
    cabinHeight: '6.3 ft (1.91 m)',
    cabinWidth: '8.4 ft (2.57 m)',
    cabinLength: '58.8 ft (17.92 m)',
    cabinDimensions: '6.3 ft H × 8.4 ft W × 58.8 ft L',
    seatingConfig: 'Up to 78 Pax · 2+2 spacious regional corporate & MICE cabin',
    baggageCapacity: '374 cu ft cargo & baggage compartment',
    wifiSystem: 'Dedicated Group Ground Handling & Rapid Regional Turnaround',
    avionicsSuite: 'Thales / Universal Glass Flight Deck · Active Noise & Vibration Suppression',
    crewComplement: '2 Airline Captains + 2 Regional Cabin Attendants',
    safetyStandard: 'DGCA Scheduled AOC / IOSA Safety Audited',
    exampleRoutes: [
      { route: 'Mumbai → Udaipur', duration: '1h 45m' },
      { route: 'Bengaluru → Hubli / Mysuru', duration: '1h 05m' },
      { route: 'Delhi → Dehradun / Shimla', duration: '1h 00m' },
      { route: 'Hyderabad → Tirupati', duration: '1h 10m' },
    ],
  },
];

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Operators', path: '/operators' },
  { label: 'About', path: '/about' },
  { label: 'Experience', path: '/services' },
  { label: 'Fleet', path: '/fleet' },
  { label: 'Membership', path: '/trust' },
  { label: 'FAQ & Contact', path: '/contact' },
];

function navigate(target) {
  if (target.startsWith('#')) {
    const el = document.getElementById(target.slice(1));
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    window.history.pushState({}, '', '/');
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.setTimeout(() => {
      document.getElementById(target.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return;
  }
  window.history.pushState({}, '', target);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function WingMark({ light = false }) {
  return (
    <svg viewBox="0 0 32 32" className="logo-svg" aria-hidden="true">
      <path d="M2 22C11 20 19 13 27 4L30 6C23 16 14 24 4 26Z" fill={light ? '#FFFFFF' : '#141C28'} />
      <path d="M8 29C15 28 21 25 26 20L28 22C22 28 15 31 9 31Z" fill={light ? '#AFC0D8' : '#5B7296'} />
    </svg>
  );
}

function StarMark({ color = '#5B7296', size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className="star-svg" aria-hidden="true">
      <path d="M20 0L23.5 16.5L40 20L23.5 23.5L20 40L16.5 23.5L0 20L16.5 16.5Z" fill={color} />
    </svg>
  );
}

function App() {
  const [path, setPath] = useState(window.location.pathname);
  const [mobileNav, setMobileNav] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const items = document.querySelectorAll('.reveal-on-scroll');
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible');
        }),
      { threshold: 0.1 }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [path]);

  useEffect(() => {
    if (!toast) return undefined;
    const timeout = window.setTimeout(() => setToast(''), 3000);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const showToast = (message) => setToast(message);
  const isAdmin = path.startsWith('/admin');

  const page =
    path === '/' ? <Home onNavigate={navigate} onToast={showToast} />
    : path === '/fleet' ? <Fleet key={window.location.search} onNavigate={navigate} />
    : path.startsWith('/fleet/') ? (
      <AircraftDetail key={path + window.location.search} slug={path.split('/')[2]} onNavigate={navigate} />
    )
    : path === '/operators' || path === '/vendors' ? <Operators onNavigate={navigate} />
    : path.startsWith('/operators/') || path.startsWith('/vendors/') ? (
      <Fleet key={path} initialOperatorSlug={path.split('/')[2]} onNavigate={navigate} />
    )
    : path === '/services' ? <Services onNavigate={navigate} />
    : path === '/how-it-works' ? <HowItWorks onNavigate={navigate} />
    : path === '/trust' ? <Trust onNavigate={navigate} />
    : path === '/about' ? <About onNavigate={navigate} />
    : path === '/contact' || path === '/faq' ? <ContactAndFAQ onNavigate={navigate} onToast={showToast} />
    : path === '/legal' ? <Legal onNavigate={navigate} />
    : path === '/request' ? <RequestFlow key={window.location.search} onNavigate={navigate} />
    : path === '/admin/inbox' ? <AdminInbox onNavigate={navigate} onToast={showToast} />
    : <NotFound onNavigate={navigate} />;

  return (
    <div className={`app ${isAdmin ? 'admin-app' : ''}`}>
      {!isAdmin && (
        <Header
          path={path}
          mobileNav={mobileNav}
          setMobileNav={setMobileNav}
          onNavigate={navigate}
        />
      )}
      <main>{page}</main>
      {!isAdmin && <ContactDock onToast={showToast} />}
      {toast && (
        <div className="toast">
          <Check size={16} /> {toast}
        </div>
      )}
    </div>
  );
}

function Logo({ light = false, onNavigate }) {
  return (
    <button className={`logo ${light ? 'logo-light' : ''}`} onClick={() => onNavigate('/')}>
      <WingMark light={light} />
      <span className="logo-word">LA CASTLE</span>
    </button>
  );
}

function Header({ path, mobileNav, setMobileNav, onNavigate }) {
  const active = (item) =>
    path === item.path ||
    (item.path === '/fleet' && path.startsWith('/fleet/')) ||
    (item.path === '/operators' && (path === '/vendors' || path.startsWith('/operators/') || path.startsWith('/vendors/'))) ||
    (item.path === '/contact' && path === '/faq');

  return (
    <header className="site-header">
      <div className="header-inner">
        <Logo onNavigate={onNavigate} />
        <nav className={`main-nav ${mobileNav ? 'open' : ''}`}>
          {navItems.map((item) => (
            <button
              key={item.path}
              className={active(item) ? 'active' : ''}
              onClick={() => {
                onNavigate(item.path);
                setMobileNav(false);
              }}
            >
              {item.label}
            </button>
          ))}
          <div className="nav-mobile-actions">
            <button
              className="btn btn-outline"
              onClick={() => {
                onNavigate('/admin/inbox');
                setMobileNav(false);
              }}
            >
              <LayoutDashboard size={15} /> Operations Inbox
            </button>
            <button
              className="btn btn-primary"
              onClick={() => {
                onNavigate('/request');
                setMobileNav(false);
              }}
            >
              Plan Your Flight
            </button>
          </div>
        </nav>
        <div className="header-actions">
          <button className="header-inbox-link" onClick={() => onNavigate('/admin/inbox')}>
            <LayoutDashboard size={14} /> Inbox
          </button>
          <button className="btn btn-primary" onClick={() => onNavigate('/request')}>
            Plan Your Flight
          </button>
        </div>
        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMobileNav(!mobileNav)}
        >
          {mobileNav ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}

function Eyebrow({ children, light = false, centered = false, showLine = true }) {
  return (
    <div className={`eyebrow ${light ? 'eyebrow-light' : ''} ${centered ? 'eyebrow-center' : ''}`}>
      {showLine && <span className="eyebrow-line" />}
      <span>{children}</span>
    </div>
  );
}

function Button({ children, onClick, variant = 'primary', icon = null, className = '', type = 'button' }) {
  const map = {
    dark: 'primary',
    gold: 'light',
    primary: 'primary',
    light: 'light',
    glass: 'glass',
    outline: 'outline',
    'outline-light': 'glass',
  };
  const resolved = map[variant] || 'primary';
  return (
    <button type={type} className={`btn btn-${resolved} ${className}`} onClick={onClick}>
      <span>{children}</span>
      {icon}
    </button>
  );
}

function PageHero({ eyebrow, title, body, image = IMAGES.hero, children, tone = 'dark' }) {
  return (
    <section className="subpage-hero-wrap">
      <div
        className={`subpage-hero ${tone === 'light' ? 'subpage-hero-light' : ''}`}
        style={tone !== 'light' ? { '--bg-image': `url(${image})` } : undefined}
      >
        {tone !== 'light' && <div className="subpage-hero-overlay" />}
        <div className="subpage-hero-content">
          <Eyebrow light={tone !== 'light'}>{eyebrow}</Eyebrow>
          <h1>{title}</h1>
          {body && <p>{body}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

function ContactDock({ onToast }) {
  return (
    <div className="contact-dock">
      <button onClick={() => onToast('Demo WhatsApp desk — a La Castle concierge would reply within minutes.')}>
        <MessageCircle size={15} />
        <span>WhatsApp</span>
      </button>
      <button onClick={() => onToast('Callback noted — a La Castle concierge would phone you shortly.')}>
        <PhoneCall size={15} />
        <span>Callback</span>
      </button>
    </div>
  );
}

function Footer({ onNavigate }) {
  return (
    <footer className="footer-wrap">
      <div className="footer-panel">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo onNavigate={onNavigate} />
            <p className="footer-desc">
              La Castle is an executive private aviation exchange connecting principals and corporate flight departments with audited charter operators, transparent rate comparisons, and 24/7 flight direction.
            </p>
            <div className="footer-location-pill">
              <MapPin size={14} />
              <span>Mumbai · Delhi · Bengaluru · Dubai · London · Singapore</span>
            </div>
          </div>

          <div className="footer-columns">
            <div className="footer-col">
              <span className="footer-col-title">Navigate</span>
              <button onClick={() => onNavigate('/')}>Home</button>
              <button onClick={() => onNavigate('/about')}>About</button>
              <button onClick={() => onNavigate('/services')}>Experience</button>
              <button onClick={() => onNavigate('/operators')}>Operators &amp; Rates</button>
              <button onClick={() => onNavigate('/trust')}>Membership</button>
              <button onClick={() => onNavigate('/contact')}>FAQ &amp; Contact</button>
            </div>
            <div className="footer-col">
              <span className="footer-col-title">Charter Desk</span>
              <button onClick={() => onNavigate('/request')}>Submit Flight Brief</button>
              <button onClick={() => onNavigate('/operators')}>Compare Operator Rates</button>
              <button onClick={() => onNavigate('/request')}>Empty Leg Opportunities</button>
              <button onClick={() => onNavigate('/trust')}>Corporate &amp; EA Accounts</button>
              <button onClick={() => onNavigate('/admin/inbox')}>Operations Inbox</button>
            </div>
            <div className="footer-col">
              <span className="footer-col-title">24/7 Dispatch</span>
              <a className="footer-contact-link" href="mailto:dispatch@lacastle.in">
                dispatch@lacastle.in
              </a>
              <a className="footer-contact-link" href="tel:+912248902222">
                +91 22 4890 2222
              </a>
              <span className="footer-static">24/7 Global Flight Operations</span>
            </div>
          </div>
        </div>

        <div className="footer-wordmark" aria-hidden="true">LA CASTLE</div>

        <div className="footer-bottom">
          <span>© 2026 LA CASTLE AVIATION. All rights reserved. | DGCA NSOP &amp; International Charter Exchange</span>
          <div className="footer-legal-links">
            <button onClick={() => onNavigate('/legal')}>Privacy &amp; NDA Policy</button>
            <span className="footer-legal-dot" aria-hidden="true">·</span>
            <button onClick={() => onNavigate('/legal')}>Terms of Charter</button>
          </div>
          <div className="footer-bottom-spacer" aria-hidden="true" />
        </div>
      </div>
    </footer>
  );
}

function Home({ onNavigate }) {
  const [activeDiff, setActiveDiff] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  const differences = [
    {
      num: '01',
      title: 'Unfiltered Operator & Rate Visibility',
      body: 'Review multiple verified aircraft options side by side—complete with tail-specific cabin photos, safety ratings, and transparent hourly pricing.',
    },
    {
      num: '02',
      title: '15-Minute Tarmac-to-Takeoff',
      body: 'Bypass commercial terminals completely. Arrive at private FBO lounges minutes before wheels-up with customs and security cleared discreetly.',
    },
    {
      num: '03',
      title: 'Institutional-Grade Fleet Vetting',
      body: 'Every operator is audited for DGCA/FAA/EASA compliance, crew experience, and maintenance history—ensuring uncompromising safety on every leg.',
    },
  ];

  const homeSectionFaqs = [
    {
      q: 'How does La Castle differ from a traditional charter broker?',
      a: 'La Castle is a transparent private aviation exchange. Instead of opaque single-quote markups, we source side-by-side proposals from audited DGCA NSOP and international charter operators—complete with tail specifications, safety ratings, and all-inclusive pricing—managed end-to-end by your dedicated Flight Director.',
    },
    {
      q: 'How quickly can an aircraft be dispatched for urgent departures?',
      a: 'For domestic and regional routes, vetted aircraft can typically be positioned and ready for boarding within 3 to 4 hours of flight authorization, subject to airport slot and crew duty clearances.',
    },
    {
      q: 'Are all charter operators and aircraft safety-audited?',
      a: 'Yes. Every partner operator on La Castle holds active DGCA NSOP, FAA Part 135, or EASA AOC certification and undergoes strict verification for fleet maintenance history, hull insurance, and senior captain flight hours.',
    },
    {
      q: 'Are landing, handling, crew, and FBO fees included in the quote?',
      a: 'Every formal proposal breaks down wet-lease hourly flying rates alongside airport landing charges, FBO ground handling, crew overnight fees, and applicable taxes so you have complete cost clarity prior to authorization.',
    },
    {
      q: 'Can executive assistants or family offices book on behalf of principals?',
      a: 'Absolutely. Our Flight Directors routinely coordinate with executive assistants, corporate travel desks, and family offices—managing strict NDA discretion, passenger manifests, diplomatic clearances, and consolidated corporate billing.',
    },
    {
      q: 'Do you offer Empty Leg flights or multi-city roadshow itineraries?',
      a: 'Yes. We provide priority access to discounted one-way repositioning (Empty Leg) flights as well as complex multi-city corporate roadshows with standby aircraft holding between board meetings.',
    },
    {
      q: 'Can we arrange tarmac chauffeur transfers and bespoke catering?',
      a: 'Every flight includes complimentary concierge coordination for direct tarmac-to-aircraft vehicle transfers, private FBO lounge access, tailored fine-dining menus, and onward helicopter or hotel logistics.',
    },
    {
      q: 'What happens if our departure schedule changes last minute?',
      a: 'Private aviation is built around your calendar. Your Flight Director remains on standby 24/7 to adjust departure windows, hold FBO slots, or re-assign an alternate aircraft if your meeting runs over.',
    },
  ];

  const homeFeaturedOperators = OPERATORS.slice(0, 3).map((op) => ({
    id: op.slug,
    name: op.name,
    location: op.baseHub,
    image: op.image,
    blurb: op.description,
    priceDisplay: op.indicativeRate,
    badgeText: op.badge,
    specsLine: op.homeSpecsLine,
    pricingSubLabel: op.homeSubLabel,
    ctaLabel: 'Inspect Fleet & Rates',
    targetPath: `/fleet?operator=${op.slug}`,
  }));

  return (
    <>
      {/* 1. Inset Rounded Hero Card */}
      <section className="hero-wrap">
        <div className="hero-card" style={{ '--hero-bg': `url(${IMAGES.hero})` }}>
          <div className="hero-overlay" />
          <div className="hero-content">
            <div className="hero-intro">
              <Eyebrow light showLine={false}>BESPOKE PRIVATE JET CHARTER &amp; OPERATOR EXCHANGE</Eyebrow>
              <h1>Direct access to the world’s finest private fleet.</h1>
              <p>
                Compare verified charter operators, inspect aircraft and transparent hourly rates side by side, and command every departure through a dedicated flight director.
              </p>
              <div className="hero-buttons">
                <Button variant="light" className="hero-btn-primary" onClick={() => onNavigate('/operators')}>
                  Compare Aircraft &amp; Operators
                </Button>
                <Button variant="glass" className="hero-btn-secondary" onClick={() => onNavigate('/fleet')}>
                  Explore Vetted Fleet
                </Button>
              </div>
            </div>

            <div className="hero-highlights">
              <div className="hero-glass-item">
                <div className="hero-glass-title">
                  <ArrowLeftRight size={15} strokeWidth={1.75} />
                  <b>Side-by-Side Operator Quotes</b>
                </div>
                <p>Compare verified NSOP &amp; international charter operators, fleet age, and transparent pricing for your exact route.</p>
              </div>
              <div className="hero-glass-item">
                <div className="hero-glass-title">
                  <Clock3 size={15} strokeWidth={1.75} />
                  <b>Command Your Departure</b>
                </div>
                <p>Fly on your schedule from private FBO terminals—board within 15 minutes with zero commercial queues.</p>
              </div>
              <div className="hero-glass-item">
                <div className="hero-glass-title">
                  <Compass size={15} strokeWidth={1.75} />
                  <b>Dedicated Flight Director</b>
                </div>
                <p>One senior aviation specialist manages aircraft vetting, crew briefing, and tarmac transfers from inquiry to touchdown.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Curated Verified Charter Partners Preview */}
      <section id="partners" className="tv-section reveal-on-scroll">
        <div className="tv-container">
          <div className="split-section-header">
            <div>
              <Eyebrow>AUDITED CHARTER FLEET</Eyebrow>
              <h2>Vetted operators, institutional standards.</h2>
            </div>
            <Button variant="outline" onClick={() => onNavigate('/operators')} icon={<ArrowLeftRight size={15} />}>
              View All 12 Verified Operators
            </Button>
          </div>

          <div className="vendor-grid">
            {homeFeaturedOperators.map((vendor) => (
              <VendorCard
                key={vendor.id}
                vendor={vendor}
                onNavigate={onNavigate}
                badgeText={vendor.badgeText}
                specsLine={vendor.specsLine}
                pricingSubLabel={vendor.pricingSubLabel}
                ctaLabel={vendor.ctaLabel}
                targetPath={vendor.targetPath}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. The La Castle Difference */}
      <section id="difference" className="tv-section tv-section-tight-top reveal-on-scroll">
        <div className="tv-container difference-grid">
          <div className="difference-left">
            <div className="difference-heading">
              <Eyebrow>THE LA CASTLE STANDARD</Eyebrow>
              <h2>Engineered for certainty, discretion, and control.</h2>
              <p>
                Traditional charter relies on opaque markups and slow back-and-forth. La Castle gives you direct visibility into vetted operators, aircraft specifications, and real-time market rates—backed by white-glove flight execution.
              </p>
            </div>

            <div className="difference-list">
              {differences.map((item, idx) => (
                <button
                  key={item.num}
                  type="button"
                  className={`difference-row ${activeDiff === idx ? 'active' : ''}`}
                  onClick={() => setActiveDiff(idx)}
                >
                  <div className="difference-row-text">
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                  <span className="difference-num">{item.num}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="difference-image-card">
            <img src={IMAGES.difference} alt="Private jet wing above the clouds" loading="lazy" />
          </div>
        </div>
      </section>

      {/* 3. Experience Private Aviation Showcase */}
      <section id="experience" className="tv-section tv-section-tight-top reveal-on-scroll">
        <div className="tv-container">
          <div className="centered-heading">
            <Eyebrow centered>THE CHARTER MARKETPLACE</Eyebrow>
            <h2>Compare verified operators. Command every mile.</h2>
          </div>

          <div className="showcase-card">
            <div
              className="showcase-aircraft"
              style={{ backgroundImage: `url(${IMAGES.experience})` }}
            >
              <div className="cabin-floating-card">
                <img src={IMAGES.cabin} alt="Private cabin interior" loading="lazy" />
                <div>
                  <b>Mission-Matched Aircraft</b>
                  <p>Vetted cabins, verified safety records, and bespoke in-flight configurations.</p>
                </div>
              </div>
            </div>

            <div className="showcase-details">
              <p className="showcase-lead">
                Whether flying regional hops in a Light Jet or non-stop intercontinental routes in an Ultra-Long-Range cabin, La Castle lets you evaluate vetted charter partners, compare side-by-side indicative rates, and select the exact aircraft built for your mission.
              </p>

              <div className="showcase-specs">
                <div className="spec-item">
                  <b>Global Fleet Access</b>
                  <span>Light, Midsize, Super-Midsize, and Heavy jets across key business hubs.</span>
                </div>
                <div className="spec-item">
                  <b>Side-by-Side Pricing</b>
                  <span>Compare transparent hourly rates and operator credentials before booking.</span>
                </div>
                <div className="spec-item">
                  <b>Single-Point Dispatch</b>
                  <span>One dedicated flight director coordinating crew, slots, and ground transfers.</span>
                </div>
                <div className="spec-item">
                  <b>Boardroom in the Sky</b>
                  <span>High-speed connectivity, stand-up cabins, and privacy engineered for executive work.</span>
                </div>
              </div>

              <p className="showcase-note">
                Select your route and compare live partner proposals tailored to your schedule.
              </p>

              <Button variant="primary" onClick={() => onNavigate('/operators')}>
                Compare Verified Operators
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Booking Experience Band */}
      <section className="band-wrap reveal-on-scroll">
        <div className="booking-band" style={{ '--band-bg': `url(${IMAGES.booking})` }}>
          <div className="booking-band-overlay" />
          <div className="booking-band-left">
            <Eyebrow light>EFFORTLESS CHARTER PROTOCOL</Eyebrow>
            <h2>From flight brief to wheels-up in three steps.</h2>
            <p>
              Specify your route, timeline, and passenger manifest. Our dispatch desk sources verified operator proposals so you can compare aircraft, review transparent rates, and authorize your flight with zero friction.
            </p>
            <div className="booking-band-action">
              <Button variant="light" onClick={() => onNavigate('/request')}>
                Submit Flight Brief
              </Button>
              <small>
                No obligation upon request. Your dedicated Flight Director delivers vetted operator options and firm pricing within 30 minutes.
              </small>
            </div>
          </div>

          <div className="booking-steps-list">
            <div className="booking-step-card">
              <span className="step-pill">01</span>
              <div>
                <h3>01 — Define Your Mission</h3>
                <p>Enter your departure city, destination, preferred takeoff window, and passenger count.</p>
              </div>
            </div>
            <div className="booking-step-card">
              <span className="step-pill">02</span>
              <div>
                <h3>02 — Compare Vetted Proposals</h3>
                <p>Review curated aircraft options, tail specifications, and transparent operator rates side by side.</p>
              </div>
            </div>
            <div className="booking-step-card">
              <span className="step-pill">03</span>
              <div>
                <h3>03 — Authorize &amp; Board</h3>
                <p>Select your preferred jet—your Flight Director handles contracts, FBO clearance, and tarmac transfers.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Membership Bento Grid */}
      <section id="membership" className="tv-section reveal-on-scroll">
        <div className="tv-container">
          <div className="bento-top">
            <div
              className="bento-image-card"
              style={{ backgroundImage: `url(${IMAGES.membership})` }}
            >
              <div className="bento-image-overlay" />
              <div className="bento-image-copy">
                <Eyebrow light>LA CASTLE PRIVATE MEMBERSHIP</Eyebrow>
                <h2>Priority fleet access, without ownership overhead.</h2>
              </div>
            </div>

            <div className="bento-membership-card">
              <div className="bento-star-badge">
                <StarMark color="#C5A467" size={30} />
              </div>
              <div className="bento-membership-body">
                <p>
                  Designed for principals, family offices, and executive flight departments flying 25+ hours annually. Lock in guaranteed aircraft availability, preferred operator rates, and zero repositioning fees across domestic and international hubs.
                </p>
                <Button variant="light" onClick={() => onNavigate('/trust')}>
                  Inquire About Private Membership
                </Button>
                <small>
                  Membership tiers are limited to maintain guaranteed fleet availability. Subject to flight profile review.
                </small>
              </div>
            </div>
          </div>

          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">
                <Plane size={18} strokeWidth={1.75} />
              </div>
              <h3>Guaranteed Aircraft Availability</h3>
              <p>Priority dispatch across vetted light, midsize, and heavy jets—even on peak holiday and boardroom dates.</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <SlidersHorizontal size={18} strokeWidth={1.75} />
              </div>
              <h3>Saved Flight &amp; Cabin Profiles</h3>
              <p>Preferred FBO terminals, catering, security protocols, and passenger manifests stored for one-call dispatch.</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <Users size={18} strokeWidth={1.75} />
              </div>
              <h3>Multi-Principal &amp; EA Access</h3>
              <p>Seamless booking authorization and consolidated invoicing built for executive assistants and family offices.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Personal Travel Support */}
      <section className="tv-section tv-section-tight-top reveal-on-scroll">
        <div className="tv-container support-grid">
          <div className="support-image">
            <img src={IMAGES.support} alt="Personal concierge coordination" loading="lazy" />
          </div>

          <div className="support-content">
            <div className="support-heading">
              <Eyebrow>DOOR-TO-DOOR FLIGHT OPERATIONS</Eyebrow>
              <h2>Seamless transitions, from tarmac to boardroom.</h2>
              <p>
                A private flight is only as effortless as the logistics surrounding it. From direct tarmac chauffeur transfers and diplomatic FBO clearance to bespoke in-flight dining, your Flight Director orchestrates every movement behind the scenes.
              </p>
            </div>

            <div className="support-list">
              <div className="support-item">
                <div className="support-item-icon">
                  <CarFront size={17} strokeWidth={1.75} />
                </div>
                <div>
                  <b>Direct Tarmac Chauffeur Transfers</b>
                  <p>Step off the aircraft stairs directly into a waiting Maybach, S-Class, or helicopter transfer—eliminating terminal transit.</p>
                </div>
              </div>
              <div className="support-item">
                <div className="support-item-icon">
                  <Coffee size={17} strokeWidth={1.75} />
                </div>
                <div>
                  <b>Bespoke Cabin &amp; Culinary Curation</b>
                  <p>Michelin-caliber catering, vintage cellar requests, and tailored cabin configurations prepared prior to boarding.</p>
                </div>
              </div>
              <div className="support-item">
                <div className="support-item-icon">
                  <ShieldCheck size={17} strokeWidth={1.75} />
                </div>
                <div>
                  <b>Private FBO &amp; Customs Clearance</b>
                  <p>Discreet immigration, baggage handling, and multi-leg security coordination across domestic and international airports.</p>
                </div>
              </div>
            </div>

            <Button variant="outline" onClick={() => onNavigate('/contact')}>
              Speak With a Flight Director
            </Button>
          </div>
        </div>
      </section>

      {/* 8. Flexible Planning Ice-Slate Panel */}
      <section id="advisory" className="tv-section tv-section-tight-top reveal-on-scroll">
        <div className="tv-container">
          <div className="planning-panel">
            <div className="planning-left">
              <Eyebrow>DIRECT CHARTER ADVISORY</Eyebrow>
              <h2>Multiple verified quotes. One decisive brief.</h2>
              <p>
                Submit your route and schedule once. Instead of calling separate operators or guessing market rates, receive a consolidated flight dossier comparing vetted aircraft, safety credentials, and all-inclusive charter pricing.
              </p>
            </div>

            <div className="planning-dark-card">
              <StarMark color="#C5A467" size={38} />
              <div className="planning-dark-text">
                <h3>Firm options within 30 minutes.</h3>
                <p>
                  Receive tail-specific aircraft proposals with verified operator ratings, cabin layouts, and transparent pricing—ready for immediate authorization.
                </p>
              </div>
              <Button variant="light" onClick={() => onNavigate('/request')}>
                Request Charter Proposals
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQ Split Section with Sticky Intro + Thumbnails */}
      <section id="faq" className="tv-section tv-section-tight-top reveal-on-scroll home-faq-section">
        <div className="tv-container faq-split">
          <div className="faq-sticky-intro">
            <Eyebrow>CHARTER &amp; OPERATIONS BRIEFING</Eyebrow>
            <h2>Executive charter, answered.</h2>
            <p>
              Require immediate dispatch or have specific aircraft requirements? Reach our 24/7 Flight Operations Desk for a response within 30 minutes.
            </p>
            <Button variant="outline" onClick={() => onNavigate('/contact')}>
              Contact Flight Desk
            </Button>
            <div className="faq-thumbs">
              <img src={IMAGES.thumb1} alt="Aircraft exterior" loading="lazy" />
              <img src={IMAGES.thumb2} alt="Private lounge" loading="lazy" />
              <img src={IMAGES.thumb3} alt="Cabin view" loading="lazy" />
            </div>
          </div>

          <div className="faq-accordion">
            {homeSectionFaqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className={`faq-row ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span className="faq-num">{String(idx + 1).padStart(2, '0')}</span>
                    <span className="faq-question">{item.q}</span>
                    <span className="faq-toggle-circle">
                      {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                    </span>
                  </button>
                  {isOpen && <p className="faq-answer">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Final Call to Action Banner */}
      <section className="cta-banner-wrap reveal-on-scroll">
        <div className="cta-banner" style={{ '--cta-bg': `url(${IMAGES.finalCta})` }}>
          <div className="cta-banner-overlay" />
          <div className="cta-banner-content">
            <Eyebrow light centered>24/7 GLOBAL FLIGHT DISPATCH</Eyebrow>
            <h2>Command your next departure.</h2>
            <p>
              Submit your route and departure window to compare vetted operators, inspect tail-specific aircraft, and receive firm charter proposals within 30 minutes.
            </p>
            <div className="cta-banner-buttons">
              <Button variant="light" onClick={() => onNavigate('/operators')}>
                Compare Aircraft &amp; Rates
              </Button>
              <Button variant="glass" onClick={() => onNavigate('/contact')}>
                Speak With Flight Desk
              </Button>
            </div>
            <small>
              Strictly confidential. All flights are operated by audited DGCA NSOP, FAA Part 135, or EASA-certified air carriers.
            </small>
          </div>
        </div>
      </section>

      {/* 11. Footer */}
      <Footer onNavigate={onNavigate} />
    </>
  );
}

function OperatorFilterDropdown({ selectedSlug, onSelect }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const rootRef = useRef(null);
  const searchRef = useRef(null);

  const selectedOperator = useMemo(
    () => OPERATORS.find((op) => op.slug === selectedSlug) || null,
    [selectedSlug]
  );

  const operatorAircraftCounts = useMemo(() => {
    const counts = {};
    OPERATORS.forEach((op) => {
      counts[op.slug] = FLEET_AIRCRAFT.filter((a) => a.operators.includes(op.slug)).length;
    });
    return counts;
  }, []);

  const groupedOperators = useMemo(() => {
    const q = query.trim().toLowerCase();
    const groups = [
      { key: 'Private Jet Operators (NSOP)', label: 'Private Jet Operators · DGCA NSOP' },
      { key: 'VIP Helicopter Operators', label: 'VIP Helicopter Operators' },
      { key: 'Commercial Airliner Group Charters', label: 'Commercial Airliner Group Charters' },
    ];
    return groups
      .map((group) => ({
        ...group,
        items: OPERATORS.filter((op) => {
          if (op.category !== group.key) return false;
          if (!q) return true;
          return (
            op.name.toLowerCase().includes(q) ||
            op.baseHub.toLowerCase().includes(q) ||
            op.category.toLowerCase().includes(q)
          );
        }),
      }))
      .filter((group) => group.items.length > 0);
  }, [query]);

  useEffect(() => {
    if (!open) return undefined;
    const handleOutside = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
        setQuery('');
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        setQuery('');
      }
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (open && searchRef.current) {
      searchRef.current.focus();
    }
  }, [open]);

  const pick = (slug) => {
    onSelect(slug);
    setOpen(false);
    setQuery('');
  };

  return (
    <div className={`fleet-operator-dropdown ${open ? 'open' : ''}`} ref={rootRef}>
      <button
        type="button"
        className={`fleet-operator-trigger ${selectedOperator ? 'has-selection' : ''}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <ShieldCheck size={15} className="fleet-operator-trigger-icon" />
        <span className="fleet-operator-trigger-text">
          <small>Operator</small>
          <b>{selectedOperator ? selectedOperator.name : `All Operators (${OPERATORS.length})`}</b>
        </span>
        <ChevronDown size={15} className="fleet-operator-trigger-caret" />
      </button>

      {open && (
        <div className="fleet-operator-menu" role="listbox" aria-label="Filter fleet by operator">
          <div className="fleet-operator-menu-head">
            <div className="fleet-operator-search">
              <Search size={14} />
              <input
                ref={searchRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search operator or hub..."
                aria-label="Search operators"
              />
              {query && (
                <button
                  type="button"
                  className="fleet-operator-search-clear"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                >
                  <X size={12} />
                </button>
              )}
            </div>
          </div>

          <div className="fleet-operator-list">
            {!query.trim() && (
              <button
                type="button"
                role="option"
                aria-selected={!selectedSlug}
                className={`fleet-operator-option fleet-operator-option-all ${!selectedSlug ? 'active' : ''}`}
                onClick={() => pick('')}
              >
                <span className="fleet-operator-option-emblem fleet-operator-all-emblem">
                  <ShieldCheck size={15} />
                </span>
                <span className="fleet-operator-option-copy">
                  <b>All Operators ({OPERATORS.length})</b>
                  <small>Show full audited charter fleet ({FLEET_AIRCRAFT.length} aircraft)</small>
                </span>
                {!selectedSlug && (
                  <span className="fleet-operator-option-check">
                    <Check size={13} />
                  </span>
                )}
              </button>
            )}

            {groupedOperators.length > 0 ? (
              groupedOperators.map((group) => (
                <div key={group.key} className="fleet-operator-group">
                  <div className="fleet-operator-group-label">{group.label}</div>
                  {group.items.map((op) => {
                    const isSelected = selectedSlug === op.slug;
                    const count = operatorAircraftCounts[op.slug] || 0;
                    return (
                      <button
                        key={op.slug}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        className={`fleet-operator-option ${isSelected ? 'active' : ''}`}
                        onClick={() => pick(op.slug)}
                      >
                        <span className="fleet-operator-option-emblem">
                          <OperatorEmblem slug={op.slug} />
                        </span>
                        <span className="fleet-operator-option-copy">
                          <b>{op.name}</b>
                          <small>
                            {op.baseHub} · {count} aircraft
                          </small>
                        </span>
                        {isSelected ? (
                          <span className="fleet-operator-option-check">
                            <Check size={13} />
                          </span>
                        ) : (
                          <ArrowRight size={13} className="fleet-operator-option-arrow" />
                        )}
                      </button>
                    );
                  })}
                </div>
              ))
            ) : (
              <div className="fleet-operator-empty">
                No audited operators match “{query}”.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function Fleet({ onNavigate, initialOperatorSlug = '' }) {
  const [activeCategory, setActiveCategory] = useState('All Aircraft');
  const [selectedOperatorSlug, setSelectedOperatorSlug] = useState(() => {
    const paramSlug = new URLSearchParams(window.location.search).get('operator') || initialOperatorSlug;
    return OPERATORS.some((op) => op.slug === paramSlug) ? paramSlug : '';
  });

  useEffect(() => {
    const syncFromUrl = () => {
      const paramSlug = new URLSearchParams(window.location.search).get('operator') || initialOperatorSlug;
      const valid = OPERATORS.some((op) => op.slug === paramSlug) ? paramSlug : '';
      setSelectedOperatorSlug(valid);
      if (valid) setActiveCategory('All Aircraft');
    };
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, [initialOperatorSlug]);

  const activeOperator = useMemo(
    () => OPERATORS.find((op) => op.slug === selectedOperatorSlug) || null,
    [selectedOperatorSlug]
  );

  const handleOperatorChange = (slug) => {
    setSelectedOperatorSlug(slug);
    setActiveCategory('All Aircraft');
    const nextUrl = slug ? `/fleet?operator=${slug}` : '/fleet';
    window.history.replaceState({}, '', nextUrl);
  };

  const handleClearOperator = () => {
    setSelectedOperatorSlug('');
    setActiveCategory('All Aircraft');
    window.history.replaceState({}, '', '/fleet');
  };

  const filteredAircraft = useMemo(() => {
    return FLEET_AIRCRAFT.filter((item) => {
      const matchesOperator = !selectedOperatorSlug || item.operators.includes(selectedOperatorSlug);
      const matchesCategory = activeCategory === 'All Aircraft' || item.category === activeCategory;
      return matchesOperator && matchesCategory;
    });
  }, [activeCategory, selectedOperatorSlug]);

  const openAircraftSpecs = (aircraft) => {
    const suffix = selectedOperatorSlug ? `?operator=${selectedOperatorSlug}` : '';
    onNavigate(`/fleet/${aircraft.id}${suffix}`);
  };

  const handleCharterAircraft = (aircraft) => {
    const qs = new URLSearchParams({ aircraft: aircraft.id });
    if (selectedOperatorSlug && aircraft.operators.includes(selectedOperatorSlug)) {
      qs.set('operator', selectedOperatorSlug);
    }
    onNavigate(`/request?${qs.toString()}`);
  };

  const getAircraftOperators = (aircraft) =>
    aircraft.operators
      .map((slug) => OPERATORS.find((op) => op.slug === slug))
      .filter(Boolean);

  return (
    <div className="fleet-page">
      {/* 1. Page Hero Header */}
      <section className="subpage-hero-wrap">
        <div className="subpage-hero fleet-hero" style={{ '--bg-image': `url(/fleet-hero-banner.jpg)` }}>
          <div className="fleet-hero-overlay" />
          <div className="subpage-hero-content fleet-hero-content">
            <Eyebrow light>AUDITED CHARTER FLEET &amp; SPECIFICATIONS</Eyebrow>
            <h1>Command the right aircraft for every mission.</h1>
            <p>
              Inspect engine architecture, cruise performance, cabin dimensions, and nonstop range across vetted private jets, twin-engine helicopters, and full-aircraft commercial charters available through La Castle.
            </p>
          </div>
        </div>
      </section>

      {/* Active Operator Filter Banner */}
      {activeOperator && (
        <section className="fleet-operator-banner-wrap">
          <div className="tv-container">
            <div className="fleet-operator-banner">
              <div className="fleet-operator-banner-info">
                <div className="fleet-operator-banner-badges">
                  <span className="fleet-audit-badge">
                    <BadgeCheck size={13} /> {activeOperator.badge}
                  </span>
                  <span className="fleet-operator-banner-hub">
                    <MapPin size={13} /> {activeOperator.baseHub}
                  </span>
                </div>
                <h2>
                  Showing Audited Fleet Operated by: {activeOperator.name} ({activeOperator.baseHub})
                </h2>
                <p>{activeOperator.fleetSummary}</p>
              </div>
              <button
                type="button"
                className="btn fleet-clear-filter-btn"
                onClick={handleClearOperator}
              >
                <X size={14} />
                <span>View All Fleet (Clear Filter)</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 2 & 3. Filter Bar + Aircraft Catalog Grid */}
      <section className="tv-section fleet-catalog-section">
        <div className="tv-container">
          <div className="fleet-filter-bar">
            <div className="fleet-filter-pills" role="tablist" aria-label="Aircraft categories">
              {FLEET_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  className={`fleet-filter-pill ${activeCategory === category ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="fleet-filter-controls">
              <OperatorFilterDropdown
                selectedSlug={selectedOperatorSlug}
                onSelect={handleOperatorChange}
              />
              <span className="fleet-count-label">
                Showing <b>{filteredAircraft.length}</b> of {FLEET_AIRCRAFT.length} audited aircraft
              </span>
            </div>
          </div>

          {filteredAircraft.length ? (
            <div className="fleet-grid">
              {filteredAircraft.map((aircraft) => {
                const ops = getAircraftOperators(aircraft);
                return (
                  <article key={aircraft.id} className="fleet-card">
                    <div
                      className="fleet-card-media"
                      style={{ backgroundImage: `url(${aircraft.image})` }}
                      onClick={() => openAircraftSpecs(aircraft)}
                    >
                      <div className="fleet-card-shade" />
                      <div className="fleet-card-badges">
                        <span className="fleet-cat-badge">{aircraft.category}</span>
                        <span className="fleet-audit-badge">
                          <BadgeCheck size={13} /> {aircraft.auditBadge}
                        </span>
                      </div>
                      <div className="fleet-card-rate-float">
                        <small>Indicative Rate</small>
                        <b>{aircraft.hourlyRate}</b>
                      </div>
                    </div>

                    <div className="fleet-card-body">
                      <div className="fleet-card-head">
                        <span className="fleet-class-kicker">{aircraft.fleetClass}</span>
                        <h3>
                          <button
                            type="button"
                            className="fleet-card-title-link"
                            onClick={() => openAircraftSpecs(aircraft)}
                          >
                            {aircraft.name}
                          </button>
                        </h3>
                      </div>

                      <div className="fleet-perf-strip">
                        <div className="fleet-perf-cell">
                          <span><Gauge size={13} /> Cruise Speed</span>
                          <b>{aircraft.cruiseSpeedShort}</b>
                        </div>
                        <div className="fleet-perf-cell">
                          <span><Compass size={13} /> Nonstop Range</span>
                          <b>{aircraft.rangeShort}</b>
                        </div>
                        <div className="fleet-perf-cell">
                          <span><Users size={13} /> Max Pax</span>
                          <b>{aircraft.passengersShort}</b>
                        </div>
                      </div>

                      <div className="fleet-engine-box">
                        <span className="fleet-engine-label"><Cpu size={13} /> Propulsion</span>
                        <p>{aircraft.propulsionSummary}</p>
                      </div>

                      <div className="fleet-operators-strip">
                        <span className="fleet-operators-label">Operated by</span>
                        <div className="fleet-operator-chips">
                          {ops.map((op) => (
                            <button
                              key={op.slug}
                              type="button"
                              className={`fleet-operator-chip ${selectedOperatorSlug === op.slug ? 'active' : ''}`}
                              onClick={() => handleOperatorChange(op.slug)}
                            >
                              {op.name}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="fleet-card-meta-row">
                        <span>{aircraft.cabinDimensions}</span>
                      </div>

                      <div className="fleet-card-actions">
                        <button
                          type="button"
                          className="btn fleet-btn-specs"
                          onClick={() => openAircraftSpecs(aircraft)}
                        >
                          <span>Full Technical Specs</span>
                        </button>
                        <button
                          type="button"
                          className="btn fleet-btn-charter"
                          onClick={() => handleCharterAircraft(aircraft)}
                        >
                          <span>Charter This Aircraft</span>
                          <ArrowRight size={14} />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="fleet-empty-state">
              <Plane size={24} />
              <h3>No aircraft in this category for {activeOperator?.name}</h3>
              <p>Switch to "All Aircraft" to see every audited aircraft operated by {activeOperator?.name}, or clear the operator filter.</p>
              <div className="fleet-empty-actions">
                <button
                  type="button"
                  className="btn fleet-btn-charter"
                  onClick={() => setActiveCategory('All Aircraft')}
                >
                  Show All {activeOperator?.name} Aircraft
                </button>
                <button
                  type="button"
                  className="btn fleet-btn-specs"
                  onClick={handleClearOperator}
                >
                  View All Fleet (Clear Filter)
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Bottom Advisory Banner */}
      <section className="tv-section tv-section-tight-top fleet-advisory-wrap">
        <div className="tv-container">
          <div className="fleet-advisory-strip">
            <div className="fleet-advisory-left">
              <div className="fleet-advisory-crest">
                <StarMark color="#C5A467" size={26} />
              </div>
              <div>
                <h2>Not sure which aircraft fits your route and runway?</h2>
                <p>
                  Share your departure airfield and passenger manifest—your Flight Director will recommend optimal tail-specific options within 30 minutes.
                </p>
              </div>
            </div>
            <button
              type="button"
              className="btn fleet-advisory-btn"
              onClick={() => onNavigate('/contact')}
            >
              <span>Consult Flight Director</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}

function AircraftDetail({ slug, onNavigate }) {
  const aircraft = FLEET_AIRCRAFT.find((item) => item.id === slug);
  const fromOperatorSlug = new URLSearchParams(window.location.search).get('operator') || '';
  const validFromOperator = OPERATORS.find((op) => op.slug === fromOperatorSlug);
  const backToFleetUrl = validFromOperator ? `/fleet?operator=${validFromOperator.slug}` : '/fleet';

  if (!aircraft) {
    return (
      <>
        <section className="not-found">
          <div>
            <Eyebrow centered>Aircraft dossier unavailable</Eyebrow>
            <h1>That aircraft specification wasn’t found.</h1>
            <p>Browse our full audited charter fleet to inspect technical dossiers and live operator availability.</p>
            <Button onClick={() => onNavigate('/fleet')}>Back to Fleet</Button>
          </div>
        </section>
        <Footer onNavigate={onNavigate} />
      </>
    );
  }

  const aircraftOperators = aircraft.operators
    .map((opSlug) => OPERATORS.find((op) => op.slug === opSlug))
    .filter(Boolean);

  const charterUrl = () => {
    const qs = new URLSearchParams({ aircraft: aircraft.id });
    if (validFromOperator && aircraft.operators.includes(validFromOperator.slug)) {
      qs.set('operator', validFromOperator.slug);
    }
    return `/request?${qs.toString()}`;
  };

  return (
    <div className="aircraft-detail-page">
      {/* Top Breadcrumb Bar */}
      <section className="aircraft-breadcrumb-bar">
        <div className="tv-container aircraft-breadcrumb-inner">
          <button
            type="button"
            className="aircraft-back-btn"
            onClick={() => onNavigate(backToFleetUrl)}
          >
            <ArrowLeft size={15} />
            <span>
              {validFromOperator ? `Back to ${validFromOperator.name} Fleet` : 'Back to Fleet'}
            </span>
          </button>

          <nav className="aircraft-crumbs" aria-label="Breadcrumb">
            <button type="button" onClick={() => onNavigate('/fleet')}>Fleet</button>
            <span aria-hidden="true">/</span>
            <span>{aircraft.category}</span>
            <span aria-hidden="true">/</span>
            <b>{aircraft.name}</b>
          </nav>
        </div>
      </section>

      {/* Hero Showcase Section (2-Column Split) */}
      <section className="aircraft-hero-section">
        <div className="tv-container aircraft-hero-grid">
          <div
            className="aircraft-hero-media"
            style={{ backgroundImage: `url(${aircraft.image})` }}
          >
            <div className="aircraft-hero-shade" />
            <div className="fleet-card-badges">
              <span className="fleet-cat-badge">{aircraft.category}</span>
              <span className="fleet-audit-badge">
                <BadgeCheck size={13} /> {aircraft.auditBadge}
              </span>
            </div>
            <div className="aircraft-hero-media-caption">
              <span>{aircraft.fleetClass}</span>
              <b>{aircraft.safetyStandard}</b>
            </div>
          </div>

          <div className="aircraft-hero-summary">
            <div className="aircraft-hero-eyebrow">
              <span className="aircraft-eyebrow-rule" />
              <span>{aircraft.eyebrowLabel}</span>
            </div>
            <h1>{aircraft.name}</h1>

            <div className="aircraft-operated-by">
              <span className="aircraft-operated-label">Operated by</span>
              <div className="aircraft-operator-pills">
                {aircraftOperators.map((op) => (
                  <button
                    key={op.slug}
                    type="button"
                    className="aircraft-operator-pill"
                    onClick={() => onNavigate(`/fleet?operator=${op.slug}`)}
                  >
                    <BadgeCheck size={13} />
                    <span>{op.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="aircraft-quick-metrics">
              <div className="aircraft-metric-tile">
                <span><Gauge size={14} /> Max Cruise Speed</span>
                <b>{aircraft.cruiseSpeedShort}</b>
                <small>{aircraft.cruiseSpeed}</small>
              </div>
              <div className="aircraft-metric-tile">
                <span><Compass size={14} /> Nonstop Range</span>
                <b>{aircraft.rangeShort}</b>
                <small>{aircraft.range}</small>
              </div>
              <div className="aircraft-metric-tile">
                <span><Users size={14} /> Passenger Capacity</span>
                <b>{aircraft.passengers}</b>
                <small>{aircraft.fleetClass}</small>
              </div>
              <div className="aircraft-metric-tile">
                <span><CircleDollarSign size={14} /> Indicative Hourly Rate</span>
                <b>{aircraft.hourlyRate}</b>
                <small>
                  {aircraft.hourlyRate.includes('/ hr')
                    ? 'Indicative wet-lease rate'
                    : 'Tailored sector quotation'}
                </small>
              </div>
            </div>

            <div className="aircraft-hero-actions">
              <button
                type="button"
                className="btn aircraft-cta-primary"
                onClick={() => onNavigate(charterUrl())}
              >
                <span>Charter This Aircraft</span>
                <ArrowRight size={15} />
              </button>
              <button
                type="button"
                className="btn aircraft-cta-secondary"
                onClick={() => onNavigate('/contact')}
              >
                <span>Speak With Flight Director</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Full Engineering & Cabin Specification Matrix (3-Column Grid) */}
      <section className="aircraft-specs-section">
        <div className="tv-container">
          <div className="aircraft-specs-header">
            <Eyebrow>ENGINEERING &amp; CABIN DOSSIER</Eyebrow>
            <h2>Full technical specifications</h2>
          </div>

          <div className="aircraft-specs-matrix">
            {/* Card 1: Propulsion & Flight Performance */}
            <div className="aircraft-spec-card">
              <div className="aircraft-spec-card-head">
                <div className="aircraft-spec-icon">
                  <Gauge size={16} />
                </div>
                <h3>Propulsion &amp; Flight Performance</h3>
              </div>
              <dl className="aircraft-spec-list">
                <div className="aircraft-spec-row">
                  <dt>Engine Model &amp; Configuration</dt>
                  <dd>{aircraft.engineModel}</dd>
                </div>
                <div className="aircraft-spec-row">
                  <dt>Thrust / Shaft Horsepower</dt>
                  <dd>{aircraft.thrust}</dd>
                </div>
                <div className="aircraft-spec-row">
                  <dt>Max Cruise Speed</dt>
                  <dd>{aircraft.cruiseSpeed}</dd>
                </div>
                <div className="aircraft-spec-row">
                  <dt>Nonstop Range</dt>
                  <dd>{aircraft.range}</dd>
                </div>
                <div className="aircraft-spec-row">
                  <dt>Service Ceiling</dt>
                  <dd>{aircraft.serviceCeiling}</dd>
                </div>
                <div className="aircraft-spec-row">
                  <dt>{aircraft.runwayLabel}</dt>
                  <dd>{aircraft.runwayRequired}</dd>
                </div>
              </dl>
            </div>

            {/* Card 2: Cabin & Baggage Dimensions */}
            <div className="aircraft-spec-card">
              <div className="aircraft-spec-card-head">
                <div className="aircraft-spec-icon">
                  <Ruler size={16} />
                </div>
                <h3>Cabin &amp; Baggage Dimensions</h3>
              </div>
              <dl className="aircraft-spec-list">
                <div className="aircraft-spec-row">
                  <dt>Stand-Up Cabin Height</dt>
                  <dd>{aircraft.cabinHeight}</dd>
                </div>
                <div className="aircraft-spec-row">
                  <dt>Cabin Width</dt>
                  <dd>{aircraft.cabinWidth}</dd>
                </div>
                <div className="aircraft-spec-row">
                  <dt>Cabin Length</dt>
                  <dd>{aircraft.cabinLength}</dd>
                </div>
                <div className="aircraft-spec-row">
                  <dt>Seating &amp; Sleeping Berths</dt>
                  <dd>{aircraft.seatingConfig}</dd>
                </div>
                <div className="aircraft-spec-row">
                  <dt>Baggage Compartment Volume</dt>
                  <dd>{aircraft.baggageCapacity}</dd>
                </div>
              </dl>
            </div>

            {/* Card 3: Avionics, Connectivity & Crew */}
            <div className="aircraft-spec-card">
              <div className="aircraft-spec-card-head">
                <div className="aircraft-spec-icon">
                  <Wifi size={16} />
                </div>
                <h3>Avionics, Connectivity &amp; Crew</h3>
              </div>
              <dl className="aircraft-spec-list">
                <div className="aircraft-spec-row">
                  <dt>In-Flight Wi-Fi &amp; Satcom</dt>
                  <dd>{aircraft.wifiSystem}</dd>
                </div>
                <div className="aircraft-spec-row">
                  <dt>Flight Deck Avionics Suite</dt>
                  <dd>{aircraft.avionicsSuite}</dd>
                </div>
                <div className="aircraft-spec-row">
                  <dt>Standard Flight Crew</dt>
                  <dd>{aircraft.crewComplement}</dd>
                </div>
                <div className="aircraft-spec-row">
                  <dt>Regulatory &amp; Safety Compliance</dt>
                  <dd className="aircraft-spec-gold">{aircraft.safetyStandard}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Example Nonstop Routes Obsidian Banner */}
      <section className="aircraft-routes-section">
        <div className="tv-container">
          <div className="aircraft-routes-banner">
            <div className="aircraft-routes-top">
              <div>
                <span className="aircraft-routes-eyebrow">NONSTOP MISSION CAPABILITY</span>
                <h2>Example nonstop routes from Indian hubs</h2>
              </div>
              <button
                type="button"
                className="btn fleet-advisory-btn"
                onClick={() => onNavigate(charterUrl())}
              >
                <span>Request Route Quote</span>
                <ArrowRight size={15} />
              </button>
            </div>

            <div className="aircraft-routes-grid">
              {aircraft.exampleRoutes.map((item) => (
                <div key={item.route} className="aircraft-route-tile">
                  <div className="aircraft-route-head">
                    <Plane size={14} />
                    <span>Nonstop Sector</span>
                  </div>
                  <b>{item.route}</b>
                  <small>Est. block time: {item.duration}</small>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}

function VendorCard({
  vendor,
  onNavigate,
  isCompared = false,
  onToggleCompare = null,
  badgeText = 'DGCA NSOP · Audited',
  specsLine = null,
  pricingSubLabel = null,
  ctaLabel = 'Inspect Fleet & Rates',
  targetPath = null,
}) {
  const destination = targetPath || `/fleet?operator=${vendor.slug || vendor.id}`;
  return (
    <article className="vendor-card" onClick={() => onNavigate(destination)}>
      <div className="vendor-visual" style={{ backgroundImage: `url(${vendor.image})` }}>
        <div className="vendor-visual-shade" />
        <span className="verified-pill">
          <BadgeCheck size={13} /> {badgeText}
        </span>
        {onToggleCompare && (
          <button
            type="button"
            className={`compare-card-pill ${isCompared ? 'active' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleCompare(vendor.id);
            }}
          >
            {isCompared ? <Check size={12} /> : <ArrowLeftRight size={12} />}
            <span>{isCompared ? 'Comparing' : 'Compare'}</span>
          </button>
        )}
        <span className="vendor-location">
          <MapPin size={12} /> {vendor.location}
        </span>
      </div>
      <div className="vendor-card-content">
        <div className="vendor-card-top">
          <div>
            <span className="card-kicker">{specsLine || `${vendor.category} · ${vendor.seats}`}</span>
            <h3>{vendor.name}</h3>
          </div>
          <span className="card-arrow-circle">
            <ArrowUpRight size={16} />
          </span>
        </div>
        <p>{vendor.blurb}</p>
        <div className="vendor-card-footer">
          <div>
            <b>{vendor.priceDisplay || `From ${vendor.price}`}</b>
            <small>{pricingSubLabel || `${vendor.hourly} · indicative`}</small>
          </div>
          <span className="vendor-link-label">
            {ctaLabel} <ArrowRight size={14} />
          </span>
        </div>
      </div>
    </article>
  );
}

function OperatorEmblem({ slug }) {
  switch (slug) {
    case 'taj-air':
      return (
        <svg viewBox="0 0 48 40" className="operator-emblem-svg" aria-hidden="true">
          <path d="M8 29C14 27 20 20 24 9C28 20 34 27 40 29" fill="none" stroke="#0E1014" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 29C18 24 21 19 24 14C27 19 30 24 34 29" fill="none" stroke="#B89B5E" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="24" cy="6" r="2.2" fill="#C5A467" />
          <path d="M6 34H42" stroke="#0E1014" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
        </svg>
      );
    case 'karnavati-aviation':
      return (
        <svg viewBox="0 0 48 40" className="operator-emblem-svg" aria-hidden="true">
          <path d="M6 27L24 8L42 27L35 27L24 15.5L13 27Z" fill="#0E1014" />
          <path d="M16 31L24 22L32 31L24 35Z" fill="#C5A467" />
        </svg>
      );
    case 'vsr-ventures':
      return (
        <svg viewBox="0 0 48 40" className="operator-emblem-svg" aria-hidden="true">
          <path d="M8 10L24 32L40 10" fill="none" stroke="#0E1014" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 10L24 22L32 10" fill="none" stroke="#C5A467" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 20H36" stroke="#B89B5E" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
        </svg>
      );
    case 'air-charter-services':
      return (
        <svg viewBox="0 0 48 40" className="operator-emblem-svg" aria-hidden="true">
          <circle cx="24" cy="20" r="13.5" fill="none" stroke="#0E1014" strokeWidth="1.8" />
          <ellipse cx="24" cy="20" rx="6.5" ry="13.5" fill="none" stroke="#0E1014" strokeWidth="1.2" opacity="0.45" />
          <path d="M10 23C19 21 28 15 38 8" fill="none" stroke="#C5A467" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M33 8H38.5V13.5" fill="none" stroke="#C5A467" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'indo-pacific-aviation':
      return (
        <svg viewBox="0 0 48 40" className="operator-emblem-svg" aria-hidden="true">
          <path d="M7 25C14 14 34 14 41 25" fill="none" stroke="#0E1014" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M11 30C18 22 30 22 37 30" fill="none" stroke="#0E1014" strokeWidth="1.4" strokeLinecap="round" opacity="0.5" />
          <path d="M24 5L26 11.5L32.5 13.5L26 15.5L24 22L22 15.5L15.5 13.5L22 11.5Z" fill="#C5A467" />
        </svg>
      );
    case 'club-one-air':
      return (
        <svg viewBox="0 0 48 40" className="operator-emblem-svg" aria-hidden="true">
          <path d="M24 5L37 10V21C37 28.5 31.5 33.5 24 36C16.5 33.5 11 28.5 11 21V10L24 5Z" fill="none" stroke="#0E1014" strokeWidth="2" strokeLinejoin="round" />
          <path d="M24 12V28" stroke="#0E1014" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M20.5 15L24 12M20 28H28" stroke="#C5A467" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'poonawalla-aviation':
      return (
        <svg viewBox="0 0 48 40" className="operator-emblem-svg" aria-hidden="true">
          <path d="M9 28L12 13L19 20L24 9L29 20L36 13L39 28Z" fill="none" stroke="#0E1014" strokeWidth="2" strokeLinejoin="round" />
          <path d="M10 33H38" stroke="#C5A467" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="24" cy="6.5" r="1.8" fill="#C5A467" />
        </svg>
      );
    case 'global-vectra':
      return (
        <svg viewBox="0 0 48 40" className="operator-emblem-svg" aria-hidden="true">
          <circle cx="24" cy="20" r="13" fill="none" stroke="#0E1014" strokeWidth="1.6" strokeDasharray="5 3" />
          <path d="M9 20H39M24 5V35" stroke="#0E1014" strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="20" r="4" fill="#FAF9F6" stroke="#C5A467" strokeWidth="2.2" />
        </svg>
      );
    case 'heligo-charters':
      return (
        <svg viewBox="0 0 48 40" className="operator-emblem-svg" aria-hidden="true">
          <path d="M9 11H39" stroke="#C5A467" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M24 11V16" stroke="#0E1014" strokeWidth="2" strokeLinecap="round" />
          <path d="M15 16V32M33 16V32M15 24H33" stroke="#0E1014" strokeWidth="2.3" strokeLinecap="round" />
        </svg>
      );
    case 'air-india-charters':
      return (
        <svg viewBox="0 0 48 40" className="operator-emblem-svg" aria-hidden="true">
          <path d="M12 32L20 8H33L25 32Z" fill="none" stroke="#0E1014" strokeWidth="2" strokeLinejoin="round" />
          <path d="M17 25L24 14L31 25" fill="none" stroke="#C5A467" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 32H40" stroke="#0E1014" strokeWidth="1.4" strokeLinecap="round" opacity="0.45" />
        </svg>
      );
    case 'indigo-charters':
      return (
        <svg viewBox="0 0 48 40" className="operator-emblem-svg" aria-hidden="true">
          <circle cx="14" cy="25" r="2.3" fill="#0E1014" />
          <circle cx="21" cy="22" r="2.4" fill="#0E1014" />
          <circle cx="28" cy="18" r="2.6" fill="#0E1014" />
          <circle cx="35" cy="14" r="2.8" fill="#C5A467" />
          <circle cx="25" cy="27" r="2" fill="#0E1014" opacity="0.45" />
          <circle cx="20" cy="14" r="2" fill="#C5A467" opacity="0.7" />
        </svg>
      );
    case 'spicejet-charters':
    default:
      return (
        <svg viewBox="0 0 48 40" className="operator-emblem-svg" aria-hidden="true">
          <path d="M9 13H32L39 20L32 27H9" fill="none" stroke="#0E1014" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 20H31" stroke="#C5A467" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M26 15.5L31.5 20L26 24.5" fill="none" stroke="#C5A467" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

function Operators({ onNavigate }) {
  const [activeCategory, setActiveCategory] = useState('All Operators');

  const filteredOperators = useMemo(() => {
    if (activeCategory === 'All Operators') return OPERATORS;
    return OPERATORS.filter((op) => op.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="operators-page">
      {/* 1. Page Hero Header */}
      <section className="subpage-hero-wrap">
        <div
          className="subpage-hero operators-hero"
          style={{ '--bg-image': `url(/9dc1c5af-e7bb-4ba6-807a-c25751363406.png)` }}
        >
          <div className="fleet-hero-overlay" />
          <div className="subpage-hero-content fleet-hero-content">
            <Eyebrow light>AUDITED CHARTER &amp; AIRLINE OPERATORS</Eyebrow>
            <h1>Select an operator to inspect their active fleet.</h1>
            <p>
              DGCA NSOP private jet operators, twin-engine VIP helicopter specialists, and commercial group charter carriers verified by La Castle.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Minimalist 4-Column Operator Logo Showcase Grid */}
      <section className="tv-section fleet-catalog-section">
        <div className="tv-container">
          <div className="fleet-filter-bar">
            <div className="fleet-filter-pills" role="tablist" aria-label="Operator categories">
              {OPERATOR_CATEGORIES.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === tab.id}
                  className={`fleet-filter-pill ${activeCategory === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveCategory(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <span className="fleet-count-label">
              Showing <b>{filteredOperators.length}</b> of {OPERATORS.length} audited operators
            </span>
          </div>

          <div className="operator-logo-grid">
            {filteredOperators.map((operator) => (
              <button
                key={operator.slug}
                type="button"
                className="operator-logo-tile"
                onClick={() => onNavigate(`/fleet?operator=${operator.slug}`)}
              >
                <div className="operator-logo-lockup">
                  <OperatorEmblem slug={operator.slug} />
                  <span className="operator-logo-wordmark">{operator.wordmark}</span>
                  <span className="operator-logo-submark">{operator.submark}</span>
                </div>

                <div className="operator-logo-footer">
                  <span className="operator-logo-meta">{operator.logoMeta}</span>
                  <span className="operator-logo-hover-cue">
                    View Fleet <ArrowRight size={13} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Advisory Strip */}
      <section className="tv-section tv-section-tight-top fleet-advisory-wrap">
        <div className="tv-container">
          <div className="fleet-advisory-strip">
            <div className="fleet-advisory-left">
              <div className="fleet-advisory-crest">
                <StarMark color="#C5A467" size={26} />
              </div>
              <div>
                <h2>Need side-by-side firm quotes from multiple DGCA NSOP operators?</h2>
                <p>
                  Submit your route and departure window once—your Flight Director sources live aircraft availability and all-inclusive proposals within 30 minutes.
                </p>
              </div>
            </div>
            <button
              type="button"
              className="btn fleet-advisory-btn"
              onClick={() => onNavigate('/request')}
            >
              <span>Submit Flight Brief</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}

function Verification({ icon, title, detail }) {
  return (
    <div className="verification-item">
      <div className="verification-icon">{icon}</div>
      <b>{title}</b>
      <span>{detail}</span>
    </div>
  );
}

function OnboardingStep({ number, title, active }) {
  return (
    <div className={`onboarding-step ${active ? 'active' : ''}`}>
      <span>{number}</span>
      <p>{title}</p>
      {active ? <Check size={14} /> : <ArrowRight size={14} />}
    </div>
  );
}

function Services({ onNavigate }) {
  const services = [
    { icon: <CarFront size={20} />, title: 'Tarmac & city transfers', body: 'Chauffeur, helipad, and FBO terminal transfers coordinated with trusted ground handlers.', tag: 'Ground logistics' },
    { icon: <Hotel size={20} />, title: 'Preferred hotels & villas', body: 'Curated stays, early check-in, and discreet arrival coordination arranged alongside your flight.', tag: 'Hospitality' },
    { icon: <FileText size={20} />, title: 'Visa & passport guidance', body: 'Expedited documentation support through vetted partner agencies prior to international travel.', tag: 'Travel readiness' },
    { icon: <Navigation size={20} />, title: 'Bespoke catering & itinerary', body: 'Tailored in-flight dining, pet travel arrangements, and multi-stop ground coordination.', tag: 'Cabin & route' },
  ];

  return (
    <>
      <PageHero
        eyebrow="Experience & concierge layer"
        title="The journey, seamlessly joined up."
        body="A private charter rarely begins or ends on the runway. The La Castle team coordinates every detail around your flight."
        image={IMAGES.support}
      />

      <section className="tv-section">
        <div className="tv-container">
          <div className="split-section-header">
            <div>
              <Eyebrow>Around your flight</Eyebrow>
              <h2>Personal service at every stage.</h2>
            </div>
            <Button variant="primary" onClick={() => onNavigate('/request')}>
              Plan Your Journey
            </Button>
          </div>

          <div className="services-grid">
            {services.map((s) => (
              <article key={s.title} className="service-card">
                <div className="benefit-icon">{s.icon}</div>
                <span className="card-kicker">{s.tag}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <button className="inline-link" onClick={() => onNavigate('/request')}>
                  Include in request <ArrowUpRight size={14} />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </>
  );
}

function HowItWorks({ onNavigate }) {
  const steps = [
    { number: '01', title: 'Tell us your plans', body: 'Share departure city, destination, preferred dates, passenger count, and any cabin preferences.', icon: <MessageCircle size={18} /> },
    { number: '02', title: 'We curate vetted options', body: 'Your coordinator checks real aircraft positioning, verified operator credentials, and route suitability.', icon: <Sparkles size={18} /> },
    { number: '03', title: 'Review & confirm offline', body: 'Receive a clear, all-inclusive proposal. Quotes, contracts, and payments are finalized offline with zero pressure.', icon: <FileCheck2 size={18} /> },
    { number: '04', title: 'Travel with close support', body: 'From FBO lounge briefing to ground arrival, your named La Castle concierge stays reachable throughout.', icon: <Headphones size={18} /> },
  ];

  return (
    <>
      <PageHero
        eyebrow="How La Castle works"
        title="From first conversation to touchdown."
        body="An enquiry-led charter experience built around clarity, human judgement, and 30-minute response times."
        image={IMAGES.booking}
      />

      <section className="tv-section">
        <div className="tv-container">
          <div className="steps-grid-page">
            {steps.map((step) => (
              <div key={step.number} className="step-page-card">
                <div className="step-page-top">
                  <span className="difference-num">{step.number}</span>
                  <div className="benefit-icon">{step.icon}</div>
                </div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>

          <div className="planning-panel" style={{ marginTop: 48 }}>
            <div className="planning-left">
              <Eyebrow>Human-first, always</Eyebrow>
              <h2>Quotes, payments, and confirmations happen offline.</h2>
              <p>
                You always work with a named aviation coordinator who can answer nuanced routing and cabin questions before you commit.
              </p>
            </div>
            <div className="planning-dark-card">
              <StarMark color="#5B7296" size={34} />
              <div className="planning-dark-text">
                <h3>Ready in 30 minutes.</h3>
                <p>Share an approximate route and let our desk assemble the right aircraft shortlist.</p>
              </div>
              <Button variant="light" onClick={() => onNavigate('/request')}>
                Start an Enquiry
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </>
  );
}

function Trust({ onNavigate }) {
  return (
    <>
      <PageHero
        eyebrow="Membership & verification standards"
        title="A more personal experience, backed by rigour."
        body="Whether flying once or regularly through La Castle Membership, every aircraft and operator passes a documented human review."
        image={IMAGES.membership}
      />

      <section className="tv-section">
        <div className="tv-container">
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon"><FileCheck2 size={18} /></div>
              <h3>Licence & AOC verification</h3>
              <p>Current air operator certificates and hull/liability insurance reviewed prior to listing.</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon"><ShieldCheck size={18} /></div>
              <h3>Safety & fleet audit</h3>
              <p>Documented maintenance history, crew experience, and cabin upkeep checked continuously.</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon"><Users size={18} /></div>
              <h3>Repeat-flyer preferences</h3>
              <p>Preferred airports, catering notes, and ground transfers remembered across every journey.</p>
            </div>
          </div>

          <div className="bento-top" style={{ marginTop: 32 }}>
            <div className="bento-image-card" style={{ backgroundImage: `url(${IMAGES.difference})` }}>
              <div className="bento-image-overlay" />
              <div className="bento-image-copy">
                <Eyebrow light>Transparent guidance</Eyebrow>
                <h2>Every partner profile shows its verification checklist.</h2>
              </div>
            </div>
            <div className="bento-membership-card">
              <div className="bento-star-badge">
                <StarMark color="#FFFFFF" size={30} />
              </div>
              <div className="bento-membership-body">
                <p>
                  Speak with our team about tailored La Castle Membership for frequent corporate or family travel across India, Europe, the Middle East, and APAC.
                </p>
                <Button variant="light" onClick={() => onNavigate('/contact')}>
                  Enquire About Membership
                </Button>
                <small>All terms and operator allocations are reviewed personally with you.</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </>
  );
}

function About({ onNavigate }) {
  return (
    <>
      <PageHero
        eyebrow="About La Castle"
        title="Private aviation, with perspective."
        body="La Castle was created to bridge effortless modern discovery and rate transparency with the judgement of a dedicated private aviation office."
        image={IMAGES.difference}
      />

      <section className="tv-section">
        <div className="tv-container difference-grid">
          <div className="difference-left">
            <Eyebrow>Our point of view</Eyebrow>
            <h2>We are here to make the right journey feel easier to choose.</h2>
            <p className="detail-lead">
              Our team comes from aviation dispatch, luxury hospitality, and executive travel. Rather than overwhelming travelers with unverified listings, La Castle curates 20 trusted partners, lets you benchmark rates clearly, and pairs every request with a human coordinator.
            </p>
            <div style={{ marginTop: 28, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Button variant="primary" onClick={() => onNavigate('/request')}>
                Plan Your Flight
              </Button>
              <Button variant="outline" onClick={() => onNavigate('/operators')}>
                Compare Operator Rates
              </Button>
            </div>
          </div>
          <div className="difference-image-card">
            <img src={IMAGES.cabin} alt="Executive cabin interior" loading="lazy" />
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </>
  );
}

/* =========================================================
   MERGED FAQ & CONTACT PAGE (/contact and /faq)
   ========================================================= */
function ContactAndFAQ({ onNavigate, onToast }) {
  const [open, setOpen] = useState(0);
  const [sent, setSent] = useState(false);
  const [ticketId] = useState(() => `LC-${Math.floor(1000 + Math.random() * 8999)}`);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    topic: 'Flight enquiry & pricing',
    message: '',
  });

  const updateContact = (key, val) => setContactForm((prev) => ({ ...prev, [key]: val }));

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    onToast(`Message received (${ticketId}) — a La Castle concierge will reply within 30 minutes.`);
  };

  return (
    <>
      <PageHero
        eyebrow="FAQ & Contact Desk"
        title="Questions, answered. Conversations, started."
        body="Reach the La Castle aviation desk directly or browse answers to common charter, pricing, and coordination questions below."
        image={IMAGES.booking}
      />

      {/* Part 1: Direct Contact & Concierge Message Form */}
      <section className="tv-section">
        <div className="tv-container contact-merged-grid">
          <div className="contact-merged-info">
            <Eyebrow>Get in touch</Eyebrow>
            <h2>Speak directly with the La Castle desk.</h2>
            <p className="detail-lead">
              Whether you have a route ready, want help comparing partner quotes, or need multi-city coordination, a named coordinator will reply within 30 minutes.
            </p>

            <div className="contact-info-cards">
              <div className="contact-info-card">
                <div className="support-item-icon"><PhoneCall size={17} /></div>
                <div>
                  <b>Telephone & WhatsApp Desk</b>
                  <span>+91 22 4890 2222 · Mon–Sat, 9:00 AM–8:00 PM IST</span>
                </div>
              </div>
              <div className="contact-info-card">
                <div className="support-item-icon"><Mail size={17} /></div>
                <div>
                  <b>Concierge Email</b>
                  <span>concierge@lacastle.in · Priority charter & membership desk</span>
                </div>
              </div>
              <div className="contact-info-card">
                <div className="support-item-icon"><MapPin size={17} /></div>
                <div>
                  <b>Coordination Hubs</b>
                  <span>Mumbai · London · Dubai · Singapore</span>
                </div>
              </div>
            </div>

            <div className="contact-quick-buttons">
              <Button
                variant="outline"
                onClick={() => onToast('Demo WhatsApp desk — a La Castle concierge would join immediately.')}
                icon={<MessageCircle size={15} />}
              >
                WhatsApp Concierge
              </Button>
              <Button variant="primary" onClick={() => onNavigate('/request')} icon={<ArrowUpRight size={15} />}>
                Full 4-Step Flight Planner
              </Button>
            </div>
          </div>

          <div className="request-form-card">
            {sent ? (
              <div className="contact-sent-state">
                <div className="confirm-badge" style={{ background: 'var(--slate)', color: '#fff' }}>
                  <Check size={24} />
                </div>
                <Eyebrow>Message received</Eyebrow>
                <h3>Thank you{contactForm.name ? `, ${contactForm.name}` : ''}.</h3>
                <p>
                  Your enquiry reference is <b>{ticketId}</b>. A La Castle coordinator will reach out within <b>30 minutes</b> regarding <b>{contactForm.topic.toLowerCase()}</b>.
                </p>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 8 }}>
                  <Button variant="primary" onClick={() => setSent(false)}>
                    Send Another Message
                  </Button>
                  <Button variant="outline" onClick={() => onNavigate('/vendors')}>
                    Compare Partner Prices
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit}>
                <div className="form-card-top">
                  <span>DIRECT CONCIERGE MESSAGE</span>
                  <span>30-MIN SLA</span>
                </div>
                <h2>Send us a note</h2>
                <p className="form-intro">
                  No commitment or online payment — share your question or approximate travel plans.
                </p>
                <div className="form-grid">
                  <Field
                    label="Full name"
                    placeholder="Your name"
                    value={contactForm.name}
                    onChange={(v) => updateContact('name', v)}
                    icon={<UserRound size={15} />}
                  />
                  <Field
                    label="Email address"
                    placeholder="you@company.com"
                    value={contactForm.email}
                    onChange={(v) => updateContact('email', v)}
                    icon={<Mail size={15} />}
                  />
                  <Field
                    label="WhatsApp / Phone"
                    placeholder="+91 98 0000 0000"
                    value={contactForm.phone}
                    onChange={(v) => updateContact('phone', v)}
                    icon={<MessageCircle size={15} />}
                  />
                  <Field
                    label="Topic"
                    type="select"
                    value={contactForm.topic}
                    onChange={(v) => updateContact('topic', v)}
                    options={[
                      'Flight enquiry & pricing',
                      'Compare vendor quotes',
                      'La Castle Membership',
                      'Ground & hotel coordination',
                      'General question',
                    ]}
                    icon={<Sparkles size={15} />}
                  />
                </div>
                <label className="field-label textarea-label" style={{ marginTop: 18 }}>
                  <span>How can we help?</span>
                  <textarea
                    value={contactForm.message}
                    onChange={(e) => updateContact('message', e.target.value)}
                    placeholder="Share your route, dates, passenger count, or any question for our team..."
                  />
                </label>
                <div className="form-actions">
                  <span className="contact-form-note">
                    <LockKeyhole size={13} /> Private & confidential
                  </span>
                  <Button type="submit" variant="primary" icon={<Send size={14} />}>
                    Send Message
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Part 2: Full Interactive FAQ Section on the same page */}
      <section className="tv-section tv-section-tight-top" id="faq-section">
        <div className="tv-container faq-split">
          <div className="faq-sticky-intro">
            <Eyebrow>Good to know</Eyebrow>
            <h2>Frequently asked questions</h2>
            <p>
              Clear answers on how enquiry-led charter, partner rate comparison, and offline confirmations work at La Castle.
            </p>
            <Button variant="outline" onClick={() => onNavigate('/operators')} icon={<ArrowLeftRight size={14} />}>
              View Audited Operators
            </Button>
            <div className="faq-thumbs">
              <img src={IMAGES.thumb1} alt="Aircraft" loading="lazy" />
              <img src={IMAGES.thumb2} alt="Lounge" loading="lazy" />
              <img src={IMAGES.thumb3} alt="Cabin" loading="lazy" />
            </div>
          </div>

          <div className="faq-accordion">
            {homeFaqs.map((item, idx) => {
              const isOpen = open === idx;
              return (
                <div key={item.q} className={`faq-row ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    onClick={() => setOpen(isOpen ? -1 : idx)}
                  >
                    <span className="faq-num">{String(idx + 1).padStart(2, '0')}</span>
                    <span className="faq-question">{item.q}</span>
                    <span className="faq-toggle-circle">
                      {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                    </span>
                  </button>
                  {isOpen && <p className="faq-answer">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </>
  );
}

function LegalBlock({ id, number, title, children }) {
  return (
    <section className="legal-block" id={id}>
      <span className="difference-num">{number}</span>
      <div>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}

function Legal({ onNavigate }) {
  return (
    <>
      <PageHero
        eyebrow="Terms & policies"
        title="Clear terms. Thoughtful travel."
        body="Illustrative policies for the La Castle concierge marketplace demonstration."
        tone="light"
      />
      <section className="tv-section tv-section-tight-top">
        <div className="tv-container legal-layout">
          <aside className="legal-nav">
            <span>On this page</span>
            <a href="#terms">Terms of enquiry</a>
            <a href="#privacy">Privacy policy</a>
            <a href="#cancellation">Cancellation & refunds</a>
            <a href="#disclaimer">Brokerage disclaimer</a>
          </aside>
          <article className="legal-copy">
            <LegalBlock id="terms" number="01" title="Terms of enquiry">
              <p>Submitting an enquiry does not create a confirmed charter booking or contract of carriage. Flights are subject to operator availability, slot approvals, and signed charter agreements arranged offline.</p>
              <p>Indicative prices shown across partner profiles and comparison tools are starting estimates for orientation and vary with routing, positioning, and applicable taxes.</p>
            </LegalBlock>
            <LegalBlock id="privacy" number="02" title="Privacy policy">
              <p>In this frontend demonstration, submitted details remain in browser state only. In production, client details are used solely to prepare charter proposals and coordinate requested travel services.</p>
            </LegalBlock>
            <LegalBlock id="cancellation" number="03" title="Cancellation & refunds">
              <p>Operator cancellation schedules are shared transparently prior to confirmation, and your dedicated La Castle account manager handles any itinerary changes directly.</p>
            </LegalBlock>
            <LegalBlock id="disclaimer" number="04" title="Disclaimers">
              <p>La Castle acts as an aviation concierge and charter broker marketplace and does not directly operate aircraft or issue government travel documents.</p>
            </LegalBlock>
            <div className="legal-cta">
              <p>Have a question about operator terms?</p>
              <Button onClick={() => onNavigate('/contact')}>Visit FAQ & Contact</Button>
            </div>
          </article>
        </div>
      </section>
      <Footer onNavigate={onNavigate} />
    </>
  );
}

function RequestStep({ n, label, active, done }) {
  return (
    <div className={`request-step ${active ? 'active' : ''} ${done ? 'done' : ''}`}>
      <span>{done ? <Check size={13} /> : n}</span>
      <b>{label}</b>
    </div>
  );
}

function Field({ label, placeholder, value, onChange, icon, type = 'text', options = [] }) {
  return (
    <label className="field-label">
      <span>{label}</span>
      <div className="field-control">
        {icon}
        {type === 'select' ? (
          <select value={value} onChange={(e) => onChange(e.target.value)}>
            {options.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        ) : (
          <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
        )}
        {type === 'select' && <ChevronDown size={15} />}
      </div>
    </label>
  );
}

function RequestFlow({ onNavigate }) {
  const params = new URLSearchParams(window.location.search);
  const preselectedOperator = OPERATORS.find(
    (op) => op.slug === (params.get('operator') || params.get('vendor'))
  );
  const preselectedAircraft = FLEET_AIRCRAFT.find((a) => a.id === params.get('aircraft'));
  const [step, setStep] = useState(1);
  const [refId] = useState(() => `LC-${Math.floor(1000 + Math.random() * 8999)}`);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    from: '',
    to: '',
    dates: '',
    passengers: '4',
    tripType: 'Return',
    vendor: preselectedOperator
      ? `${preselectedOperator.name} (${preselectedOperator.indicativeRate})`
      : 'Suggest the best fit',
    aircraft: preselectedAircraft?.name || 'No preference',
    budget: 'I’m open to guidance',
    addons: [],
    name: '',
    whatsapp: '',
    email: '',
    callTime: 'Anytime',
  });

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));
  const toggleAddon = (item) =>
    update('addons', form.addons.includes(item) ? form.addons.filter((a) => a !== item) : [...form.addons, item]);

  if (submitted) {
    return (
      <>
        <section className="subpage-hero-wrap">
          <div className="subpage-hero" style={{ '--bg-image': `url(${IMAGES.finalCta})` }}>
            <div className="subpage-hero-overlay" />
            <div className="subpage-hero-content">
              <div className="confirm-badge">
                <Check size={24} />
              </div>
              <Eyebrow light>Flight request received</Eyebrow>
              <h1>We’ll take it from here.</h1>
              <p>
                Your reference ID is <b>{refId}</b>. A La Castle concierge will contact you within <b>30 minutes</b> to review aircraft availability and next steps.
              </p>
              <div className="hero-stat-pills">
                <span><b>{form.from || 'Flexible origin'} → {form.to || 'Flexible destination'}</b> Route</span>
                <span><b>{form.dates || 'Flexible dates'}</b> Schedule</span>
                <span><b>{form.aircraft}</b> Aircraft class</span>
              </div>
              <div className="hero-buttons" style={{ marginTop: 28 }}>
                <Button variant="light" onClick={() => onNavigate('/')}>Return Home</Button>
                <Button variant="glass" onClick={() => onNavigate('/operators')}>Explore Operators</Button>
              </div>
            </div>
          </div>
        </section>
        <Footer onNavigate={onNavigate} />
      </>
    );
  }

  return (
    <>
      <section className="request-shell">
        <div className="tv-container">
          <div className="request-top">
            <button className="back-button" onClick={() => onNavigate('/')}>
              <ArrowLeft size={15} /> Back to La Castle
            </button>
            <span className="request-secure">
              <LockKeyhole size={14} /> Private flight enquiry · No online payment
            </span>
          </div>

          <div className="request-layout">
            <aside className="request-aside">
              <Eyebrow>Plan your flight</Eyebrow>
              <h1>Your next departure starts here.</h1>
              <p>
                Share what you know so far. Your dedicated La Castle concierge will compare verified operators, routing, and cabin options for your review.
              </p>
              <div className="aside-proof">
                <BadgeCheck size={18} />
                <span>
                  <b>Concierge response within 30 minutes</b>
                  <small>Mon–Sat · Personal offline coordination</small>
                </span>
              </div>
              <div className="request-steps">
                <RequestStep n="01" label="Trip details" active={step === 1} done={step > 1} />
                <RequestStep n="02" label="Aircraft & budget" active={step === 2} done={step > 2} />
                <RequestStep n="03" label="Concierge add-ons" active={step === 3} done={step > 3} />
                <RequestStep n="04" label="Contact details" active={step === 4} done={false} />
              </div>
            </aside>

            <div className="request-form-card">
              <div className="form-card-top">
                <span>STEP 0{step} OF 04</span>
                <span>{step === 1 ? 'Trip details' : step === 2 ? 'Preferences' : step === 3 ? 'Add-ons' : 'Your contact'}</span>
              </div>

              {(preselectedAircraft || preselectedOperator) && (
                <div className="preselected-aircraft-banner">
                  <Plane size={15} />
                  <span>
                    {preselectedAircraft && (
                      <>
                        Selected aircraft: <b>{preselectedAircraft.name}</b> ({preselectedAircraft.hourlyRate})
                      </>
                    )}
                    {preselectedAircraft && preselectedOperator && ' · '}
                    {preselectedOperator && (
                      <>
                        Operator: <b>{preselectedOperator.name}</b>
                      </>
                    )}
                  </span>
                </div>
              )}

              {step === 1 && (
                <>
                  <h2>Where will your journey take you?</h2>
                  <p className="form-intro">Approximate cities and dates are plenty to begin.</p>
                  <div className="form-grid">
                    <Field label="Departure city or airport" placeholder="e.g. Mumbai (VABB)" value={form.from} onChange={(v) => update('from', v)} icon={<MapPin size={15} />} />
                    <Field label="Destination city or airport" placeholder="e.g. Dubai (OMDW)" value={form.to} onChange={(v) => update('to', v)} icon={<Navigation size={15} />} />
                    <Field label="Preferred dates" placeholder="e.g. 18–21 Nov 2026" value={form.dates} onChange={(v) => update('dates', v)} icon={<CalendarDays size={15} />} />
                    <Field label="Passengers" type="select" value={form.passengers} onChange={(v) => update('passengers', v)} options={['1', '2', '3', '4', '5', '6', '8', '10+']} icon={<Users size={15} />} />
                  </div>
                  <div className="trip-toggle">
                    <span>Journey type</span>
                    <div>
                      {['One-way', 'Return', 'Multi-city'].map((type) => (
                        <button key={type} type="button" className={form.tripType === type ? 'selected' : ''} onClick={() => update('tripType', type)}>
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <h2>Aircraft & partner preferences</h2>
                  <p className="form-intro">Leave open for our concierge recommendation, or select a specific partner.</p>
                  <Field
                    label="Preferred charter operator"
                    type="select"
                    value={form.vendor}
                    onChange={(v) => update('vendor', v)}
                    options={['Suggest the best fit', ...OPERATORS.map((op) => `${op.name} (${op.indicativeRate})`)]}
                  />
                  <div className="form-grid" style={{ marginTop: 18 }}>
                    <Field
                      label="Aircraft or category"
                      type="select"
                      value={form.aircraft}
                      onChange={(v) => update('aircraft', v)}
                      options={[
                        'No preference',
                        ...FLEET_AIRCRAFT.map((a) => a.name),
                        'Light Jet',
                        'Midsize Jet',
                        'Heavy Jet',
                        'Ultra Long Range',
                        'VIP Helicopter',
                        'Turboprop',
                      ]}
                    />
                    <Field
                      label="Indicative budget band"
                      type="select"
                      value={form.budget}
                      onChange={(v) => update('budget', v)}
                      options={['I’m open to guidance', 'Under ₹10L', '₹10–25L', '₹25L+', 'International pricing']}
                    />
                  </div>
                  <div className="preference-note">
                    <Sparkles size={18} />
                    <span>
                      <b>Not sure which aircraft fits?</b>
                      <small>We compare runway length, baggage capacity, and operator pricing for you.</small>
                    </span>
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <h2>Personal travel support & add-ons</h2>
                  <p className="form-intro">Select any ground or cabin arrangements you would like coordinated.</p>
                  <div className="addon-grid">
                    {[
                      { name: 'Pickup & drop', icon: <CarFront size={16} /> },
                      { name: 'Hotel & stay', icon: <Hotel size={16} /> },
                      { name: 'Visa assistance', icon: <FileText size={16} /> },
                      { name: 'Bespoke catering', icon: <Coffee size={16} /> },
                      { name: 'Special requests', icon: <Sparkles size={16} /> },
                      { name: 'Ground itinerary', icon: <Navigation size={16} /> },
                    ].map((addon) => (
                      <button
                        key={addon.name}
                        type="button"
                        className={`addon-option ${form.addons.includes(addon.name) ? 'selected' : ''}`}
                        onClick={() => toggleAddon(addon.name)}
                      >
                        {addon.icon}
                        <span>{addon.name}</span>
                        {form.addons.includes(addon.name) ? <Check size={15} /> : <Plus size={15} />}
                      </button>
                    ))}
                  </div>
                  <label className="field-label textarea-label">
                    <span>Additional notes</span>
                    <textarea placeholder="Preferred departure window, pets, luggage, or cabin setup..." />
                  </label>
                </>
              )}

              {step === 4 && (
                <>
                  <h2>Where should your concierge reach you?</h2>
                  <p className="form-intro">A named La Castle coordinator will respond within 30 minutes.</p>
                  <div className="form-grid">
                    <Field label="Full name" placeholder="Your name" value={form.name} onChange={(v) => update('name', v)} icon={<UserRound size={15} />} />
                    <Field label="WhatsApp / Phone" placeholder="+91 98 0000 0000" value={form.whatsapp} onChange={(v) => update('whatsapp', v)} icon={<MessageCircle size={15} />} />
                    <Field label="Email address" placeholder="you@company.com" value={form.email} onChange={(v) => update('email', v)} icon={<Send size={15} />} />
                    <Field label="Preferred contact window" type="select" value={form.callTime} onChange={(v) => update('callTime', v)} options={['Anytime', 'Morning', 'Afternoon', 'Evening']} icon={<Clock3 size={15} />} />
                  </div>
                  <div className="preference-note">
                    <PhoneCall size={17} />
                    <span>
                      <b>Zero commitment</b>
                      <small>Submitting a request never charges a card or locks you in.</small>
                    </span>
                  </div>
                </>
              )}

              <div className="form-actions">
                {step > 1 ? (
                  <button type="button" className="back-button" onClick={() => setStep(step - 1)}>
                    <ArrowLeft size={15} /> Previous step
                  </button>
                ) : (
                  <span />
                )}
                {step < 4 ? (
                  <Button variant="primary" onClick={() => setStep(step + 1)} icon={<ArrowRight size={15} />}>
                    Continue
                  </Button>
                ) : (
                  <Button variant="primary" onClick={() => setSubmitted(true)} icon={<Send size={14} />}>
                    Submit Flight Request
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer onNavigate={onNavigate} />
    </>
  );
}

function Stat({ label, value, change, tone, icon }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon stat-${tone}`}>{icon}</div>
      <span>{label}</span>
      <b>{value}</b>
      <small>{change}</small>
    </div>
  );
}

function DetailSection({ title, children }) {
  return (
    <section className="detail-section">
      <div className="detail-section-heading">
        <h3>{title}</h3>
        <span>•••</span>
      </div>
      {children}
    </section>
  );
}

function AdminInbox({ onNavigate, onToast }) {
  const [selected, setSelected] = useState(enquiries[0]);
  const [filter, setFilter] = useState('All enquiries');
  const [search, setSearch] = useState('');

  return (
    <>
      <div className="admin-topbar">
        <div className="tv-container admin-topbar-inner">
          <div className="admin-brand">
            <WingMark light />
            <span>LA CASTLE <b>DESK</b></span>
            <small>DEMO</small>
          </div>
          <div className="admin-top-actions">
            <button onClick={() => onToast('Demo notification panel.')}>
              <Bell size={17} />
              <span className="notification-dot" />
            </button>
            <button className="admin-user">
              <span className="avatar avatar-small">AR</span>
              <span>Aisha Rahman <small>Lead Concierge</small></span>
              <ChevronDown size={14} />
            </button>
            <button className="logout-button" onClick={() => onNavigate('/')}>
              <LogOut size={15} /> Public Site
            </button>
          </div>
        </div>
      </div>

      <div className="admin-shell">
        <aside className="admin-sidebar">
          <div className="admin-nav-group">
            <span className="admin-nav-label">Workspace</span>
            <button className="active"><LayoutDashboard size={16} /> Enquiry inbox <b>6</b></button>
            <button onClick={() => onToast('Demo follow-ups queue.')}><CalendarDays size={16} /> Follow-ups <b className="muted-badge">3</b></button>
            <button onClick={() => onNavigate('/operators')}><Plane size={16} /> Operator directory</button>
          </div>
          <div className="admin-nav-group">
            <span className="admin-nav-label">Operations</span>
            <button onClick={() => onToast('Demo analytics view.')}><TrendingUp size={16} /> Analytics</button>
            <button onClick={() => onToast('Demo desk settings.')}><Settings2 size={16} /> Desk settings</button>
          </div>
          <div className="admin-sidebar-bottom">
            <div className="desk-online">
              <span className="live-dot" /> Desk online
              <small>Synced</small>
            </div>
          </div>
        </aside>

        <main className="admin-main">
          <div className="admin-page-heading">
            <div>
              <Eyebrow>La Castle operations</Eyebrow>
              <h1>Enquiry inbox</h1>
              <p>Every private charter request, tracked from first call to touchdown.</p>
            </div>
            <div className="admin-heading-actions">
              <Button variant="primary" onClick={() => onToast('Demo CSV export generated.')} icon={<Download size={15} />}>
                Export CSV
              </Button>
            </div>
          </div>

          <div className="inbox-stats">
            <Stat label="Open enquiries" value="18" change="+4 this week" tone="slate" icon={<Zap size={17} />} />
            <Stat label="Avg. response time" value="18 min" change="Within 30m SLA" tone="blue" icon={<Clock3 size={17} />} />
            <Stat label="Quote conversion" value="64%" change="+8.2% this month" tone="green" icon={<TrendingUp size={17} />} />
            <Stat label="Charters arranged" value="₹ 1.2Cr" change="Current quarter" tone="plum" icon={<CircleDollarSign size={17} />} />
          </div>

          <div className="pipeline">
            <div className="pipeline-header">
              <h3>Enquiry pipeline (click to filter)</h3>
              <span><button className="inline-link" onClick={() => setFilter('All enquiries')}>Reset ({filter})</button></span>
            </div>
            <div className="pipeline-bars">
              {[
                ['New', 4, 'new'],
                ['Contacted', 5, 'contacted'],
                ['Quote sent', 3, 'quote'],
                ['Negotiation', 2, 'negotiation'],
                ['Confirmed', 3, 'confirmed'],
                ['Completed', 1, 'completed'],
              ].map(([label, count, tone]) => (
                <button
                  key={label}
                  onClick={() => setFilter(filter === label ? 'All enquiries' : label)}
                  className={`pipeline-item ${filter === label ? 'selected' : ''}`}
                >
                  <span className={`pipeline-bar bar-${tone}`} style={{ height: `${22 + count * 10}px` }} />
                  <b>{count}</b>
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="inbox-content">
            <div className="inbox-list-panel">
              <div className="list-toolbar">
                <div className="admin-search">
                  <Search size={15} />
                  <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search client, ID, or route" />
                </div>
                <button
                  className="toolbar-filter"
                  onClick={() => setFilter(filter === 'All enquiries' ? 'New' : 'All enquiries')}
                >
                  <ListFilter size={14} /> {filter}
                </button>
              </div>
              <div className="enquiry-list">
                {enquiries
                  .filter(
                    (item) =>
                      (filter === 'All enquiries' || item.status === filter) &&
                      [item.name, item.id, item.route, item.vendor]
                        .join(' ')
                        .toLowerCase()
                        .includes(search.toLowerCase())
                  )
                  .map((item) => (
                    <button
                      key={item.id}
                      className={`enquiry-row ${selected.id === item.id ? 'selected' : ''}`}
                      onClick={() => setSelected(item)}
                    >
                      <span className={`avatar avatar-${item.statusTone}`}>{item.initials}</span>
                      <span className="enquiry-row-copy">
                        <b>{item.name}</b>
                        <span>{item.route} · {item.date}</span>
                        <small>{item.id} · {item.vendor}</small>
                      </span>
                      <span className={`status-pill pill-${item.statusTone}`}>{item.status}</span>
                    </button>
                  ))}
              </div>
            </div>

            <div className="enquiry-detail">
              <div className="detail-toolbar">
                <span className={`status-pill pill-${selected.statusTone}`}>{selected.status}</span>
                <div>
                  <button className="icon-button" onClick={() => onToast('Demo note editor opened.')}><Pencil size={15} /></button>
                  <button className="icon-button" onClick={() => onToast('Demo enquiry actions.')}><MoreHorizontal size={17} /></button>
                </div>
              </div>
              <div className="detail-client">
                <span className="avatar avatar-large">{selected.initials}</span>
                <div>
                  <h2>{selected.name}</h2>
                  <span>Enquiry {selected.id} · Received today at 10:42 IST</span>
                </div>
              </div>
              <div className="detail-route">
                <div>
                  <span>Departure</span>
                  <b>{selected.route.split(' → ')[0]}</b>
                </div>
                <ArrowRight size={18} />
                <div>
                  <span>Destination</span>
                  <b>{selected.route.split(' → ')[1]}</b>
                </div>
                <div className="route-date">
                  <CalendarDays size={15} />
                  <span>{selected.date}</span>
                </div>
              </div>
              <div className="detail-sections">
                <DetailSection title="Trip brief">
                  <div className="brief-grid">
                    <span><small>Passengers</small><b>{selected.passengers}</b></span>
                    <span><small>Journey</small><b>Return</b></span>
                    <span><small>Partner</small><b>{selected.vendor}</b></span>
                    <span><small>Indicative quote</small><b>{selected.value}</b></span>
                  </div>
                </DetailSection>
                <DetailSection title="Requested add-ons">
                  <div className="tag-row" style={{ marginTop: 0 }}>
                    <span>Tarmac pickup & drop</span>
                    <span>High-speed Wi-Fi</span>
                    <span>Bespoke catering</span>
                  </div>
                </DetailSection>
                <DetailSection title="Concierge notes">
                  <div className="internal-note">
                    <span className="avatar avatar-small">MR</span>
                    <p>Client prefers a morning slot and quiet cabin configuration. Share two vetted aircraft options before 16:30.</p>
                  </div>
                  <button className="add-note" onClick={() => onToast('Demo note composer opened.')}>
                    <Plus size={14} /> Add internal note
                  </button>
                </DetailSection>
              </div>
              <div className="assignment">
                <div>
                  <span>Assigned coordinator</span>
                  <b>{selected.assignee}</b>
                </div>
                <div>
                  <span>Next reminder</span>
                  <b><Clock3 size={14} /> Today, 16:30</b>
                </div>
                <Button variant="primary" onClick={() => onToast('Demo enquiry status updated.')}>
                  Update Status
                </Button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}

function NotFound({ onNavigate }) {
  return (
    <section className="not-found">
      <div>
        <Eyebrow centered>Off route</Eyebrow>
        <h1>That route isn’t charted.</h1>
        <p>Let’s return you to the La Castle concierge desk.</p>
        <Button onClick={() => onNavigate('/')}>Return Home</Button>
      </div>
    </section>
  );
}

export default App;
