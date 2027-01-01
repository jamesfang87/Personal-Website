// ─────────────────────────────────────────────────────────────
//  Every word and link on the site comes from here.
// ─────────────────────────────────────────────────────────────

import { phiReadme } from './phi-readme.js';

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
    video: {
      id: 'Bi4JdVadD9E',
      kicker: 'Solo violin',
      title: 'Ysaÿe — Sonata for Solo Violin No. 2 (“Obsession”)',
      poster: './music-ysaye.jpg',
      posterAlt: 'Hongbo playing Ysaÿe’s Sonata for Solo Violin No. 2',
    },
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
          blocks: phiReadme,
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
        readme: {
          title: 'Overview',
          blocks: [
            { type: 'h2', text: 'Introduction' },
            { type: 'p', text: 'The syntax of NanoJAX is very similar compared to JAX:' },
            { type: 'p', text: 'A differentiable function in NanoJAX is written as an ordinary function taking and returning a `nanojax.Tensor`. Take the cubic function f(x) = x^3 as a first example, implemented in Python as follows.' },
            { type: 'code', text: 'def f(x):\n    return x * x * x;' },
            { type: 'p', text: 'To get the derivative, we call `grad()` on `f` which returns a callable derivative. This derivative is computed through reverse-mode automatic differentiation.' },
            { type: 'code', text: 'df = nanojax.grad(f);\ng = df(3.0);' },
            { type: 'p', text: 'Here, it is important to note that the result of `grad(f)` is a new function `df` such that `df(x)` evaluates to df/dx(x) = 3x^2. When `f` accepts more than one argument, `grad(f)` differentiates with respect to the argument named by the parameter `argnum`, which can be an integer or a tuple of integers. By default, `argnum = 0`.' },
            { type: 'p', text: 'When using `grad()`, there are a couple of restrictions on the function which can be inputted. The function must produce a scalar output (that is, it cannot have a rank greater than 0). The dtype of the Tensors being inputted must be floating point numbers.' },
            { type: 'p', text: 'Like in JAX, `grad()` can also easily be nested to calculate higher order derivatives:' },
            { type: 'code', text: 'ddf = grad(grad(f));\ng = ddf(3.0);' },
          ],
        },
        results: {
                  "title": "Results",
                  "blocks": [
                            {
                                      "type": "p",
                                      "text": "NanoJAX uses a fast C++ core wrapped around a familiar and convenient Python API. This results in NanoJAX being able to match or exceed the performance of PyTorch for certain benchmarks. In the following tables, we trained 6 common ML models (see Tab. 1) using the SGD optimizer and measured the median training/inference time."
                            },
                            {
                                      "type": "h3",
                                      "text": "Model Setup"
                            },
                            {
                                      "type": "table",
                                      "caption": "Table 1: Model setup and hyperparameters.",
                                      "head": [
                                                "Model",
                                                "Params",
                                                "LR",
                                                "Batch"
                                      ],
                                      "rows": [
                                                [
                                                          "MLP (784→256→128→10)",
                                                          "235,146",
                                                          "0.05",
                                                          "128"
                                                ],
                                                [
                                                          "CNN (2×Conv2D)",
                                                          "32,618",
                                                          "0.1",
                                                          "128"
                                                ],
                                                [
                                                          "MLP Autoencoder (784→128→32→128→784)",
                                                          "209,968",
                                                          "0.05",
                                                          "128"
                                                ],
                                                [
                                                          "LayerNorm/GELU MLP (64→128→64→10)",
                                                          "17,610",
                                                          "0.05",
                                                          "128"
                                                ],
                                                [
                                                          "Transformer (MHA + FFN)",
                                                          "2,292",
                                                          "0.02",
                                                          "64"
                                                ]
                                      ]
                            },
                            {
                                      "type": "h3",
                                      "text": "Training"
                            },
                            {
                                      "type": "figure",
                                      "src": "./research/nanojax-training.png",
                                      "alt": "Grouped bar chart of median training time per epoch for NanoJAX and PyTorch across five models",
                                      "caption": "Figure 1: Median training time per epoch (seconds, log scale; lower is better). Ratios show NanoJAX / PyTorch."
                            },
                            {
                                      "type": "h3",
                                      "text": "Inference"
                            },
                            {
                                      "type": "figure",
                                      "src": "./research/nanojax-inference.png",
                                      "alt": "Grouped bar chart of median inference time for NanoJAX and PyTorch across five models",
                                      "caption": "Figure 2: Median inference time (milliseconds, log scale; lower is better). Ratios show NanoJAX / PyTorch."
                            },
                            {
                                      "type": "h3",
                                      "text": "Correctness / Metrics"
                            },
                            {"type": "row", "items": [{"type": "figure", "src": "./research/nanojax-accuracy.png", "alt": "Grouped bar chart comparing NanoJAX and PyTorch accuracy across four models", "caption": "Figure 3: Accuracy (%) on MLP, CNN, LayerNorm/GELU MLP, and Transformer (higher is better)."}, {"type": "figure", "src": "./research/nanojax-reconstruction.png", "alt": "Grouped bar chart comparing NanoJAX and PyTorch reconstruction loss for the MLP Autoencoder", "caption": "Figure 4: Reconstruction loss for the MLP Autoencoder (lower is better)."}]},
                            {
                                      "type": "h3",
                                      "text": "Environment details"
                            },
                            {
                                      "type": "table",
                                      "caption": "Table 2: Benchmark environment.",
                                      "head": [
                                                "Item",
                                                "Value"
                                      ],
                                      "rows": [
                                                [
                                                          "CPU",
                                                          "Apple M2 Pro"
                                                ],
                                                [
                                                          "OS / machine",
                                                          "macOS-27.0.1-arm64-arm-64bit-Mach-O (arm64)"
                                                ],
                                                [
                                                          "Python",
                                                          "3.14.7"
                                                ],
                                                [
                                                          "NanoJAX",
                                                          "0.1.0"
                                                ],
                                                [
                                                          "NanoJAX BLAS",
                                                          "Apple Accelerate (CBLAS, ACCELERATE_NEW_LAPACK)"
                                                ],
                                                [
                                                          "NumPy",
                                                          "2.5.4"
                                                ],
                                                [
                                                          "NumPy BLAS",
                                                          "accelerate"
                                                ],
                                                [
                                                          "JAX / jaxlib",
                                                          "0.12.0.1 / 0.12.0.1"
                                                ],
                                                [
                                                          "PyTorch",
                                                          "2.15.0"
                                                ],
                                                [
                                                          "nanobind",
                                                          "3.1.0"
                                                ],
                                                [
                                                          "Meson / Ninja",
                                                          "1.10.2 / 1.13.2"
                                                ],
                                                [
                                                          "Compiler",
                                                          "Apple clang version 21.0.0 (clang-2100.3.34.2)"
                                                ],
                                                [
                                                          "Threads pinned",
                                                          "4"
                                                ]
                                      ]
                            }
                  ]
        },
        releases: [
          {
            version: 'v0.1.0',
            date: 'Dec 2026',
            title: 'Initial release',
            body: [
              "I've recently been working on another project called NanoJAX. NanoJAX is a lightweight tensor & ML library written in C++ and Python. It offers a familiar API similar to Google's JAX, and supports higher-order derivatives and multi-argument functions.",
              'Well how does it perform? In terms of correctness, gradients calculated with NanoJAX are within 1.2e-06 of gradients calculated with JAX. In terms of performance, nj.Tensor operations are just as fast as Numpy, and on my machine, NanoJAX trains a CNN on the MNIST dataset in about 0.7x the time of PyTorch (for CPU)!',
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
          'Summary: We align pose features with text descriptions of their motion through contrastive learning and tell visually similar signs apart with sign-identity based margins.',
        results: {
          image: './research/pareto_frontier.svg',
          imageAlt: 'Pareto frontier plot comparing ISLR methods on ASL Citizen',
          caption: 'Fig 1: Performance v.s. Parameter plot for ASL Citizen. COOL sets a new Pareto frontier for ISLR.',
        },
      },
    ],
  },
};
