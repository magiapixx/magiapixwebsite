import type { WorkSlug } from '../routes';

export interface ServiceItem {
  id: string;
  label: string;
  image: string;
  alt: string;
}

export interface TestimonialItem {
  image: string;
  quote: string;
  author: string;
  role: string;
}

export interface CaseStudyData {
  slug: WorkSlug;
  title: string;
  services: string;
  year: string;
  heroImage: string;
  problem: string;
  solution: string;
  galleryImages: string[];
  galleryLayout?: 'single-16-9';
  galleryTopAlignedIndices?: number[];
  galleryContainIndices?: number[];
  galleryCenterIndices?: number[];
  nextSlug: WorkSlug;
  nextTitle: string;
  nextImage: string;
}

export const HOME_PAGE_IMAGES = {
  hero:
    'https://images.unsplash.com/photo-1727341557146-4abab94d0812?auto=format&fit=crop&w=1440&q=85',
  about:
    'https://images.unsplash.com/photo-1701259057784-e154c9c55d59?auto=format&fit=crop&w=900&q=85',
  services: [
    'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1523726491678-bf852e717f6a?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1200&q=80',
  ],
  testimonials: [
    'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1632765854612-9b02b6ec2b15?auto=format&fit=crop&w=900&q=80',
  ],
  cta: 'https://images.unsplash.com/photo-1477346611705-65d1883cee1e?auto=format&fit=crop&w=1600&q=85',
  ctaAlt: 'Red mountain ridges at dusk',
} as const;

export const COMING_SOON_PROJECT_IMAGES = {
  productMockup:
    'https://images.unsplash.com/photo-1778665654058-dcd700142738?fm=jpg&q=85&w=1400&auto=format&fit=crop&ixlib=rb-4.1.0',
  mobileMockup:
    'https://images.unsplash.com/photo-1783194588870-c00c3b134780?auto=format&fit=crop&w=1400&q=85',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'brand-identity',
    label: 'Brand Identity',
    image:
      'https://framerusercontent.com/images/xZqLACholE0zGFCuBY6BCTkS0Q.jpg?scale-down-to=512&width=1800&height=1200',
    alt: 'packaging mockup',
  },
  {
    id: 'web-design',
    label: 'Web Design',
    image:
      'https://framerusercontent.com/images/ibK4qeHfvezs2TSain0S4qKiUw.jpg?scale-down-to=512&width=2400&height=2090',
    alt: 'device mockup',
  },
  {
    id: 'art-direction',
    label: 'Art Direction',
    image:
      'https://framerusercontent.com/images/G9TnW1RwjOmRyAyKOgq5iQuyo.webp?scale-down-to=512&width=800&height=533',
    alt: 'tube mockup',
  },
  {
    id: 'brand-strategy',
    label: 'Brand Strategy',
    image:
      'https://framerusercontent.com/images/WK3w4kFOfpSZAZeLFedlq0pdSnU.jpg?scale-down-to=512&width=1400&height=1167',
    alt: 'stationery mockup',
  },
  {
    id: 'creative-dev',
    label: 'Creative Dev.',
    image:
      'https://framerusercontent.com/images/ihu9kL8lHqyZpnksNz4pBiBhNZ8.webp?scale-down-to=512&width=700&height=525',
    alt: 'device mockup',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    image:
      'https://framerusercontent.com/images/BCLLeDwONRFMBaVwU97i3beBdk.jpg?scale-down-to=1024&width=978&height=1200',
    quote:
      'She understood our vision perfectly and brought it to life with creativity and care. The final result exceeded our expectations.',
    author: 'Yinka Arowolo',
    role: 'Founder',
  },
  {
    image:
      'https://framerusercontent.com/images/Ww27EumLnuAovzXwTfbw1HjFrjg.jpg?scale-down-to=1024&width=1080&height=1350',
    quote:
      'Her creativity and attention to detail made the entire process seamless. She delivered exactly what we envisioned',
    author: 'Oprah Winifred',
    role: 'Director',
  },
  {
    image:
      'https://framerusercontent.com/images/EH160AiMLwBcksdDTbA6bRk7fok.png?scale-down-to=1024&width=898&height=1200',
    quote:
      'Working with her was effortless. She understood what we needed and delivered beautiful work that truly elevated our brand',
    author: 'Helen Paul',
    role: 'Manager',
  },
];

export const CASE_STUDIES: Record<WorkSlug, CaseStudyData> = {
  lukaku: {
    slug: 'lukaku',
    title: 'Lukaku',
    services: 'Brand Strategy, Art Direction',
    year: '2024',
    heroImage:
      'https://framerusercontent.com/images/7xyjTn8YysfhPejOiQ6Sf11E0o.webp?width=1600&height=1280',
    problem:
      'A growing cultural platform needed a visual identity that could feel confident, fluid, and deeply human across every touchpoint.',
    solution:
      'A flexible visual language built from bold type, saturated color, and modular graphic systems that make each story feel connected.',
    galleryImages: [
      'https://framerusercontent.com/images/vU38bIVGWkIIZcOsNihsRMNkMNE.png?width=876&height=1200',
      'https://framerusercontent.com/images/hGUB4bwROyNRGhLqlovAxryiI.png?width=876&height=1200',
      'https://framerusercontent.com/images/IcdGo5zgCeMa2OakIRvxetcwT0.png?width=876&height=1200',
      'https://framerusercontent.com/images/vU38bIVGWkIIZcOsNihsRMNkMNE.png?width=876&height=1200',
      'https://framerusercontent.com/images/mXiGtQIBIW4TJ0Z6WkjdEq4Og.png?width=876&height=1200',
      'https://framerusercontent.com/images/sDcBU4m4BOIMkcrW52PCqFloL2k.png?width=876&height=1200',
      'https://framerusercontent.com/images/jsbK3eyAUJrgMaJBoXFTRy5yFc.png?width=876&height=1200',
    ],
    nextSlug: 'makanaki',
    nextTitle: 'Makanaki',
    nextImage:
      'https://framerusercontent.com/images/OMznM0uU7q4JaOGfTmA5N2ZCI.png?scale-down-to=1024&width=2000&height=1500',
  },
  makanaki: {
    slug: 'makanaki',
    title: 'Makanaki',
    services: 'Digital Product, Design',
    year: '2024',
    heroImage:
      'https://framerusercontent.com/images/OMznM0uU7q4JaOGfTmA5N2ZCI.png?width=2000&height=1500',
    problem:
      'An ambitious service needed a product experience that made complex everyday choices feel intuitive and calm.',
    solution:
      'We designed an editorial product system with decisive hierarchy, familiar gestures, and moments of warmth throughout the journey.',
    galleryImages: [
      'https://framerusercontent.com/images/hGUB4bwROyNRGhLqlovAxryiI.png?width=876&height=1200',
      'https://framerusercontent.com/images/GseMenoRjwfTQZCvi7DNWP0ZFgw.png?width=898&height=1200',
      'https://framerusercontent.com/images/PG3weNsbriAp37CQp98sxKg5lU4.png?width=876&height=1200',
      'https://framerusercontent.com/images/hGUB4bwROyNRGhLqlovAxryiI.png?width=876&height=1200',
      'https://framerusercontent.com/images/GseMenoRjwfTQZCvi7DNWP0ZFgw.png?width=898&height=1200',
      'https://framerusercontent.com/images/mXiGtQIBIW4TJ0Z6WkjdEq4Og.png?width=876&height=1200',
      'https://framerusercontent.com/images/jsbK3eyAUJrgMaJBoXFTRy5yFc.png?width=876&height=1200',
    ],
    nextSlug: 'zanku',
    nextTitle: 'Zanku',
    nextImage:
      'https://framerusercontent.com/images/JQAdNqgnteiL0ZsVQnkjvbxTLk.jpg?scale-down-to=1024&width=1800&height=1200',
  },
  zanku: {
    slug: 'zanku',
    title: 'Zanku',
    services: 'Identity, Packaging',
    year: '2025',
    heroImage:
      'https://framerusercontent.com/images/JQAdNqgnteiL0ZsVQnkjvbxTLk.jpg?width=1800&height=1200',
    problem:
      'A new food concept needed to earn immediate shelf recognition without losing its sense of place and craft.',
    solution:
      'The identity balances characterful typography with clear packaging architecture, allowing the product and provenance to lead.',
    galleryImages: [
      'https://framerusercontent.com/images/sDcBU4m4BOIMkcrW52PCqFloL2k.png?width=876&height=1200',
      'https://framerusercontent.com/images/mXiGtQIBIW4TJ0Z6WkjdEq4Og.png?width=876&height=1200',
      'https://framerusercontent.com/images/GseMenoRjwfTQZCvi7DNWP0ZFgw.png?width=898&height=1200',
      'https://framerusercontent.com/images/PG3weNsbriAp37CQp98sxKg5lU4.png?width=876&height=1200',
      'https://framerusercontent.com/images/jsbK3eyAUJrgMaJBoXFTRy5yFc.png?width=876&height=1200',
      'https://framerusercontent.com/images/IcdGo5zgCeMa2OakIRvxetcwT0.png?width=876&height=1200',
      'https://framerusercontent.com/images/hGUB4bwROyNRGhLqlovAxryiI.png?width=876&height=1200',
    ],
    nextSlug: 'kikiski',
    nextTitle: 'JavaHeat',
    nextImage: '/assets/aistudio/javaheat-banner-cover.webp',
  },
  kikiski: {
    slug: 'kikiski',
    title: 'JavaHeat',
    services: 'Packaging, Art Direction',
    year: '2025',
    heroImage: '/assets/aistudio/javaheat-banner-cover.webp',
    problem:
      'A premium white charcoal brand needed packaging and visual identity that communicates pure craft and high-end culinary standards.',
    solution:
      'We designed a striking charcoal-black packaging system paired with natural textures and precise typography to establish immediate authority.',
    galleryImages: [
      '/src/assets/images/javaheat_white_logo_1796484680473.webp',
      '/assets/aistudio/Gemini_Generated_Image_dgyh8hdgyh8hdgyh_18332ba9.webp',
      '/assets/aistudio/Gemini_Generated_Image_nwcusdnwcusdnwcu_6f6c6fa5.webp',
      '/assets/aistudio/Gemini_Generated_Image_7hxd427hxd427hxd_0d214cc9.webp',
    ],
    galleryLayout: 'single-16-9',
    galleryCenterIndices: [0],
    nextSlug: 'veloura',
    nextTitle: 'Veloura',
    nextImage: '/assets/aistudio/veloura-red-lip-collection.webp',
  },
  veloura: {
    slug: 'veloura',
    title: 'Veloura',
    services: 'Packaging, Art Direction',
    year: '2025',
    heroImage: '/assets/aistudio/veloura-red-lip-collection.webp',
    problem:
      'A contemporary beauty label needed a cohesive lip collection identity and packaging system capable of commanding immediate shelf and digital presence.',
    solution:
      'We crafted a monochromatic crimson visual world concept pairing tactile matte-and-gloss vessel finishes with crisp typography and high-contrast studio art direction.',
    galleryImages: [
      '/assets/aistudio/veloura-stone-lip-tint.webp',
      '/assets/aistudio/veloura-model-rattan-lip-tint.webp',
      '/assets/aistudio/veloura-billboard.webp',
      '/assets/aistudio/veloura-model-armchair.webp',
      '/assets/aistudio/veloura-stone-lipstick.webp',
      '/assets/aistudio/veloura-stone-unboxing.webp',
      '/assets/aistudio/veloura-stone-shopping-bag.webp',
    ],
    galleryTopAlignedIndices: [1, 3],
    nextSlug: 'lukaku',
    nextTitle: 'Lukaku',
    nextImage:
      'https://framerusercontent.com/images/7xyjTn8YysfhPejOiQ6Sf11E0o.webp?scale-down-to=1024&width=1600&height=1280',
  },
};

export const ABOUT_DATA = {
  heroImage:
    'https://framerusercontent.com/images/JLgMePMbbEAQlAI9E3EiyKNamG4.png?width=3600&height=2400',
  intro:
    'Magiapix is a multidisciplinary creative studio that finds meaning in the details. We bring together strategy, visual language, and creative thinking to build identities and experiences that feel clear, memorable, and distinctly their own. Our approach is rooted in curiosity, allowing each project to unfold through thoughtful exploration, strong ideas, and a clear sense of purpose.',
  industries: [
    'Fashion',
    'Beauty',
    'Technology',
    'Hospitality',
    'Lifestyle',
    'Finance',
    'Healthcare',
    'Entertainment',
    'Real Estate',
    'Food & Beverage',
  ],
  quote:
    '“I’m drawn to the details, the unexpected ideas, and the moments where creativity finds purpose. That’s where I believe meaningful design begins.”',
  portraitImage:
    'https://framerusercontent.com/images/YghwlUBlwjaJuF72p0ZhoLUd9xA.jpg?width=736&height=920',
  clients: [
    'Forty Seven',
    'Dune Studio',
    'Kabiru Brand',
    'Vale Studio',
    'Adigun & Co',
    'Forma Skin',
  ],
  stats: [
    {
      value: 47,
      suffix: '+',
      label: 'Projects',
      description: 'Creating work that makes ideas impossible to ignore.',
    },
    {
      value: 47,
      suffix: '%',
      label: 'Clients',
      description: 'Design that delivers beyond expectations.',
    },
    {
      value: 44,
      suffix: '+',
      label: 'Awards',
      description: 'Recognized for creativity, craft, and innovation.',
    },
  ],
  process: [
    {
      title: '01 — Explore',
      description:
        'Understanding the idea, asking the right questions, and uncovering what makes the project unique.',
      image:
        'https://framerusercontent.com/images/AXLt9sKWF8DFTB31mWe11doE4.png?width=1280&height=1699',
    },
    {
      title: '02 — Create',
      description:
        'Turning insights into concepts, refining the visual direction, and building a clear, distinctive design.',
      image:
        'https://framerusercontent.com/images/XghehlpQGgQhuKN7TBeGLB03RQ.png?width=1280&height=1699',
    },
    {
      title: '03 — Refine',
      description:
        'Fine-tuning every detail, bringing the pieces together, and delivering a thoughtful final experience.',
      image:
        'https://framerusercontent.com/images/IlCwqadlbBDI3Nl3QG8MqCGiH4.png?width=1280&height=1699',
    },
  ],
};

export const CONTACT_DATA = {
  heading: 'CONTACT',
  subtitle: 'Let’s build something together and make it meaningful.',
  heroImage:
    'https://framerusercontent.com/images/tokZ0Dea77wz1odM9daumNTiw.png?width=3600&height=2400',
  email: 'hello@magiapix.com',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/47thegreat' },
    { label: 'Behance', href: 'https://www.behance.net/creative47' },
    { label: 'X (Twitter)', href: 'https://x.com/47thegreat_' },
    { label: 'Linkedin', href: 'https://www.linkedin.com/in/akinbinuakintayo/' },
  ],
};
