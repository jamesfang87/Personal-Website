// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE TO MAKE THE SITE YOURS.
//  Every word and link on the site comes from here.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Hongbo Fang',
  firstName: 'Hongbo',
  lastName: 'Fang',
  metaDescription:
    'Hongbo Fang — undergraduate computer science student at UT Austin interested in computer vision, embodied AI, and how machines can understand the physical world.',

  socials: {
    github: 'https://github.com/jamesfang87',
    linkedin: 'https://www.linkedin.com/in/james-fang-aa31b2285/',
  },

  hero: {
    // Drop your photo at public/portrait.jpg to replace the placeholder.
    photo: './portrait.jpg',
    photoFallback: './portrait-placeholder.svg',
    photoAlt: 'Portrait of Hongbo Fang',
    firstName: 'Hongbo',
    lastName: 'Fang',
    statement:
      'I am an undergraduate computer science student at UT Austin interested in computer vision, embodied AI, and how machines can understand the physical world.',
  },

  news: {
    title: 'News',
    items: [
      { date: '2026', text: 'Released Placard, an open-source art museum trading card game.' },
      { date: '2026', text: 'Released NanoJAX, a lightweight autodiff library with tensors, neural networks, and optimizers.' },
      { date: '2026', text: 'Released Phi, a programming language built around mutable value semantics.' },
    ],
  },

  research: {
    title: 'Research',
    items: [
      {
        title: 'UT Austin Computer Vision Group',
        description:
          'My current research is on learning view-invariant representations for egocentric and exocentric videos.',
      },
      {
        title: 'VLM Research Lab',
        description: 'Previously, I worked on sign language recognition in the VLM Research Lab.',
      },
    ],
  },

  projects: {
    title: 'Projects',
    items: [
      {
        slug: 'phi',
        name: 'Phi',
        title: 'Phi: A Programming Language Built Around Mutable Value Semantics',
        repo: 'https://github.com/jamesfang87/Phi-Programming-Lang',
        description:
          'Phi is a modern programming language inspired by Hylo and Rust, built around mutable value semantics.',
      },
      {
        slug: 'nanojax',
        name: 'NanoJAX',
        title: 'NanoJAX: A Lightweight Autodiff Library',
        repo: 'https://github.com/jamesfang87/NanoJAX',
        description:
          'NanoJAX is a lightweight autodiff library, plus tensors, neural networks, optimizers, and dataset loaders.',
      },
      {
        slug: 'placard',
        name: 'Placard',
        title: 'Placard: An Open-Source Art Museum Trading Card Game',
        repo: 'https://github.com/jamesfang87/placard',
        description:
          'Placard is an open-source art museum trading card game. You can photograph works in the room to mint Field Capture cards, open daily Archive packs, complete themed collections, and trade with friends.',
      },
    ],
  },
};
