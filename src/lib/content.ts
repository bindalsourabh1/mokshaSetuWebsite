// Single source of truth for ALL user-facing copy on the website.
// Components render this data — no strings are hardcoded in components.
// Brand rule: the product is MokshaSetu. Never write "Virasat" anywhere.

export const brand = {
  name: "MokshaSetu",
  tagline: "The bridge between what you built and who you built it for.",
  blurb:
    "MokshaSetu — the bridge between what you built and who you built it for. Built for Moonshot Avishkar 2026 on the India Stack.",
  context: "Built for Moonshot Avishkar 2026",
  email: "hello@mokshasetu.com",
  partnershipsEmail: "partnerships@mokshasetu.com",
  github: "https://github.com/KumarRishaABH/MokshaSetu",
  appStoreUrl: "#",
  playStoreUrl: "#",
};

export const nav = [
  { label: "How it works", href: "/how-it-works" },
  { label: "Security", href: "/security" },
  { label: "FAQ", href: "/faq" },
];

export const hero = {
  badge: "Built on the India Stack · Moonshot Avishkar 2026",
  headlineStart: "You saved for them all your life.",
  headlineEmphasis: "Don't let the money get lost after you.",
  sub: "MokshaSetu fetches every account, policy and nomination straight from your institutions — so your family never has to chase what you left behind.",
  secondaryCta: { label: "See how it works", href: "/how-it-works" },
  verifyChips: [
    { icon: "✓", label: "Fetched from institutions" },
    { icon: "✓", label: "Verified on the India Stack" },
    { icon: "🔒", label: "Sealed until death is verified" },
  ],
  trustBadges: [
    {
      icon: "🔐",
      title: "End-to-end encrypted",
      body: "Your data is unreadable to everyone — even MokshaSetu.",
    },
    {
      icon: "🛡️",
      title: "Your data is safe",
      body: "Readable only by a verified nominee, after death is verified.",
    },
    {
      icon: "🏦",
      title: "We never touch your money",
      body: "MokshaSetu informs your verified nominees — the institutions themselves hold the money.",
    },
  ],
};

export const statsSection = {
  label:
    "Unclaimed wealth in India isn't lost — it's money people saved for their families.",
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
    body: "He saved for thirty years — bank accounts, PPF, LIC, demat. Every rupee set aside for his family, in accounts they never saw.",
  },
  familyCard: {
    role: "The ones he saved it for",
    title: "Two years of chasing",
    body: "When he passed, they spent two years finding accounts, writing letters and visiting branches — and still lost ₹14 lakh to the chaos.",
  },
  closing:
    "MokshaSetu closes that loop. Prepare once on one end — your family finds clarity on the other.",
};

export const fetchedSection = {
  eyebrow: "Fetched, not typed",
  heading: "Your accounts, straight from the source",
  flipWords: ["discovered", "fetched", "verified"],
  items: [
    {
      title: "Discovery with consent",
      body: "Via the Account Aggregator framework, your bank, demat, PPF and insurance accounts appear in one place — fetched with your explicit consent, never typed by hand.",
      emoji: "🔍",
      className: "md:col-span-2",
    },
    {
      title: "See real nominations",
      body: "See the nominees each institution already holds on file. Accounts with no nominee are flagged in red.",
      emoji: "📋",
      className: "",
    },
    {
      title: "Add nominees the right way",
      body: "Tie-up institutions let you add nominees in-app. For everyone else, we take you straight to your institution's official website. Nominees are informed they've been added — but they see nothing until death is verified.",
      emoji: "🔗",
      className: "",
    },
    {
      title: "Dormant money, found",
      body: "Forgotten deposits are traced and attributed — via UDGAM and the DEA Fund.",
      emoji: "🪙",
      className: "",
    },
    {
      title: "Your family's side",
      body: "After death is verified, your nominee is guided to the right information — what was left for them and where it lives.",
      emoji: "🕊️",
      className: "",
    },
  ],
};

export const journeysSection = {
  eyebrow: "Two journeys, one bridge",
  heading: "Built for both ends of the bridge",
  planner: {
    emoji: "🌱",
    title: "I'm planning my legacy",
    body: "Fetch your accounts, see your nominations, close the gaps — once, today.",
    href: "/how-it-works",
  },
  nominee: {
    emoji: "🕊️",
    title: "I've lost someone",
    body: "Verify who you are, and get clear, verified information about what was left for you.",
    href: "/how-it-works",
  },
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
      body: "Provident and retirement funds — often the largest forgotten sums.",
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
      body: "FDs and RDs across institutions — nothing left behind.",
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
    body: "Aadhaar identity, DigiLocker documents, DEPA consent artefacts and state death-registry checks — verification at every step, not promises.",
  },
  {
    emoji: "🏦",
    title: "We verify; we never move money",
    highlight: false,
    body: "A claim sends a verified claim packet — identity, death record, nomination on file — to the institution. The institution credits your family directly.",
  },
  {
    emoji: "🤝",
    title: "A nominee is a trustee, not an owner",
    highlight: false,
    body: "Under the DPDP Act 2023 §14, your nominee holds your assets in trust for the legal heirs. The law says so — and so does our product.",
  },
  {
    emoji: "🚫",
    title: "No credentials, ever",
    highlight: false,
    body: "You never hand over your bank passwords. Institutions share what they already know about you — only with your explicit consent.",
  },
];

export const indiaStack = [
  "Aadhaar",
  "DigiLocker",
  "Account Aggregator · DEPA",
  "UDGAM",
  "DEA Fund",
  "Civil Registration System",
  "DPDP Act 2023 §14",
];

export const guardrail = {
  quote: "We verify; we never move money or take title.",
  body: "A claim sends a verified claim packet to the institution. The institution credits your family directly, by name. Money never passes through MokshaSetu.",
};

export const institutionsSection = {
  eyebrow: "For institutions",
  heading: "Unclaimed assets are your liability too.",
  body: "Every unclaimed deposit and policy is money your institution holds without an owner. Tie up with MokshaSetu to surface nominations early — so families always know what exists and who it belongs to.",
  points: [
    "Nominee tie-ups — accept in-app nominee updates on your behalf",
    "Verified records — identity, death record and nomination confirmed before anything is shown",
    "Respectful redirects — users we can't serve in-app go straight to your official website",
  ],
  cta: {
    label: "Partner with us",
    href: `mailto:${brand.partnershipsEmail}`,
  },
  marqueeCaption:
    "The institutions your money already lives at — banks, insurers, AMCs and pension funds. Coverage grows with every tie-up.",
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
    a: "Vaults ask you to type in every account, policy and nominee yourself — and stay accurate only as long as you keep updating them. MokshaSetu fetches your assets and the nominations institutions already hold, straight from the source via the Account Aggregator framework. You confirm instead of entering. What you see is what the institution has on file.",
  },
  {
    q: "Is my data safe? Who can see it?",
    a: "Your data is end-to-end encrypted on your device. While you are alive, only you can read it — not even MokshaSetu can. It becomes readable only for a verified nominee, and only after death has been verified against the state registry.",
  },
  {
    q: "Can my nominees access my data while I'm alive?",
    a: "No. Your nominees are locked out of your data while you are active. They only know that they have been nominated — nothing else is visible to them.",
  },
  {
    q: "How do I add or change a nominee?",
    a: "Where MokshaSetu has a tie-up with the institution, you can add or update a nominee in-app. Where we don't yet have a tie-up, we take you directly to the institution's official website so the change is made with the institution itself — never through us without one.",
  },
  {
    q: "Does money pass through MokshaSetu?",
    a: "Never. A claim sends a verified claim packet — your identity, the state's death record and the nomination on file — to the institution. The institution credits your family directly, with a reference number. We verify; we never move money or take title.",
  },
  {
    q: "What if a nominee was never named?",
    a: "That gap is exactly what MokshaSetu exists to close — no-nominee accounts are flagged in red so the planner can fix them today. For money that already slipped through, dormant deposits are traced via UDGAM, and unclaimed funds route to the DEA Fund, from which families can still claim.",
  },
  {
    q: "What does a nominee get from MokshaSetu?",
    a: "Clear, verified information: their own Aadhaar — never the deceased person's credentials — the death certificate details and a registry verification unlock everything that was left for them, in one place, with the nominations institutions already hold on file.",
  },
  {
    q: "What is the DPDP Act §14 trustee rule?",
    a: "The DPDP Act 2023 §14 treats a nominee as a trustee, not an owner — they hold the asset in trust for the legal heirs. MokshaSetu is built around this: entitlements are shown per nominee, and the UI says trustee, not owner, on both sides of the bridge.",
  },
  {
    q: "Which institutions are covered?",
    a: "Banks (savings, FDs), PPF & EPFO, demat and shares, life and health insurance, mutual funds, NPS and digital assets — via India Stack consent frameworks. Coverage grows with every institution tie-up.",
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
    sub: "Two journeys, one bridge — the planner sets everything up on one end; the nominee gets clear, verified information on the other.",
  },
  plannerJourney: {
    emoji: "🌱",
    title: "I'm planning my legacy",
    steps: [
      {
        title: "Aadhaar login",
        content:
          "Aadhaar OTP verifies who you are — it is the consent handle that powers discovery. You never hand over your bank passwords.",
      },
      {
        title: "Discovery",
        content:
          "The Account Aggregator fetch animates your bank, demat and insurance accounts in, one by one — fetched from the institutions, not typed by you.",
      },
      {
        title: "Assets & nominations",
        content:
          "See the nomination each institution already holds on file. Accounts with no nominee are flagged in red — that gap is the whole point.",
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
          "Grouped by person — each shows what they hold in trust and its rupee total.",
      },
      {
        title: "Last wishes",
        content:
          "Messages and unfulfilled wishes for your heirs — sealed until death is verified.",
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
          "Registration number, state and name — picked from DigiLocker or uploaded.",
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
          "Every asset left for you — what it is, where it lives and the nomination on file — verified against institution records, so you never have to guess or chase.",
      },
    ],
  },
  behindTheScenes: {
    title: "What happens behind the scenes",
    intro: "A nominee never gets assumptions. They get proof.",
    items: [
      "Verified identity — your Aadhaar eKYC, never the deceased's credentials",
      "Verified death record — the state registry's confirmation",
      "Nomination on file — what the institution itself holds",
      "One clear picture — every entitlement, verified and in one place",
    ],
  },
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
    sub: "Everything families and planners ask us — from fetch to claim.",
  },
  contactLine: "More questions?",
};

export const finalCta = {
  heading: "One lifetime of saving. One bridge to carry it home.",
  body: "Set up once, today — so your family never has to chase what you left behind.",
};

export const footer = {
  blurb: brand.blurb,
  columns: [
    {
      title: "Product",
      links: [
        { label: "How it works", href: "/how-it-works" },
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




