
import cruel1 from '../assets/cruel2.webp';
import cruel2 from '../assets/cruel1.webp';

import jmclegacy1 from '../assets/jmclegacy1.webp';
import jmclegacy2 from '../assets/jmclegacy2.webp';

import anns1 from '../assets/anns1.webp';

import kinyozi1 from '../assets/kinyozi2.webp';
import kinyozi2 from '../assets/kinyozi1.jpg';

import goodhope1 from '../assets/goodhope1.webp';
import goodhope2 from '../assets/goodhope2.webp';

import suma1 from '../assets/suma2.webp';
import suma2 from '../assets/suma1.jpg';

import highway1 from '../assets/highway2.webp';
import highway2 from '../assets/highway1.jpg';

import salon1 from '../assets/salon1.webp';
import salon2 from '../assets/salon2.jpg';

// Offline Apps (Module screenshots)
import dairy1 from '../assets/dairy1.webp';
import dairy2 from '../assets/dairy2.webp';
import dairy3 from '../assets/dairy3.webp';
import dairy4 from '../assets/dairy4.webp';

import shop1 from '../assets/tracker1.webp';
import shop2 from '../assets/tracker2.webp';
import shop3 from '../assets/tracker3.webp';
import shop4 from '../assets/tracker4.webp';

export const CONTACT_INFO = {
  phoneDisplay: '+254 741 144 959',
  phoneRaw: '+254741144959',
  whatsappNumber: '254741144959',
};

// 2. ALL PROJECTS & APPS
export const PROJECTS = [
  {
    id: 'salon',
    title: "CyberPunk inspired Salon",
    category: 'Websites',
    tech: 'React',
    images: [salon1, salon2],
    description: 'A futuristic, cyberpunk-inspired salon website built with neon visuals, smooth animations, and instant WhatsApp booking to help modern beauty brands stand out and attract clients.',
    liveUrl: 'https://kuitech-code.github.io/salon/',
    googleBusinessUrl: null,
    forSale: true,
  },
  {
    id: 'goodhope',
    title: 'Goodhope Nyahururu Hospital',
    category: 'Websites',
    tech: 'React',
    images: [goodhope1, goodhope2], // [Desktop, Mobile]
    description: '24/7 healthcare website featuring service directories, accepted medical insurance covers, and appointment booking.',
    liveUrl: 'https://goodhopenyahururuhospital.co.ke',
    googleBusinessUrl: 'https://share.google/eJiLezjOvhLrVb22B',
    forSale: false,
  },
  {
    id: 'highwayschool',
    title: 'Nyahururu Highway Schools',
    category: 'Websites',
    tech: 'WordPress',
    images: [highway1, highway2],
    description: 'Complete school portal with CBC & 8-4-4 curriculum details, news updates, exam highlights, and online admissions.',
    liveUrl: 'https://highwayschoolnyahururu.org',
    googleBusinessUrl: 'https://share.google/kMIqVr9DNhNWjQun1',
    forSale: false,
  },
  {
    id: 'sumahealth',
    title: 'Suma Health & Wellness',
    category: 'Websites',
    tech: 'React',
    images: [suma1, suma2],
    description: 'Modern wellness clinic website designed for clear service presentation and local patient discovery.',
    liveUrl: 'https://sumahealth.co.ke',
    googleBusinessUrl: 'https://share.google/FKBbvEzX3URQb27tQ',
    forSale: false,
  },
  {
    id: 'jmclegacy',
    title: 'Jacob Macharia Chege Foundation',
    category: 'Websites',
    tech: 'Odoo',
    images: [jmclegacy1, jmclegacy2],
    description: 'Non-profit foundation website showcasing community initiatives, volunteer sign-ups, and donation programs.',
    liveUrl: 'https://jmclegacy.org',
    googleBusinessUrl: null,
    forSale: false,
  },
  {
    id: 'annsplace',
    title: "Ann's Place Luxury Salon",
    category: 'Websites',
    tech: 'React',
    images: [anns1],
    description: 'Stylish salon showcase highlighting dreadlocks and nail care services in Mairo-Inya.',
    liveUrl: 'https://kuitech-code.github.io/annsplace-salon/',
    googleBusinessUrl: null,
    forSale: false,
  },
  {
    id: 'kinyozi',
    title: 'Modern Kinyozi & Grooming Site',
    category: 'Websites',
    tech: 'React',
    images: [kinyozi1, kinyozi2],
    description: 'Ready-to-launch barbershop website template. Available for purchase and full customization for your brand.',
    liveUrl: 'https://kuitech-code.github.io/kinyozi/',
    googleBusinessUrl: null,
    forSale: true,
  },
  {
    id: 'cruel',
    title: 'The Beautiful Cruelty',
    category: 'Websites',
    tech: 'Web Design',
    images: [cruel1, cruel2],
    description: 'Poetry site designed for authors, poets, and artists! Whether you want to showcase your portfolio, publish your writing, sell your books and art, or connect with fans.',
    liveUrl: null,

    // liveUrl: 'https://kuitech-code.github.io/cruel/',
    googleBusinessUrl: null,
    forSale: false,
  },

  // --- OFFLINE APPS (Multiple module screens) ---
  {
    id: 'dairy-tracker',
    title: 'Dairy Farm Manager App',
    category: 'Apps',
    tech: 'Offline Android App',
    images: [dairy1, dairy2, dairy3, dairy4],
    description: 'Affordable, lightweight app that tracks your dairy farm from individual cows to daily milk production. Works 100% offline with local storage, zero ads, and a simple one-time payment.',
    highlights: ['100% Offline', 'One-Time Payment', 'No Ads', 'Local Data Storage'],
    liveUrl: null,
    googleBusinessUrl: null,
    forSale: true,
  },
  {
    id: 'shop-profit',
    title: 'Small Shop Profit Tracker',
    category: 'Apps',
    tech: 'Offline Android App',
    images: [shop1, shop2, shop3, shop4],
    description: 'Simple, profit and sales tracker built for small shops. No complicated accounting, no hidden monthly fees, and works completely offline, just buy once and start tracking.',
    highlights: ['100% Offline', 'No Hidden Fees', 'Easy Record Keeping', 'One-Time Purchase'],
    liveUrl: null,
    googleBusinessUrl: null,
    forSale: true,
  },
];

export const PRICING_TIERS = [
  {
    name: 'Starter & Simple Sites',
    subtitle: 'Personal brands, portfolios, blogs & small local businesses',
    features: [
      'Clean, mobile-first custom design',
      'Free Google Business Profile setup & Maps listing',
      'WhatsApp & direct call integration',
      'Fast loading & basic SEO setup',
    ],
  },
  {
    name: 'Business Websites, SaaS & Portals',
    subtitle: 'Clinics, schools, organizations & growing companies',
    featured: true,
    features: [
      'Multi-page site (React, WordPress, or Odoo)',
      'Free Google Business Profile setup & verification',
      'Service catalogs, galleries & inquiry forms',
      'Domain & email setup',
    ],
  },
  {
    name: 'E-Commerce, Apps & Bots',
    subtitle: 'Online stores, bots & custom offline/online business apps',
    features: [
      'Full product catalogs, carts & WhatsApp/online checkout',
      'Custom lightweight mobile apps (like our Dairy & Shop trackers)',
      'Free Google Business Profile setup (for web packages)',
      'Tailored pricing based on features & project size',
    ],
  },
];
