// ─────────────────────────────────────────────────────────────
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
    email: 'mailto:hfang@cs.utexas.edu',
  },

  hero: {
    // Drop your photo at public/portrait.jpg to replace the placeholder.
    photo: './portrait.jpg',
    photoFallback: './portrait-placeholder.svg',
    photoAlt: 'Portrait of Hongbo Fang',
    firstName: 'Hongbo',
    lastName: 'Fang',
    statement:
      'Hi, my name is Hongbo Fang (方鸿博), but I usually go by James. I’m a CS undergrad at [UT Austin](https://www.cs.utexas.edu/) working with [Joungbin An](https://sites.google.com/view/joungbinan/) in the UT Austin Computer Vision Group. Previously, I worked on sign language translation at the [UT Arlington VLM Research Lab](https://crystal.uta.edu/~athitsos/vlm/). My research interests include computer vision, embodied AI, and world understanding.',
  },

  news: {
    title: 'News',
    // Write links inline as [label](./releases.html?project=phi#v0-1-0) or [label](https://...).
    // Release notes live at releases.html?project=<slug>; anchors are the version with
    // dots replaced by hyphens (v0.1.0 → #v0-1-0).
    items: [
      {
        date: 'Dec 2026',
        text: 'NanoJAX CPU optimizations are fully completed, with release notes [here](./releases.html?project=nanojax#v0-1-0). Onward to GPU and CUDA support!',
      },
      {
        date: 'Oct 2026',
        text: 'The first release of Phi is here! Read the [release notes](./releases.html?project=phi#v0-1-0) for more details.',
      },
    ],
  },

  research: {
    title: 'Research',
    items: [
      {
        title: 'UT Austin Computer Vision Group',
        advisor: 'Advised by [Joungbin An](https://sites.google.com/view/joungbinan/)',
        description:
          'I am currently working on cross-view understanding for egocentric and exocentric videos.',
      },
      {
        title: 'UT Arlington VLM Research Lab',
        advisor: 'Advised by [Prof. Vassilis Athitsos](https://athitsos.utasites.cloud/)',
        description:
          'At the VLM Lab, I led a team to improve isolated sign language recognition (ISLR) using contrastive learning. You can read more about our work [here](./cool.html).'
      },
    ],
  },

  about: {
    title: 'About me',
    // Add paragraphs here to fill in the About me page.
    paragraphs: ['Hi! My name is James and I\'m a CS undergrad at UT interested in AI/ML and programming languages. In my free time, I enjoy playing the violin and conducting. I also like traveling and taking many pictures along the way (although my photography skills are questionable). If you have similar interests, please reach out- I would love to talk!'],
  },

  blog: {
    title: 'Blog',
    intro: '',
    // Add posts here. An optional href turns the title into a link.
    posts: [
      {
        date: 'Dec 2026',
        title: 'Hello 2027!',
        summary: 'Happy new year!',
        href: './posts/post-0.html',
      },
    ],
  },

  projects: {
    title: 'Projects',
    items: [
      {
        slug: 'phi',
        name: 'Phi',
        title: 'Phi Programming Language',
        repo: 'https://github.com/jamesfang87/Phi-Programming-Lang',
        centered: true,
        image: './projects/phi.png',
        imageAlt: 'Black-and-white editorial collage of Phi math and algorithm programs surrounding a smaller italic LaTeX phi glyph filled with white code',
        description:
          'Phi is a modern programming language inspired by Hylo and Rust, guaranteeing memory safety through mutable value semantics.',
        readme: {
          title: 'Overview',
          blocks: [
            { type: 'p', text: 'Phi is a modern programming language inspired by Hylo and Rust, guaranteeing memory safety and data-race freedom through *mutable value semantics (MVS)*.' },
            { type: 'p', text: 'In MVS, references are treated as **second-class objects** and cannot be stored. While this may sound overly-restrictive, this restriction allows us to completely elide lifetime annotations while preserving non-lexical lifetimes. In addition, it promotes the use of Data-Oriented Design, which greatly improves cache-locality and performance.' },
            { type: 'p', text: 'Furthermore, Phi has a variety of modern language ergonomics, such as projections and the `any` keyword, wrapped in familiar syntax which makes programming in Phi incredibly similar to programming in C++, Rust, or any other languages.' },
            { type: 'h', text: '1. Getting Started' },
            { type: 'p', text: 'Every Phi program begins with a `main` function:' },
            { type: 'code', text: 'fun main() {\n    println("Hello, world!");\n}' },
            { type: 'p', text: '`println` is a function that prints its argument, followed by a newline, to standard output.' },
            { type: 'h', text: '3. Variables and Bindings' },
            { type: 'p', text: 'Variables are declared immutable by default with `let`. To declare a mutable variable, add `mut` after `let`.' },
            { type: 'code', text: 'fun main() {\n    let foo = 0;               // immutable integer\n    let mut bar = 1;           // mutable integer\n    let mut phi: f64 = 1.618;  // mutable, with an explicit type annotation\n}' },
          ],
        },
        releases: [
          {
            version: 'v0.1.0',
            date: 'Oct 2026',
            title: 'Initial release',
            body: [
              "I'm excited to introduce a project I've been working on for about the past two years: Phi, a memory-safe general purpose programming language. Please check it out at the link here and try it out for yourself (and let me know if there are any bugs!): [https://github.com/jamesfang87/Phi-Programming-Lang](https://github.com/jamesfang87/Phi-Programming-Lang)",
              'Phi is inspired by languages like Rust and Hylo, with a particular focus on maintaining simplicity, familiarity, and programmer ergonomics while offering a multitude of features in modern programming languages, including memory safety. Phi accomplishes this using mutable value semantics, which was introduced by Hylo, treating references as second-class objects.',
              'Here are some of the features in the first release:',
            ],
            notes: [
              'Memory safety and non-lexical lifetime references without any lifetime annotations',
              'Immutable bindings by default',
              'Closures and higher-order functions',
              'Rust-like enums and exhaustive pattern matching',
              'Generics and traits',
              'Option and Result',
              'Compile-time bidirectional type inference',
              'Defer statement for cleanup',
            ],
            after: [
              'In the future, I plan to add more ideas from functional programming, a concurrency model, foreign function interface, larger standard library, and tooling.',
            ],
          },
        ],
        // Shown at the bottom of the Phi page. Inline links: [label](https://...).
        acknowledgements: [
          'J.F. would like to express his gratitude to **Phi**ona Bui, whom this language is named after.',
        ],
      },
      {
        slug: 'nanojax',
        name: 'NanoJAX',
        title: 'NanoJAX: A Tensor & ML Library',
        repo: 'https://github.com/jamesfang87/NanoJAX',
        centered: true,
        image: './projects/nanojax.svg',
        imageAlt: 'VGG-16 style convolutional neural network architecture diagram',
        description:
          'NanoJAX is a lightweight tensor & machine learning library. It includes various tensor operations, neural network layers, optimizers, and dataset loaders.',
        releases: [
          {
            version: 'v0.1.0',
            date: 'Dec 2026',
            title: 'Initial release',
            body: [
              "I've recently been working on another project called NanoJAX. NanoJAX is a lightweight tensor & ML library written in C++ and Python. It offers a familiar API similar to Google's JAX, and supports higher-order derivatives and multi-argument functions.",
              'Well how does it perform? In terms of correctness, gradients calculated with NanoJAX are within 1.2e-06 of gradients calculated with JAX. In terms of performance, nj.Tensor operations are just as fast as Numpy, and on my machine, NanoJAX trains a CNN on the MNIST dataset in about 0.8x the time of PyTorch (for CPU)!',
              'Check it out [here](https://github.com/jamesfang87/NanoJAX)!',
            ],
          },
        ],
      },
      {
        slug: 'placard',
        name: 'Placard',
        title: 'Placard: An Open-Source Art Museum Trading Card Game',
        repo: 'https://github.com/jamesfang87/placard',
        imageAlt: 'A fanned hand of framed artworks from Placard',
        artworks: [
          { src: './art/the-kiss.jpg', frame: 'gold' },
          { src: './art/starry-night.jpg', frame: 'walnut' },
          { src: './art/girl-pearl.jpg', frame: 'ebony' },
          { src: './art/great-wave.jpg', frame: 'lacquer' },
          { src: './art/birth-of-venus.jpg', frame: 'ivory' },
          { src: './art/mona-lisa.jpg', frame: 'silver' },
        ],
        description:
          'Placard is an open-source art museum trading card game. You can photograph works in the room to mint Field Capture cards, open daily Archive packs, complete themed collections, and trade with friends.',
        releases: [
        ],
      },
      {
        slug: 'cool',
        hidden: true,
        hideAttribution: true,
        name: 'VLM Research',
        title: '**COOL**❄️: **CO**ntrastive M**O**tion-**L**anguage Learning for Isolated Sign Language Recognition',
        repo: 'https://github.com/jamesfang87/Transforming-Latents-for-SLR',
        technicalReport: true,
        centered: true,
        description:
          'We use contrastive learning to align pose features with corresponding text descriptions of their motion, while improving separation of visually similar signs with sign-identity based margins',
        results: {
          image: './research/pareto_frontier.svg',
          imageAlt: 'Pareto frontier plot comparing ISLR methods on ASL Citizen',
          caption: 'We set a new Pareto frontier for ISLR on ASL Citizen!',
        },
      },
    ],
  },
};
