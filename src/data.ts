/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuCategory } from './types';

export const MENU_DATA: MenuCategory[] = [
  {
    id: 'omakase',
    title: 'Chef’s Omakase',
    subtitle: 'A fully curated multi-course progression shaped by Japanese technique, showcasing dry-aged local fish.',
    items: [
      {
        id: 'omakase-signature',
        name: 'Sachi Signature Omakase',
        jpName: '幸・おまかせ',
        description: 'An intimate 16-course progression served at our raw timber counter. Includes three aged appetizers, ten seasonal hand-crafted nigiri pieces, a house-infused dashi broth, and hand-churned matcha ice cream.',
        price: '$185',
        tags: ['Signature', 'Seasonal', 'Aged Seafood']
      },
      {
        id: 'omakase-short',
        name: 'Twilight Omakase',
        jpName: '夕暮れ・おまかせ',
        description: 'A compressed 11-course tasting designed for early evening dining. Features seven signature dry-aged nigiri cuts, seasonal chawanmushi, and dynamic handrolls.',
        price: '$125',
        tags: ['Early Seating', 'Aged Seafood']
      }
    ]
  },
  {
    id: 'chirashi',
    title: 'Chirashi & Bowls',
    subtitle: 'Treasures of the Sea beautifully arranged over warm, seasoned vinegared rice.',
    items: [
      {
        id: 'chirashi-tokusen',
        name: 'Tokusen Sachi Chirashi Bowl',
        jpName: '特選ちらし寿司',
        description: 'Our crown jewel bowl: premium dry-aged bluefin tuna (otoro & akami), hand-dived sea urchin (uni), cured salmon roe (ikura), sweet flame-seared prawn, snapper, and aged kingfish. Crowned with a organic cured egg yolk and fresh stone-ground Shizuoka wasabi.',
        price: '$68',
        tags: ['Premium', 'Chef Recommended'],
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvKmcR-O4fJvDqbBYoJwDU1s5h0WIuvpovCsUGTS2DIeOP31Fp_-uk3K1duN8J6gQx00C351ottrjyb1w5B2VqSJnqRY5eAue9yHt1l2XfTjvdYa3rkDje_6wV-TVrt8mn2ROC9HssE8x9D7MZ7D8ygUp72-lflahhuX6PPzoaNwkq45Hw3VT67HQcF2J4jqMeoPZxv0-xtlA-OY22qBtnLaUK3A6xfrKxjLNo6_nqOs9BAKQTAafxHchP-8pFLp9XA33vS18uGHU'
      },
      {
        id: 'chirashi-salmon',
        name: 'Dry-Aged Salmon & Ikura Bowl',
        jpName: '熟成鮭といくら丼',
        description: 'Hokkaido-style bowl with 7-day dry-aged Tasmanian salmon belly slices, soy-cured salmon roe (ikura), fresh shiso leaf, and pickled radish over our house blend sushi rice.',
        price: '$48',
        tags: ['Aged Salmon']
      },
      {
        id: 'chirashi-tuna',
        name: 'Aged Hon-Maguro Bowl',
        jpName: '熟成本鮪鉄火丼',
        description: 'Rich slices of bluefin tuna dry-aged for 10 days to unlock intense umami. Served with house aged soy glaze and pickled ginger.',
        price: '$54',
        tags: ['Bluefin Tuna', 'Aged Seafood']
      }
    ]
  },
  {
    id: 'nigiri',
    title: 'Nigiri & Sashimi',
    subtitle: 'Individual selections of dry-aged seafood resting on warm, premium rice.',
    items: [
      {
        id: 'nigiri-otoro',
        name: 'Aged Otoro Nigiri',
        jpName: '熟成大トロ',
        description: 'Fatty bluefin tuna belly, dry-aged for 12 days to tenderize fibers and intensify flavor, lightly brushed with nikiri sweet soy.',
        price: '$18 / pc'
      },
      {
        id: 'nigiri-uni',
        name: 'Hokkaido Sea Urchin Gunkan',
        jpName: '北海道産ウニ軍艦',
        description: 'Sweet, creamy sea urchin from Hokkaido wrapped in crisp premium Ariake nori.',
        price: '$22 / pc'
      },
      {
        id: 'nigiri-hamachi',
        name: '7-Day Dry-Aged Kingfish',
        jpName: '熟成ひらまさ',
        description: 'Aged Spencer Gulf kingfish with a delicate touch of house-pickled sudachi zest.',
        price: '$10 / pc'
      },
      {
        id: 'nigiri-anago',
        name: 'Flame-Seared Sea Eel',
        jpName: '煮穴子',
        description: 'Simmered salt-water eel, flame-seared right before serving, drizzled with sweet reduced eel tsume sauce.',
        price: '$12 / pc'
      }
    ]
  },
  {
    id: 'sake',
    title: 'Curated Drinks & Sake',
    subtitle: 'Carefully chosen sakes and beverages designed to elevate the rich umami of dry-aged fish.',
    items: [
      {
        id: 'sake-signature',
        name: 'Sachi Junmai Daiginjo (300ml)',
        jpName: '幸 純米大吟醸',
        description: 'Our signature house sake with a polished ratio of 45%. Exhibits notes of crisp green apple, white peach, and a silky, lingering mineral finish.',
        price: '$42'
      },
      {
        id: 'sake-dry',
        name: 'Kariho Namahage Super Dry (Glass)',
        jpName: '刈穂 超辛口',
        description: 'A dry, robust sake that slices through the rich fats of aged Otoro and Salmon perfectly.',
        price: '$16'
      },
      {
        id: 'whisky-yamazaki',
        name: 'Yamazaki 12 Year Single Malt',
        jpName: '山崎12年',
        description: 'The pioneer of Japanese single malt whisky. Complex, fruity, with subtle notes of Japanese oak (mizunara).',
        price: '$28 / pour'
      },
      {
        id: 'tea-sencha',
        name: 'Uji Stone-Ground Sencha',
        jpName: '宇治煎茶',
        description: 'Premium green tea from Kyoto, brewed at exactly 70°C to release sweet, grassy, non-bitter notes.',
        price: '$8'
      }
    ]
  }
];

export const PROCESS_STEPS = [
  {
    step: 'I',
    title: 'Sourcing of Treasures (Umi no Sachi)',
    description: 'We procure local pristine seafood on a daily basis directly from trusted fishermen across Port Phillip Bay, Lakes Entrance, and select Hokkaido waters. We look for deep fat distribution and muscular integrity.'
  },
  {
    step: 'II',
    title: 'The Art of Dry Ageing (Jukusei)',
    description: 'Each cut of fish is carefully scaled, dressed, and placed in our custom temperature and humidity-controlled ageing cabinet. Aged for anywhere from 3 to 14 days, this process breaks down complex proteins into flavorful free amino acids (glutamates), reducing water weight and multiplying natural umami tenfold.'
  },
  {
    step: 'III',
    title: 'The Perfect Shari (Vinegared Rice)',
    description: 'Our sushi rice is sourced from Yamagata prefecture, cooked in alkaline spring water, and folded in dynamic custom-blended red vinegar (Akazu) made from long-fermented sake lees. Kept strictly at body temperature to optimize melt-in-the-mouth texture.'
  },
  {
    step: 'IV',
    title: 'The Cut & Serve (Shun)',
    description: 'Using traditional hand-forged Yanagiba knives, our chefs slice each aged piece to micrometric precision. Seasoned with hand-pressed sea salt, stone-ground Shizuoka wasabi, and a light brush of aged nikiri sweet soy sauce. The piece is served immediately to be consumed within ten seconds.'
  }
];

export const FAQ_DATA = [
  {
    q: 'What is dry-aged sushi?',
    a: 'Just like dry-ageing steak, dry-ageing fish involves hanging or placing pristine seafood in strict climate conditions. It allows natural enzymes to break down proteins, producing high levels of umami (glutamic acids) while softening the texture of the fish to create a buttery mouthfeel.'
  },
  {
    q: 'Do you offer vegetarian options?',
    a: 'Because our concept is deeply focused on marine treasures (Umi no Sachi), our Omakase and Chirashi offerings are heavily seafood-based. We can accommodate some pescatarian diets, but unfortunately, we cannot offer full vegetarian or vegan alternative courses for Omakase.'
  },
  {
    q: 'Do I need a reservation?',
    a: 'Reservations are highly recommended. Our raw timber counter has only 8 seats, and table seating is strictly limited to preserve Sachi’s quiet, intimate setting. Walk-ins are accommodated only if a booking is cancelled.'
  }
];
