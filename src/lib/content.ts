// Single source of truth for ALL user-facing copy on the website.
// Components render this data — no strings are hardcoded in components.
// Brand rule: the product is MokshaSetu. Never write "Virasat" anywhere.

export type SiteImage = {
  src: string;
  srcLight?: string;
  alt: string;
  width: number;
  height: number;
};

export const brand = {
  name: "MokshaSetu",
  tagline: "The bridge between what you built and who you built it for.",
  blurb:
    "MokshaSetu: the bridge between what you built and who you built it for. Built for Moonshot Avishkar 2026 on the India Stack.",
  context: "Built for Moonshot Avishkar 2026",
  email: "hello@mokshasetu.com",
  partnershipsEmail: "partnerships@mokshasetu.com",
  github: "https://github.com/KumarRishaABH/MokshaSetu",
  appStoreUrl: "#",
  playStoreUrl: "#",
};

export const nav = [
  { label: "How it works", href: "/how-it-works" },
  { label: "Will", href: "/will" },
  { label: "Security", href: "/security" },
  { label: "FAQ", href: "/faq" },
];

export const hero = {
  badge: "Built on the India Stack · Moonshot Avishkar 2026",
  headlineStart: "You saved for them all your life.",
  headlineEmphasis: "Don't let the money get lost after you.",
  sub: "MokshaSetu fetches every account, policy and nomination straight from your institutions, so your family never has to chase what you left behind.",
  secondaryCta: { label: "See how it works", href: "/how-it-works" },
  showcase: {
    photo: {
      src: "/media/hero/family-evening.jpg",
      alt: "Three generations of a family standing together in the doorway of their home.",
      width: 1600,
      height: 1000,
    },
    panel: {
      src: "/media/app/assets-summary-dark.svg",
      srcLight: "/media/app/assets-summary-light.svg",
      alt: "The MokshaSetu app listing fetched accounts, with one account flagged as having no nominee.",
      width: 720,
      height: 520,
    },
  },
  verifyChips: [
    { icon: "✓", label: "Fetched from institutions" },
    { icon: "✓", label: "Verified on the India Stack" },
    { icon: "🔒", label: "Sealed until death is verified" },
  ],
  trustBadges: [
    {
      icon: "🔐",
      title: "End-to-end encrypted",
      body: "Your data is unreadable to everyone, even MokshaSetu.",
    },
    {
      icon: "🛡️",
      title: "Your data is safe",
      body: "Readable only by a verified nominee, after death is verified.",
    },
    {
      icon: "🏦",
      title: "We never touch your money",
      body: "MokshaSetu informs your verified nominees, the institutions themselves hold the money.",
    },
  ],
};

export const statsSection = {
  label:
    "Unclaimed wealth in India isn't lost, it's money people saved for their families.",
  items: [
    {
      value: "₹78,213 Cr",
      label: "Unclaimed bank deposits sitting in Indian banks",
      source: "RBI Annual Report 2024",
    },
    {
      value: "₹84,000 Cr+",
      label: "Unclaimed insurance policies and mutual funds",
      source: "IRDAI / AMFI data",
    },
    {
      value: "57.8%",
      label: "Of unclaimed wealth tied up in property & land disputes",
      source: "Centre for Policy Research",
    },
  ],
};

export const problemSection = {
  eyebrow: "Two ends of one bridge",
  heading: "The wealth was created with love. It gets lost to paperwork.",
  plannerCard: {
    role: "The one who saved",
    title: "Thirty years of building",
    body: "He saved for thirty years: bank accounts, PPF, LIC, demat. Every rupee set aside for his family, in accounts they never saw.",
    image: {
      src: "/media/story/the-saver.jpg",
      alt: "An older man at a wooden table, his hand resting on a pile of printed documents.",
      width: 1200,
      height: 900,
    },
  },
  familyCard: {
    role: "The ones he saved it for",
    title: "Two years of chasing",
    body: "When he passed, they spent two years finding accounts, writing letters and visiting branches, and still lost ₹14 lakh to the chaos.",
    image: {
      src: "/media/story/the-family.jpg",
      alt: "A couple at their dining table working through paperwork with a notebook and laptop.",
      width: 1200,
      height: 900,
    },
  },
  closing:
    "MokshaSetu closes that loop. Prepare once on one end, your family finds clarity on the other.",
};

export const fetchedSection = {
  eyebrow: "Fetched, not typed",
  heading: "Your accounts, straight from the source",
  flipWords: ["discovered", "fetched", "verified"],
  items: [
    {
      title: "Discovery with consent",
      body: "Via the Account Aggregator framework, your bank, demat, PPF and insurance accounts appear in one place, fetched with your explicit consent, never typed by hand.",
      emoji: "🔍",
      className: "md:col-span-2",
      image: {
        src: "/media/app/discovery-dark.svg",
        srcLight: "/media/app/discovery-light.svg",
        alt: "A list of fetched accounts with masked balances and a consent-active badge.",
        width: 960,
        height: 380,
      },
    },
    {
      title: "See real nominations",
      body: "See the nominees each institution already holds on file. Accounts with no nominee are flagged in red.",
      emoji: "📋",
      className: "",
      image: {
        src: "/media/app/nominations-dark.svg",
        srcLight: "/media/app/nominations-light.svg",
        alt: "Three asset rows with nominee slots masked, one flagged in red as having no nominee.",
        width: 480,
        height: 320,
      },
    },
    {
      title: "Add nominees the right way",
      body: "Tie-up institutions let you add nominees in-app. For everyone else, we take you straight to your institution's official website. Nominees are informed they've been added, but they see nothing until death is verified.",
      emoji: "🔗",
      className: "",
      image: {
        src: "/media/app/add-nominee-dark.svg",
        srcLight: "/media/app/add-nominee-light.svg",
        alt: "Two options to add a nominee: in-app, or continue on the institution's own website.",
        width: 480,
        height: 320,
      },
    },
    {
      title: "Dormant money, found",
      body: "Forgotten deposits are traced and attributed, via UDGAM and the DEA Fund.",
      emoji: "🪙",
      className: "",
      image: {
        src: "/media/app/dormant-dark.svg",
        srcLight: "/media/app/dormant-light.svg",
        alt: "A traced deposit row with a coin glyph, captioned as traced via UDGAM.",
        width: 480,
        height: 320,
      },
    },
    {
      title: "Your family's side",
      body: "After death is verified, your nominee is guided to the right information: what was left for them and where it lives.",
      emoji: "🕊️",
      className: "",
      image: {
        src: "/media/app/nominee-view-dark.svg",
        srcLight: "/media/app/nominee-view-light.svg",
        alt: "A locked panel with a padlock, captioned as sealed until death is verified.",
        width: 480,
        height: 320,
      },
    },
  ],
};

export const journeysSection = {
  eyebrow: "Two journeys, one bridge",
  heading: "Built for both ends of the bridge",
  planner: {
    emoji: "🌱",
    title: "I'm planning my legacy",
    body: "Fetch your accounts, see your nominations, close the gaps today.",
    href: "/how-it-works",
    ctaLabel: "Explore the journey",
    image: {
      src: "/media/journeys/planner.jpg",
      alt: "An elderly woman in a floral saree using a laptop at home.",
      width: 1200,
      height: 750,
    },
  },
  nominee: {
    emoji: "🕊️",
    title: "I've lost someone",
    body: "Verify who you are, and get clear, verified information about what was left for you.",
    href: "/how-it-works",
    ctaLabel: "Explore the journey",
    image: {
      src: "/media/journeys/nominee.jpg",
      alt: "A young man reading a document, calm and unhurried.",
      width: 1200,
      height: 750,
    },
  },
};

export const willSection = {
  eyebrow: "The will route",
  heading: "For the things that need more than a nominee.",
  body: "A house, a plot of land, a business: property doesn't move on nomination. MokshaSetu connects you with a lawyer over video to draft a will, you sign it with two witnesses, and we store the original in a sealed vault until the person you named needs it.",
  chips: [
    { icon: "⚖️", label: "100% of self-acquired property under the ISA, 1925" },
    { icon: "✍️", label: "Signed with two witnesses, a Section 63 requirement" },
    { icon: "🔐", label: "Sealed, access-logged vault storage" },
    { icon: "🕊️", label: "Released only after death is verified" },
  ],
  image: {
    src: "/media/will/signing-witnesses.jpg",
    alt: "A hand signing a printed document on a table, with two other people seated alongside.",
    width: 1440,
    height: 810,
  },
  cta: { label: "See the will route", href: "/will" },
};

export const coverageSection = {
  eyebrow: "Coverage",
  heading: "Every instrument your family will need to find",
  items: [
    {
      title: "Savings accounts",
      body: "Balances and nominations across every bank, fetched in one sweep.",
    },
    {
      title: "PPF & EPFO",
      body: "Provident and retirement funds, often the largest forgotten sums.",
    },
    {
      title: "Demat & shares",
      body: "Holdings and depository nominations, visible at a glance.",
    },
    {
      title: "Life & health insurance",
      body: "Policies, insurers and the nominee records on file.",
    },
    {
      title: "Mutual funds",
      body: "Folios and nominees across AMCs, consolidated.",
    },
    {
      title: "Fixed deposits",
      body: "FDs and RDs across institutions. Nothing left behind.",
    },
    {
      title: "NPS",
      body: "Retirement corpus and nominee details in one view.",
    },
    {
      title: "Digital assets",
      body: "Accounts and credentials, with your after-death wishes attached.",
    },
  ],
};

export const securityPillars = [
  {
    emoji: "🔐",
    title: "End-to-end encrypted",
    highlight: true,
    body: "Your data is encrypted on your device. Not even MokshaSetu can read it. It becomes readable only for a verified nominee, after death is verified.",
  },
  {
    emoji: "🏛️",
    title: "Verified by the India Stack",
    highlight: false,
    body: "Aadhaar identity, DigiLocker documents, DEPA consent artefacts and state death-registry checks: verification at every step, not promises.",
  },
  {
    emoji: "🏦",
    title: "We verify; we never move money",
    highlight: false,
    body: "A verified nominee gets one clear, verified picture of everything left for them: what it is, where it lives and the nomination on file. The institution holds the money; MokshaSetu never touches it.",
  },
  {
    emoji: "🤝",
    title: "A nominee is a trustee, not an owner",
    highlight: false,
    body: "Under the DPDP Act 2023, Section 14, your nominee holds your assets in trust for the legal heirs. The law says so, and so does our product.",
  },
  {
    emoji: "🚫",
    title: "No credentials, ever",
    highlight: false,
    body: "You never hand over your bank passwords. Institutions share what they already know about you, only with your explicit consent.",
  },
];

export const indiaStack = [
  "Aadhaar",
  "DigiLocker",
  "Account Aggregator · DEPA",
  "UDGAM",
  "DEA Fund",
  "Civil Registration System",
  "DPDP Act 2023, Section 14",
];

export const guardrail = {
  quote: "We verify; we never move money or take title.",
  body: "MokshaSetu informs the verified nominee and gives them one clear, verified picture of every asset left for them. The institution holds the money and deals with the family directly; nothing is settled through MokshaSetu.",
};

export const institutionsSection = {
  eyebrow: "For institutions",
  heading: "Unclaimed assets are your liability too.",
  body: "Every unclaimed deposit and policy is money your institution holds without an owner. Tie up with MokshaSetu to surface nominations early, so families always know what exists and who it belongs to.",
  points: [
    "Nominee tie-ups: accept in-app nominee updates on your behalf",
    "Verified records: identity, death record and nomination confirmed before anything is shown",
    "Respectful redirects: users we can't serve in-app go straight to your official website",
  ],
  cta: {
    label: "Partner with us",
    href: `mailto:${brand.partnershipsEmail}`,
  },
  marqueeCaption:
    "The institutions your money already lives at: banks, insurers, AMCs and pension funds. Coverage grows with every tie-up.",
  marquee: [
    "HDFC Bank",
    "State Bank of India",
    "ICICI Bank",
    "Axis Bank",
    "LIC",
    "HDFC Life",
    "SBI Life",
    "ICICI Prudential",
    "Kotak Mahindra",
    "Zerodha",
    "Groww",
    "EPFO",
    "NPS · PFRDA",
    "Punjab National Bank",
    "Bank of Baroda",
  ],
};

export const faqItems = [
  {
    q: "What makes MokshaSetu different from a digital vault?",
    a: "Vaults ask you to type in every account, policy and nominee yourself, and stay accurate only as long as you keep updating them. MokshaSetu fetches your assets and the nominations institutions already hold, straight from the source via the Account Aggregator framework. You confirm instead of entering. What you see is what the institution has on file.",
  },
  {
    q: "Is my data safe? Who can see it?",
    a: "Your data is end-to-end encrypted on your device. While you are alive, only you can read it, not even MokshaSetu can. It becomes readable only for a verified nominee, and only after death has been verified against the state registry.",
  },
  {
    q: "Can my nominees access my data while I'm alive?",
    a: "No. Your nominees are locked out of your data while you are active. They only know that they have been nominated; nothing else is visible to them.",
  },
  {
    q: "How do I add or change a nominee?",
    a: "Where MokshaSetu has a tie-up with the institution, you can add or update a nominee in-app. Where we don't yet have a tie-up, we take you directly to the institution's official website so the change is made with the institution itself, never through us without one.",
  },
  {
    q: "Does money pass through MokshaSetu?",
    a: "Never. MokshaSetu informs the verified nominee and shows them one clear, verified picture of everything left for them: what it is, where it lives and the nomination on file. The money always stays with the institution, and the institution deals with your family directly. We verify; we never move money or take title.",
  },
  {
    q: "What if a nominee was never named?",
    a: "That gap is exactly what MokshaSetu exists to close. No-nominee accounts are flagged in red so the planner can fix them today. For money that already slipped through, dormant deposits are traced via UDGAM, and unclaimed funds route to the DEA Fund, from which families can still claim.",
  },
  {
    q: "What does a nominee get from MokshaSetu?",
    a: "Clear, verified information: their own Aadhaar, never the deceased person's credentials, the death certificate details and a registry verification unlock everything that was left for them, in one place, with the nominations institutions already hold on file.",
  },
  {
    q: "What is the DPDP Act Section 14 trustee rule?",
    a: "The DPDP Act 2023, Section 14 treats a nominee as a trustee, not an owner; they hold the asset in trust for the legal heirs. MokshaSetu is built around this: entitlements are shown per nominee, and the UI says trustee, not owner, on both sides of the bridge.",
  },
  {
    q: "Which institutions are covered?",
    a: "Banks (savings, FDs), PPF & EPFO, demat and shares, life and health insurance, mutual funds, NPS and digital assets, via India Stack consent frameworks. Coverage grows with every institution tie-up.",
  },
  {
    q: "Can I leave everything to one person in my will?",
    a: "For Hindus, Buddhists, Sikhs, Jains, Christians, Parsis and Jews, governed by the Indian Succession Act, 1925, yes: 100% of your self-acquired (non-ancestral) property can be left to whoever you name. Ancestral property cannot be disposed of by will. Muslims are exempt from the Act: under Muslim personal law, bequests beyond 1/3 of the estate to non-heirs require the consent of the legal heirs.",
  },
  {
    q: "How is my will drafted, signed and stored?",
    a: "A lawyer we connect you with drafts the will with you over video. You print it and sign it in front of two witnesses who also sign, a legal requirement under Section 63 of the Act, and courier the original to MokshaSetu. It rests in a sealed, access-logged vault and is handed only to the person named in it, only after death is verified. We store and deliver the document; we never move money or take title.",
  },
  {
    q: "Is MokshaSetu free?",
    a: "MokshaSetu is free during early access. It is built for Moonshot Avishkar 2026 on the India Stack.",
  },
];

export const howItWorksPage = {
  header: {
    eyebrow: "How it works",
    title: "Prepare once. Leave nothing to chance.",
    sub: "Two journeys, one bridge: the planner sets everything up on one end; the nominee gets clear, verified information on the other.",
    motivation: {
      quote:
        "Ten quiet minutes today can spare the people you love the hardest days of tomorrow.",
      sub: "It may feel unnecessary now. In adversity, it is the map your family will follow.",
    },
    image: {
      src: "/media/how-it-works/quiet-ten-minutes.jpg",
      alt: "A man leaning at an open train window, looking out, taking a quiet moment.",
      width: 1440,
      height: 810,
    },
  },
  plannerJourney: {
    emoji: "🌱",
    title: "I'm planning my legacy",
    steps: [
      {
        title: "Aadhaar login",
        content:
          "Aadhaar OTP verifies who you are; it is the consent handle that powers discovery. You never hand over your bank passwords.",
      },
      {
        title: "Discovery",
        content:
          "The Account Aggregator fetch animates your bank, demat and insurance accounts in, one by one, fetched from the institutions, not typed by you.",
      },
      {
        title: "Assets & nominations",
        content:
          "See the nomination each institution already holds on file. Accounts with no nominee are flagged in red. ",
      },
      {
        title: "Add nominees the right way",
        content:
          "Where MokshaSetu has a tie-up, add or update a nominee in-app. Where we don't yet, we take you straight to the institution's own website.",
      },
      {
        title: "Digital vault",
        content:
          "Platform credentials with a per-account wish: memorialise, delete, or transfer access.",
      },
      {
        title: "Nominees",
        content:
          "Grouped by person, each showing what they hold in trust and its rupee total.",
      },
      {
        title: "Last wishes",
        content:
          "Messages and unfulfilled wishes for your heirs, sealed until death is verified.",
      },
    ],
  },
  nomineeJourney: {
    emoji: "🕊️",
    title: "I've lost someone",
    steps: [
      {
        title: "Aadhaar login",
        content:
          "You prove who you are. You never use the deceased person's credentials.",
      },
      {
        title: "Death certificate",
        content:
          "Registration number, state and name, picked from DigiLocker or uploaded.",
      },
      {
        title: "Registry check",
        content:
          "The state's Civil Registration System verifies the death record, with a real mismatch path.",
      },
      {
        title: "Entitlements",
        content:
          "You see only your share: monetary assets, property papers and digital accounts.",
      },
      {
        title: "Verified information, in one place",
        content:
          "Every asset left for you: what it is, where it lives and the nomination on file, verified against institution records, so you never have to guess or chase.",
      },
    ],
  },
  willTeaser: {
    eyebrow: "Will & legal route",
    title: "Property needs more than nomination?",
    body: "For self-acquired property, a will under the Indian Succession Act, 1925 can leave 100% of it to the person you choose. A remote lawyer helps you draft it, and MokshaSetu stores the signed original until it is needed.",
    cta: { label: "See the will route", href: "/will" },
  },
  behindTheScenes: {
    title: "What happens behind the scenes",
    intro: "A nominee never gets assumptions. They get proof.",
    items: [
      "Verified identity: your Aadhaar eKYC, never the deceased's credentials",
      "Verified death record: the state registry's confirmation",
      "Nomination on file: what the institution itself holds",
      "One clear picture: every entitlement, verified and in one place",
    ],
  },
};

export const securityArt: SiteImage = {
  src: "/media/art/sealed-vault-dark.svg",
  srcLight: "/media/art/sealed-vault-light.svg",
  alt: "",
  width: 960,
  height: 540,
};

export const closingBand = {
  image: {
    src: "/media/closing/diya-dusk.jpg",
    alt: "Rows of lit clay diyas glowing along a wall at dusk.",
    width: 2100,
    height: 900,
  },
  line: "Take good care of what you leave behind.",
};

export const willPage = {
  consultImage: {
    src: "/media/will/lawyer-consult.jpg",
    alt: "A video call open on a laptop while the viewer takes notes.",
    width: 1440,
    height: 810,
  },
  vaultImage: {
    src: "/media/will/sealed-vault.jpg",
    alt: "A corridor of numbered safe-deposit drawers leading to a closed door.",
    width: 1440,
    height: 810,
  },
  header: {
    eyebrow: "Will & legal route",
    title: "Leave nothing ambiguous.",
    sub: "A lawyer helps you draft a will over video. You sign it with two witnesses, post the original to MokshaSetu, and we hold it in a sealed vault, released only to the person you named, only after death is verified.",
  },
  legalClarity: {
    eyebrow: "Legal clarity",
    heading: "What Indian law allows a will to do",
    cards: [
      {
        title: "Indian Succession Act, 1925",
        body: "For Hindus, Buddhists, Sikhs, Jains, Christians, Parsis and Jews, Part VI of the Act governs wills. You may bequeath 100% of your self-acquired (non-ancestral) property to whoever you name, with no forced share beyond that.",
        source: "Indian Succession Act, 1925, Part VI and Section 63",
      },
      {
        title: "Muslim personal law",
        body: "Muslims are exempt from the Act. A testator may bequeath only 1/3 of the estate to non-heirs; anything beyond that requires the consent of the legal heirs. MokshaSetu's will route follows the ISA.",
        source: "Muslim personal law, the 1/3 rule",
      },
    ],
    footnote:
      "Ancestral or coparcenary property cannot be disposed of by a will; only self-acquired property is fully yours to bequeath. This is general information, not legal advice; the lawyer we connect you with will guide your specific case.",
  },
  journey: {
    emoji: "📜",
    title: "The will route",
    steps: [
      {
        title: "Consult a lawyer, remotely",
        content:
          "MokshaSetu connects you with a professional over video. Distribution of your self-acquired property, guardianship, executors, drafted with expert help, not templates.",
      },
      {
        title: "Print & sign with two witnesses",
        content:
          "You print the executed draft at home and sign it in front of two witnesses, who also sign. Under Section 63 of the Act, two attesting witnesses are a legal requirement, not a formality.",
      },
      {
        title: "Post the original to MokshaSetu",
        content:
          "You courier the signed physical original to us. The document is tracked from dispatch to arrival.",
      },
      {
        title: "Sealed vault storage",
        content:
          "The original rests in tamper-evident, access-logged storage, insurance-grade, sealed, and untouched until it is needed.",
      },
      {
        title: "Delivered after death is verified",
        content:
          "Once the state registry verifies the death, the same check as the nominee journey, the sealed original is handed to the person named in the will. Only to them.",
      },
    ],
  },
  safetyCards: [
    {
      icon: "🔒",
      title: "Tamper-evident seal",
      body: "The original is sealed the day it arrives. Any interference is immediately visible.",
    },
    {
      icon: "📝",
      title: "Every access logged",
      body: "Each time the document is touched, it is recorded. Nobody handles it silently.",
    },
    {
      icon: "🏦",
      title: "Insurance-grade storage",
      body: "Built to bank-custody standards: fire, flood and access controlled.",
    },
    {
      icon: "🤝",
      title: "The named person only",
      body: "Release happens only to the person named in the will, only after death is registry-verified.",
    },
  ],
  guardrailNote:
    "We store and deliver the document. We never move money or take title. The will speaks for itself, and institutions deal with the people it names.",
};

export const securityPage = {
  header: {
    eyebrow: "Security",
    title: "Security that assumes nothing.",
    sub: "End-to-end encryption, India Stack verification, and one unbreakable rule: we verify; we never move money.",
  },
};

export const faqPage = {
  header: {
    eyebrow: "FAQ",
    title: "Questions, answered.",
    sub: "Everything families and planners ask us, from fetch to clarity.",
  },
  contactLine: "More questions?",
};

export const finalCta = {
  heading: "One lifetime of saving. One bridge to carry it home.",
  body: "Set up once today, so your family never has to chase what you left behind.",
};

export const footer = {
  blurb: brand.blurb,
  columns: [
    {
      title: "Product",
      links: [
        { label: "How it works", href: "/how-it-works" },
        { label: "Will", href: "/will" },
        { label: "Security", href: "/security" },
        { label: "FAQ", href: "/faq" },
      ],
    },
    {
      title: "Project",
      links: [
        { label: "GitHub", href: brand.github },
        { label: "Contact", href: `mailto:${brand.email}` },
      ],
    },
    {
      title: "For institutions",
      links: [
        {
          label: "Partner with us",
          href: `mailto:${brand.partnershipsEmail}`,
        },
      ],
    },
  ],
  legal: "© 2026 MokshaSetu · We verify; we never move money.",
};




