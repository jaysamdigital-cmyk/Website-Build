/* All site copy lives here, so it can be edited without touching components.
   UK English, short sentences, no em dashes. Never add invented figures, clients or testimonials:
   example data must stay labelled as example data on screen. */

export const site = {
  name: "JASPA Creative",
  shortName: "JASPA",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaspacreative.vercel.app",
  email: "hello@jaspacreative.com", // TODO confirm the real inbox
  description:
    "JASPA Creative is a UK digital marketing agency for small brands. Brand and identity, paid social and ads, content and video, websites and SEO.",
  locale: "en_GB",
  // PLACEHOLDER company details: replace before launch
  company: "JASPA Creative. Company details to come.",
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? "", // Cal.com or Calendly link; empty shows the email fallback
  socials: [
    { label: "Instagram", href: "https://instagram.com/" }, // PLACEHOLDER handle
    { label: "TikTok", href: "https://www.tiktok.com/" }, // PLACEHOLDER handle
    { label: "LinkedIn", href: "https://www.linkedin.com/" }, // PLACEHOLDER page
  ],
};

export const cta = {
  nav: "Book a call",
  main: "Book a free 30-minute call",
  emailLead: "Prefer email?",
};

export const nav = {
  skip: "Skip to content",
  links: [
    { label: "Services", href: "/#services" },
    { label: "Work", href: "/#work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  motionOn: "Reduce motion",
};

export const hero = {
  line1: "Great brands don't start loud.",
  line2: "They start right.",
  intro:
    "JASPA Creative is a UK digital marketing agency. We build brands, ads, content and websites for small businesses that are ready to grow.",
  scrollCue: "Scroll to begin",
};

export const brand = {
  id: "brand",
  service: "Brand and identity",
  words: ["Strategy.", "Naming.", "Identity.", "Systems."],
  line: "A brand is a promise you can see.",
  body:
    "Most small brands look like everyone else in their market. We find what makes yours different, name it if it needs a name, and turn it into a mark, colours, type and rules your team can use every day.",
  getTitle: "What you get",
  get: [
    "A one-page brand position",
    "Logo, colours and type",
    "A guide that keeps it all consistent",
    "Templates for social, signs and packaging",
  ],
  applied: ["Business card", "Shop sign", "Social avatar", "Packaging label"],
  shuffle: "Shuffle colours",
};

export const ads = {
  id: "ads",
  service: "Paid social and ads",
  title: "Ads that earn their keep.",
  sub: "Meta. TikTok. Google. Tested weekly, not guessed.",
  body:
    "We plan, make and run your paid social and search ads. Every week we test new creative, move budget to what works and cut what does not. You get a plain report that shows what your money did.",
  getTitle: "What you get",
  get: [
    "Campaign set-up and tracking",
    "New ad creative every week",
    "Weekly tests and budget moves",
    "A monthly report you can read in five minutes",
  ],
  exampleLabel: "Example figures",
  exampleNote: "Illustration only. These are not results from a real campaign.",
  counters: [
    { label: "Spend", value: 1200, prefix: "£", suffix: "" },
    { label: "Reach", value: 84000, prefix: "", suffix: "" },
    { label: "Clicks", value: 2310, prefix: "", suffix: "" },
    { label: "Sales", value: 96, prefix: "", suffix: "" },
  ],
  feedTitle: "Ad feed",
  dashTitle: "Live dashboard",
  wallTitle: "Creative wall",
  platforms: ["Meta", "TikTok", "Google"],
  approved: "Approved",
};

export const content = {
  id: "content",
  service: "Content and video",
  title: "Content people actually watch.",
  sub: "Social. UGC. Shoots. Motion.",
  body:
    "Your customers scroll past hundreds of posts a day. We make the ones they stop for: short videos, product shoots, creator content and motion graphics, planned around what you sell.",
  getTitle: "What you get",
  get: [
    "A monthly content plan",
    "Short videos cut for each platform",
    "Product and lifestyle shoots",
    "Motion graphics and 3D",
  ],
  reelCredit: "Frames from motion and 3D work by Phillips Digital.",
  reelLabel: "Film reel of motion and 3D work",
};

export const web = {
  id: "web",
  service: "Web and SEO",
  title: "Websites that feel good and get found.",
  sub: "Shopify. Custom sites. Landing pages. SEO.",
  body:
    "All that attention needs somewhere to land. We build fast websites and Shopify stores that are easy to use and easy to update, then help people find them on Google.",
  getTitle: "What you get",
  get: [
    "A Shopify store or custom website",
    "Landing pages for your campaigns",
    "Technical SEO and page speed",
    "Local SEO and Google Business Profile",
  ],
  searchLabel: "Illustration only",
  searchQuery: "independent candle shop near me",
  searchResults: [
    "A national chain",
    "A marketplace listing",
    "A review site",
    "A directory page",
    "Another local shop",
  ],
  searchYou: "Your brand",
};

export const proof = {
  id: "work",
  title: "The work",
  intro: "Our first case studies are being written up now. These slots are placeholders.",
  soon: "Case study coming soon",
  view: "View case study",
};

export const howWeWork = {
  id: "process",
  title: "How we work",
  steps: [
    { name: "Discover", line: "We learn your business, your customers and what you want to grow." },
    { name: "Plan", line: "We agree goals, budget and a clear plan, in writing." },
    { name: "Make", line: "We build the brand, ads, content or site, and show you as we go." },
    { name: "Grow", line: "We measure, test and improve every month." },
  ],
};

export const signal = {
  id: "book",
  title: "Ready to be seen?",
  body:
    "Tell us about your business on a free 30-minute call. You will leave with honest advice, whether you work with us or not.",
  panelTitle: "Book your free call",
  panelClose: "Close",
  panelPending:
    "Online booking is being set up. Email us and we will reply within one working day with times that suit you.",
};

export const footer = {
  wordmark: "JASPA",
  servicesTitle: "Services",
  studioTitle: "Studio",
  socialTitle: "Follow",
  legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Cookies", href: "/cookies" },
  ],
};

export const about = {
  kicker: "About / The studio",
  title: "About JASPA",
  intro:
    "JASPA Creative is run by two founders who got tired of small brands being treated as small jobs. We work with a few clients at a time, so you always deal with us.",
  // PLACEHOLDER founders: replace names, roles, bios and photos
  founders: [
    { name: "Founder name to come", role: "Co-founder", bio: "Bio to come. A short line on background, strengths and what they look after for clients." },
    { name: "Founder name to come", role: "Co-founder", bio: "Bio to come. A short line on background, strengths and what they look after for clients." },
  ],
};

export const contact = {
  kicker: "Contact / Start here",
  title: "Contact",
  intro: "The quickest way to start is a free 30-minute call. If you would rather write, use the form or email us.",
  formTitle: "Send us a message",
  fields: {
    name: "Your name",
    email: "Email",
    business: "Business name",
    budget: "Monthly budget",
    message: "What would you like to grow?",
  },
  budgets: ["Not sure yet", "Under £1,000", "£1,000 to £3,000", "£3,000 to £6,000", "Over £6,000"],
  send: "Send message",
  sentNote: "Your email app will open with the message ready to send.",
};

export const notFound = {
  code: "404",
  title: "Signal lost.",
  body: "This page does not exist, or it has moved.",
  home: "Back to the home page",
};

export const legal = {
  kicker: "Legal",
  placeholder: "Placeholder text. Replace with your real policy before launch.",
};
