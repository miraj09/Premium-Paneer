/**
 * Premium Paneer — single source of truth for ALL copy, links,
 * dishes, salt levels and photos on the landing page.
 *
 * Rule: components import from here and never hard-code site copy.
 * To change a word on the page, change it here. See docs/CONTENT.md
 * for the map of every string to its place on the page.
 */

export const site = {
  name: "Premium Paneer",
  /** Brand logo — Miraz's own logo plaque, cropped from the wood background. */
  logo: "/images/logo.jpg",
  title: "Premium Paneer — One block. Endless dishes.",
  description:
    "Deshi salted paneer, made from pure milk. Eat it raw, melt it like cheese, fry it, crumble it — one block turns into endless dishes. Order in the inbox.",
  // Bangla accent line, from the launch poster caption.
  bangla: "খাঁটি দুধ থেকে তৈরি",
};

export const nav = {
  // Home-section links carry the leading "/" so they also work from
  // the /offers page, not just on the home page.
  links: [
    { label: "Dishes", href: "/#dishes" },
    { label: "Salt", href: "/#salt" },
    { label: "How to eat", href: "/#how-to-eat" },
    { label: "Why premium", href: "/#why" },
    { label: "Offers", href: "/offers" },
  ],
  cta: "Order in Inbox",
};

export const hero = {
  eyebrow: "Deshi · Salted · Premium",
  lines: [
    { text: "One block.", italic: false },
    { text: "Endless dishes.", italic: true },
  ],
  sub: "Premium Paneer is deshi salted paneer made from pure milk. Eat it raw, melt it like cheese, fry it golden — one block turns into a whole table of food.",
  primaryCta: "Order in Inbox",
  secondaryCta: "See the dishes",
  image: "/images/hero-paneer.jpg",
  imageAlt: "A round block of Premium Paneer held in a hand",
  stickers: [
    { text: "100% pure milk", rotate: -6 },
    { text: "Salt your way", rotate: 5 },
    { text: "Deshi made", rotate: -3 },
  ],
  saltPills: ["Low salt", "Medium salt", "High salt"],
  stats: [
    { value: "100%", label: "pure milk" },
    { value: "3", label: "salt levels" },
    { value: "8", label: "dishes from one block" },
  ],
};

export const marquee = {
  items: [
    "Eat it raw",
    "Melt it",
    "Fry it",
    "Crumble it",
    "Salt your way",
    "Deshi made",
  ],
};

export const block = {
  eyebrow: "The block",
  title: "Soft. Spongy. Unmistakably paneer.",
  body: "Pressed fresh from pure milk, with a soft bite and a clean, milky taste. Cut it, cube it, crumble it — it holds its shape, then melts exactly when you want it to.",
  image: "/images/paneer-texture.jpg",
  imageAlt: "Close-up of Premium Paneer texture",
  secondImage: "/images/paneer-tray.jpg",
  secondImageAlt: "Three wheels of Premium Paneer on a tray",
  meltImage: "/images/dish-bun.jpg",
  meltImageAlt: "Paneer melted like cheese inside a warm bun",
  meltCaption: "…and then it melts.",
};

export const dishes = {
  eyebrow: "From one block",
  title: "One paneer, endless dishes.",
  sub: "Same block, eight different tables. Drag through them, or let the slider roll.",
  items: [
    {
      id: "pasta",
      name: "Paneer Pasta",
      tag: "Baked & bubbling",
      description:
        "Fusilli baked with melted paneer until it bubbles. The one that proves paneer belongs in pasta.",
      image: "/images/dish-pasta.jpg",
    },
    {
      id: "sandwich",
      name: "Paneer Sandwich",
      tag: "Melts & runs",
      description:
        "Soft white bread, tomato, and paneer melted until it runs. Lunch, sorted.",
      image: "/images/dish-sandwich.jpg",
    },
    {
      id: "biryani",
      name: "Paneer Biryani",
      tag: "Deshi classic",
      description:
        "Paneer slices with fragrant biryani, lime and green chilli. The deshi way to serve it.",
      image: "/images/dish-biryani.jpg",
    },
    {
      id: "noodles",
      name: "Paneer Noodles",
      tag: "Quick & hot",
      description:
        "Noodles topped with melted paneer, best with a cold drink on the side.",
      image: "/images/dish-noodles.jpg",
    },
    {
      id: "salad",
      name: "Paneer Salad",
      tag: "Fresh & light",
      description:
        "Soft paneer cubes tossed with cucumber, tomato and onion. Light, fresh, and gone in minutes.",
      image: "/images/dish-salad.jpg",
    },
    {
      id: "paratha",
      name: "Paratha Roll",
      tag: "Rolled & ready",
      description:
        "Warm paratha rolled around soft paneer. The roll you grab on the way out the door.",
      image: "/images/dish-paratha.jpg",
    },
    {
      id: "samosa",
      name: "Paneer Samosa",
      tag: "Crisp outside",
      description:
        "Crisp, golden pastry with soft paneer inside. The one nobody can eat just one of.",
      image: "/images/dish-samosa.jpg",
    },
    {
      id: "bun",
      name: "Melted Bun",
      tag: "The melt",
      description:
        "Paneer melted like cheese inside a warm bun, straight from the oven. This is the one from the video.",
      image: "/images/dish-bun.jpg",
    },
  ],
};

export const salt = {
  eyebrow: "Salt, your way",
  title: "Pick your salt.",
  sub: "Same paneer, three salt levels. You tell us how salty you like it — we make it that way.",
  levels: [
    {
      id: "low",
      name: "Low salt",
      description:
        "Light and milky. The paneer itself does the talking — best eaten raw, in salads, or with just a little seasoning.",
      bestFor: "Best raw · salads",
    },
    {
      id: "medium",
      name: "Medium salt",
      description:
        "The everyday balance. Good raw, great melted, and happy in any dish you throw at it.",
      bestFor: "Best all-round · melting",
    },
    {
      id: "high",
      name: "High salt",
      description:
        "Bold and deshi. Made for frying and spiced dishes, where the salt stands up to the masala.",
      bestFor: "Best fried · spiced dishes",
    },
  ],
};

export const ways = {
  eyebrow: "How to eat it",
  title: "Four ways in. No wrong answers.",
  items: [
    {
      id: "raw",
      name: "Eat it raw",
      description: "Cut a slice, eat it as it is. Soft, milky, done.",
      image: "/images/paneer-wedges.jpg",
    },
    {
      id: "melt",
      name: "Melt it",
      description: "Warm it and it melts like cheese — into buns, on toast, over dishes.",
      image: "/images/ways-melt.jpg",
    },
    {
      id: "fry",
      name: "Fry it",
      description: "Golden outside, soft inside. Samosas, cubes, fritters.",
      image: "/images/dish-samosa.jpg",
    },
    {
      id: "crumble",
      name: "Crumble it",
      description: "Crumble over salads, parathas and rice. Instant upgrade.",
      image: "/images/paneer-texture.jpg",
    },
  ],
};

export const why = {
  eyebrow: "Why premium",
  title: "Why it tastes like this.",
  items: [
    {
      icon: "milk",
      title: "Pure milk",
      description: "Made from pure, fresh milk. Nothing to hide behind.",
    },
    {
      icon: "hand",
      title: "Deshi made",
      description: "A deshi classic, made the deshi way — salted and pressed fresh.",
    },
    {
      icon: "salt",
      title: "Salt your way",
      description: "Low, medium or high. You pick the salt, we make it that way.",
    },
  ],
  image: "/images/why-candle.jpg",
  imageAlt: "Sliced Premium Paneer on a wooden tray beside a lit candle",
};

export const offersPage = {
  eyebrow: "Offers",
  title: "Eat paneer. Earn your discount.",
  sub: "One running offer right now — the referral program. Buy once, share your code, and every friend who orders with it earns you 10% off your next paneer.",
  image: "/images/paneer-wedges.jpg",
  imageAlt: "Wedges of Premium Paneer on a plate",
  sticker: "10% off, again & again",
  deadline: "Runs until 31 December 2026, 11:59 PM",
  // Live countdown to the referral deadline, shown as DD:HH:MM.
  // Asia/Dhaka offset is fixed (+06:00, no daylight saving).
  countdownEndsAt: "2026-12-31T23:59:59+06:00",
  countdownLabel: "Time remaining",
  countdownUnits: ["Days", "Hours", "Mins"],
  countdownEnded: "This offer has ended",
  metaTitle: "Offers — Premium Paneer",
  metaDescription:
    "Premium Paneer referral offer: buy once, get your unique code in the inbox, share it — every use earns you 10% off your next paneer order. Until 31 December 2026.",
};

export const referral = {
  // Referral program (launched 5 Dec 2026, ends 31 Dec 2026 11:59 PM).
  // Mechanics per Miraz: unique code in inbox after first purchase;
  // every use earns the REFERRER 10% off paneer on a next order;
  // the friend gets no discount; one discount per order, never stacked.
  eyebrow: "Referral program",
  title: "পনির খেয়ে ছাড় পান!",
  sub: "প্রথমবার প্রিমিয়াম পনির কিনলেই ইনবক্সে পাবেন আপনার নিজের ইউনিক রেফারেল কোড। কোড শেয়ার করুন যতজনের সাথে খুশি — প্রতিবার কেউ আপনার কোডে কিনলেই পনিরে ১০% ছাড় আপনার! যতবার, ততবার!",
  steps: [
    {
      title: "১. প্রথম অর্ডার করুন",
      description: "প্রথমবার পনির কিনলেই ইনবক্সে আপনার ইউনিক কোড পেয়ে যাবেন।",
    },
    {
      title: "২. কোড শেয়ার করুন",
      description: "বন্ধু-বান্ধব, পরিবার — যতজনের সাথে খুশি, কোনো লিমিট নেই।",
    },
    {
      title: "৩. ১০% ছাড় পান",
      description:
        "কেউ আপনার কোডে কিনলেই পরের পনির অর্ডারে ১০% ছাড় আপনার — আমরা ইনবক্সে জানিয়ে দেব।",
    },
  ],
  deadline: "⏰ অফার চলবে ৩১ ডিসেম্বর রাত ১১:৫৯ পর্যন্ত!",
  finePrint:
    "ছাড় শুধু পনিরের উপর, এবং ছাড়টি কোডের মালিকের জন্য। প্রতিটি কোড-ব্যবহারে একটি করে ছাড় — একটি অর্ডারে একটি ছাড়ই প্রযোজ্য, ছাড় জমিয়ে এক অর্ডারে ব্যবহার করা যাবে না।",
  ctaLabel: "অর্ডার করতে ইনবক্স করুন",
};

export const order = {
  eyebrow: "Order",
  title: "Hungry yet?",
  sub: "Message us in the inbox and tell us your salt level. We will take it from there.",
  image: "/images/pack-tubs.jpg",
  imageAlt: "Five tubs of Premium Paneer, packed and labelled",
  sticker: "Packed fresh",
  facebookLabel: "Message on Facebook",
  facebookPageLabel: "Facebook Page",
  instagramLabel: "Message on Instagram",
  phoneLabel: "Call or WhatsApp",
  phone: "01677161210",
  phoneHref: "tel:+8801677161210",
  // m.me/<page-id> opens the page's inbox directly in the user's Messenger.
  facebookUrl: "https://m.me/61590262896916",
  facebookPageUrl: "https://web.facebook.com/profile.php?id=61590262896916",
  instagramUrl: null as string | null,
  note: "No prices here — ask in the inbox and we will sort it out.",
};

export const footer = {
  note: "Premium Paneer — deshi salted paneer, made from pure milk.",
  bangla: "খাঁটি দুধ থেকে তৈরি",
  credit: "Made with care in Bangladesh.",
};
