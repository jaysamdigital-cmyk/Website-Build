/*
  Jaspa Digital site content.
  Edit this file to change the work, services, team and contact details.
  Anything marked PLACEHOLDER is sample content: replace it before launch.
*/
window.JASPA = {
  // Optional hero footage: a short, silent, looping clip (e.g. "assets/hero.mp4") and a still for slow
  // connections (e.g. "assets/hero.jpg"). Leave empty to show the animated gem scene instead.
  heroVideo: "",
  heroPoster: "",

  contact: {
    // PLACEHOLDER: replace with the real enquiry address.
    email: "hello@jaspadigital.com",
    // Optional: a booking link (Calendly, Cal.com...). Leave empty to hide the button.
    bookingUrl: ""
  },

  // Showreel on Vimeo. It loads only when a visitor presses "Watch the showreel".
  showreel: "1251326157",

  // Work categories used by the filter buttons. Keys must match project.category.
  categories: {
    motion: "Motion",
    titles: "Titles",
    "3d": "3D",
    identity: "Identity"
  },

  // Selected work: motion and 3D by Jason (Phillips Digital). Frames live in assets/img/jason/
  // (small versions in assets/img/jason/sm/). Descriptions are written from the frames: have Jason check them.
  projects: [
    {
      "name": "Nightwire",
      "category": "motion",
      "kind": "HUD and compositing",
      "summary": "A drone rescue told entirely through the pilot's screen. Aerial footage is tracked and composited with a heads-up display designed as one system: survey grid, relief scan, lock-on and a live light readout.",
      "made": [
        "Motion tracking",
        "Interface design",
        "Compositing"
      ],
      "frames": [
        {
          "img": "nightwire",
          "label": "Area survey",
          "alt": "Aerial city shot under a blue heads-up display"
        },
        {
          "img": "scan",
          "label": "Surface scan",
          "alt": "Rooftops from above with a wireframe relief scan in a lens"
        },
        {
          "img": "optical",
          "label": "Optical link",
          "alt": "Car on a road locked in a target box reading Target acquired"
        },
        {
          "img": "topo",
          "label": "Sector 07",
          "alt": "Topographic contour map with lime target readouts"
        }
      ]
    },
    {
      "name": "KINGZ",
      "category": "titles",
      "kind": "Title sequence",
      "summary": "A street title sequence: a stone statue tagged with dripping type, glitch cards that shout the tagline, and a CG piece that sprays itself onto a brick wall before a train tears past.",
      "made": [
        "Typography",
        "Glitch titles",
        "3D",
        "Edit"
      ],
      "frames": [
        {
          "img": "kingz",
          "label": "Statue",
          "alt": "Stone statue with yellow dripping KINGZ lettering"
        },
        {
          "img": "kingz-glitch",
          "label": "Coming",
          "alt": "RGB glitch title card reading Coming"
        },
        {
          "img": "graffiti-close",
          "label": "The wall",
          "alt": "Yellow graffiti letters spraying across a blue brick wall"
        },
        {
          "img": "train",
          "label": "Night train",
          "alt": "Train speeding past a graffiti wall"
        }
      ]
    },
    {
      "name": "Idea, design, build",
      "category": "3d",
      "kind": "Brand film",
      "summary": "Three tools of the trade, one colour and three words. Each object is dipped in lime and lit on black, so the brand colour carries the whole film.",
      "made": [
        "3D",
        "Lighting",
        "Brand film"
      ],
      "frames": [
        {
          "img": "idea",
          "label": "Idea",
          "alt": "Light bulb dipped in lime paint on black"
        },
        {
          "img": "design",
          "label": "Design",
          "alt": "Pens dipped in lime paint in a black cup"
        },
        {
          "img": "build",
          "label": "Build",
          "alt": "Laptop coated in lime paint"
        }
      ]
    },
    {
      "name": "Characters",
      "category": "3d",
      "kind": "3D character work",
      "summary": "Glossy characters made for loud brands: a blue head with gold grillz, an armoured samurai with neon seams and a marble bust under melting red.",
      "made": [
        "Modelling",
        "Look development",
        "Animation"
      ],
      "frames": [
        {
          "img": "grillz",
          "label": "Grillz",
          "alt": "Glossy blue 3D face with gold grillz"
        },
        {
          "img": "profile",
          "label": "Profile",
          "alt": "Glossy blue 3D head in profile against magenta"
        },
        {
          "img": "samurai",
          "label": "Samurai",
          "alt": "Armoured robot samurai with lime neon edges"
        },
        {
          "img": "marble",
          "label": "Marble and red",
          "alt": "Marble face under glossy red sculpted forms"
        }
      ]
    },
    {
      "name": "Phillips Digital",
      "category": "identity",
      "kind": "Identity in motion",
      "summary": "One studio name, many treatments: pixel posters, an ASCII data scan, flat red geometry and dot-matrix type. The identity flexes for every format and still reads as one brand.",
      "made": [
        "Identity",
        "Motion design",
        "Product render"
      ],
      "frames": [
        {
          "img": "sneaker",
          "label": "Pixel sneaker",
          "alt": "Pixel-art high-top sneaker poster in lime and charcoal"
        },
        {
          "img": "ascii",
          "label": "File 07",
          "alt": "Car rendered as green ASCII and dither blocks"
        },
        {
          "img": "geometry",
          "label": "Geometry",
          "alt": "Flat red scene of cube, ring and octahedron on a grid"
        },
        {
          "img": "pixel-type",
          "label": "Type",
          "alt": "Phillips Digital set in yellow dot-matrix type on black"
        }
      ]
    }
  ],

  // Motion reel: one frame per piece, in the order they scroll past.
  reel: [
    {
      "title": "Laser grid reveal",
      "kind": "Motion",
      "video": "assets/vid/laser-grid.mp4",
      "poster": "assets/vid/laser-grid.jpg",
      "alt": "Logo revealed by a sweeping laser grid"
    },
    {
      "title": "Idea",
      "kind": "Brand film",
      "img": "assets/img/jason/idea.jpg",
      "alt": "Light bulb dipped in lime paint on black, captioned Idea"
    },
    {
      "title": "Design",
      "kind": "Brand film",
      "img": "assets/img/jason/design.jpg",
      "alt": "Pens dipped in lime paint in a black cup, captioned Design"
    },
    {
      "title": "Build",
      "kind": "Brand film",
      "img": "assets/img/jason/build.jpg",
      "alt": "Laptop coated in lime paint, captioned Build"
    },
    {
      "title": "Sector 07",
      "kind": "Data motion",
      "img": "assets/img/jason/topo.jpg",
      "alt": "Topographic contour map with lime target readouts"
    },
    {
      "title": "Grillz",
      "kind": "3D character",
      "img": "assets/img/jason/grillz.jpg",
      "alt": "Glossy blue 3D face with gold grillz"
    },
    {
      "title": "Pixel sneaker",
      "kind": "Motion design",
      "img": "assets/img/jason/sneaker.jpg",
      "alt": "Pixel-art high-top sneaker poster in lime and charcoal"
    },
    {
      "title": "KINGZ",
      "kind": "Title sequence",
      "img": "assets/img/jason/kingz.jpg",
      "alt": "Stone statue with yellow dripping KINGZ lettering"
    },
    {
      "title": "Nightwire",
      "kind": "HUD and compositing",
      "img": "assets/img/jason/nightwire.jpg",
      "alt": "Aerial city shot with a blue heads-up display overlay"
    },
    {
      "title": "Profile",
      "kind": "3D character",
      "img": "assets/img/jason/profile.jpg",
      "alt": "Glossy blue 3D head in profile against magenta"
    },
    {
      "title": "Coming for the Kingz",
      "kind": "Glitch titles",
      "img": "assets/img/jason/kingz-glitch.jpg",
      "alt": "RGB glitch title card reading Coming"
    },
    {
      "title": "Samurai intro",
      "kind": "3D animation",
      "img": "assets/img/jason/samurai.jpg",
      "alt": "Armoured robot samurai with lime neon edges"
    },
    {
      "title": "Graffiti wall",
      "kind": "3D motion",
      "img": "assets/img/jason/graffiti.jpg",
      "alt": "Graffiti piece bursting out of a brick wall"
    },
    {
      "title": "Studio explainer",
      "kind": "2D animation",
      "img": "assets/img/jason/studio.jpg",
      "alt": "Flat red illustration of an animator keyframing a cube"
    },
    {
      "title": "Code corridor",
      "kind": "3D scene",
      "img": "assets/img/jason/matrix.jpg",
      "alt": "Green digital corridor with a figure under a beam of light"
    },
    {
      "title": "Liquid glass",
      "kind": "3D motion",
      "img": "assets/img/jason/glass.jpg",
      "alt": "Violet glass form against lime green"
    },
    {
      "title": "Night train",
      "kind": "Music video",
      "img": "assets/img/jason/train.jpg",
      "alt": "Train speeding past a graffiti wall"
    },
    {
      "title": "Marble and red",
      "kind": "3D still",
      "img": "assets/img/jason/marble.jpg",
      "alt": "Marble face under glossy red sculpted forms"
    }
  ],

  services: [
    {
      name: "Brand and creative",
      summary: "The idea, look and voice that make you recognisable before anyone reads a word.",
      helps: "New businesses, rebrands, and teams whose marketing looks different every time.",
      includes: ["Brand strategy", "Logo and identity", "Tone of voice", "Brand guidelines"]
    },
    {
      name: "Websites",
      summary: "Fast, considered sites built to turn visits into enquiries and sales.",
      helps: "Businesses whose website is slow, hard to update or not bringing in leads.",
      includes: ["Design and build", "Landing pages", "SEO foundations", "Analytics set-up"]
    },
    {
      name: "Social and content",
      summary: "Photography, video and posts with a plan behind them, made every month.",
      helps: "Teams who know they should post more but lack the time or ideas.",
      includes: ["Content strategy", "Short-form video", "Photography", "Social management"]
    },
    {
      name: "Paid ads and growth",
      summary: "Campaigns on search and social, measured against the numbers you care about.",
      helps: "Businesses ready to spend on ads and wanting to see what each pound returns.",
      includes: ["Google and Meta ads", "Campaign creative", "Conversion tracking", "Monthly reporting"]
    }
  ],

  // PLACEHOLDER team: replace names, roles and add photos (photo: "assets/team/name.webp").
  team: [
    { name: "Founder name", role: "Creative director" },
    { name: "Team member", role: "Digital marketing lead" }
  ],

  // Verified client names only. Leave empty and the section stays hidden.
  clients: [],

  // Verified testimonials only: { quote, name, company }. Leave empty to hide.
  testimonials: []
};
