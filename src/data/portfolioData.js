export const portfolioData = [
  // ─── PROJECT 1: Navo Lab Academy Website ───────────────────────────────────
  {
    id: "navo-lab-academy",
    title: "Navo Lab Academy — Digital Marketing & Brand Website",
    stat: "Digital Marketing • Web & SEO",
    accentBg: "bg-primary",
    mockupBg: "bg-primary/20",
    visualUrl: "/projects/navo-lab.png",
    callToActionText: "Visit Live Site",
    callToActionUrl: "https://navo-lab.vercel.app/",
    demoText: "Open Navo Lab",
    featuresHeading: "Built for Conversion & Search",
    featuresSubheading: "Every section of Navo Lab Academy was crafted to turn social media & paid ad clicks into qualified student inquiries.",
    desc: "Designed and built the official Navo Lab Academy website (UI/UX & front-end) to establish a credible online presence, optimize SEO touchpoints, and convert incoming social media & paid ads traffic into student leads.",
    heroDesc:
      "A strong paid ads or social media campaign needs a credible destination. For Navo Lab Academy, I designed and built the company website and program pages from scratch — pairing conversion-focused UI/UX with technical SEO foundations (sitemap, robots, metadata) so prospective students can explore programs and enroll seamlessly.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "SEO", "Figma"],
    metrics: [
      { value: "4.9/5", label: "Student & Parent Rating" },
      { value: "200+", label: "Students & Parents" },
      { value: "SEO", label: "Sitemap & Robots Ready" },
      { value: "Next 16", label: "App Router Stack" },
    ],
    steps: [
      {
        tag: "Overview",
        title: "Brand Positioning & Digital Touchpoint",
        summary: "Establishing 'English Learning, The Human Way' as a trustworthy online hub for prospective students.",
        desc: "Navo Lab Academy needed a dedicated digital presence to support its social media strategy and upcoming paid ads campaigns. The site serves as the central landing experience where prospective students discover academy programs (`Beranda`, `Program`, `Tentang NAVO`, `Pengajar`, `FAQ`) and initiate free trial inquiries.",
      },
      {
        tag: "Problem",
        title: "Bridging Social Discovery to Enrollment",
        summary: "Eliminating drop-off between social media curiosity and actual class registration.",
        desc: "Running social media promotions and paid ads without a structured website creates friction in the lead funnel — prospects lack a clear place to verify program credibility, see social proof, and book a trial class.",
      },
      {
        tag: "Insight",
        title: "Conversion-Focused Funnel Architecture",
        summary: "Pairing 'Coba Kelas Gratis' CTAs with curated tutor badges and 4.9/5 social proof above the fold.",
        desc: "By aligning visual branding from social media content with clear hero CTAs ('Mulai kelas gratis' & 'Jelajahi program') and dedicated `/program` pages, prospective students move smoothly from ad/social click to direct chat and enrollment.",
      },
      {
        tag: "Technical",
        title: "Next.js 16 & Technical SEO Setup",
        summary: "App Router, TypeScript, Tailwind CSS v4, and automated sitemap.ts + robots.ts for Google indexing.",
        desc: "Built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4. Includes dedicated `sitemap.ts` and `robots.ts` routes for search engine indexing, responsive layouts across mobile and desktop, and fast static/server rendering.",
      },
      {
        tag: "Dashboard",
        title: "Live Website Preview",
        summary: "Above-the-fold hero experience live at navo-lab.vercel.app.",
        media: {
          type: "image",
          url: "/projects/navo-lab.png",
        },
      },
    ],
    liveUrl: "https://navo-lab.vercel.app/",
    githubUrl: "#",
    galleryTitle: "NAVO lab Website Tour",
    gallery: [
      {
        url: "/projects/navo-lab.png",
        title: "Hero & Social Proof",
        caption: "Above-the-fold conversion hero featuring 'Coba kelas gratis' CTA and 4.9/5 rating from 200+ students.",
      },
      {
        url: "/projects/navo-lab-programs.png",
        title: "Program Catalog (TOEFL, IELTS, Grammar)",
        caption: "Structured program cards designed to guide ad & social traffic toward the right class tier.",
      },
      {
        url: "/projects/navo-lab-faq.png",
        title: "FAQ & Enrollment CTA",
        caption: "Interactive FAQ accordion addressing common student objections right before the final conversion banner.",
      },
    ],
  },

  // ─── PROJECT 2: Navo Lab Internal Dashboard ────────────────────────────────
  {
    id: "navo-lab-dashboard",
    title: "Navo Ops SaaS — Class, Lead & Financial Dashboard",
    stat: "SaaS Dashboard • Operations & CRM",
    accentBg: "bg-secondary",
    mockupBg: "bg-secondary/20",
    visualUrl: "/projects/navo-dashboard.png",
    callToActionText: "Open Portal",
    callToActionUrl: "https://navo-dashboard-sigma.vercel.app/",
    demoText: "Live App",
    featuresHeading: "One System from Lead to Cashflow",
    featuresSubheading: "Replacing scattered spreadsheets with a unified CRM, scheduling, Kanban, and financial portal.",
    desc: "Developed an internal full-stack management dashboard (Next.js, TypeScript, Prisma, Supabase) to centralize digital leads, student & teacher records, class scheduling, Kanban workflows, billing, payroll, and cashflow tracking.",
    heroDesc:
      "Managing leads, class schedules, student grades, and finances across scattered spreadsheets slows down growth. I built Navo Ops SaaS — an internal operations dashboard for Navo Lab Academy that unifies Lead & Promo tracking, Student/Teacher portals, Kanban task boards, and automated PDF billing & cashflow analytics in one system.",
    tags: ["Next.js", "TypeScript", "Prisma", "Supabase", "Recharts", "TanStack Table"],
    metrics: [
      { value: "20", label: "Prisma Data Models" },
      { value: "15+", label: "Operations Modules" },
      { value: "PDF", label: "Invoice Renderer" },
      { value: "100%", label: "Centralized Tracking" },
    ],
    steps: [
      {
        tag: "Overview",
        title: "End-to-End Academy Operations",
        summary: "15+ dedicated routes covering Leads, Students, Teachers, Scheduling, Kanban, Billing, and Cashflow.",
        desc: "An all-in-one internal platform covering `Lead` management, `Student` & `Teacher` directories, `Course` & `Batch` scheduling, `portal-guru`, `AssessmentTemplate` & `StudentGrade`, `Kanban` boards, `Billing` & `Invoice`, `TeacherPayroll`, and `CashflowTransaction` reporting.",
      },
      {
        tag: "Problem",
        title: "Eliminating Lead & Finance Silos",
        summary: "Stopping manual spreadsheet handoffs between marketing leads, class schedules, and invoicing.",
        desc: "Tracking prospective student leads alongside active batches, promo codes, instructor payroll, and cashflow manually across separate tools created data silos and delayed follow-ups.",
      },
      {
        tag: "Insight",
        title: "Connected Lead-to-Revenue Schema",
        summary: "Linking Lead, Promo, Batch, Invoice, and CashflowTransaction in a single relational database.",
        desc: "Connecting `Lead`, `Promo`, `Student`, `Batch`, `Invoice`, and `CashflowTransaction` models in a single Prisma schema gives marketing and operations full visibility from initial inquiry through enrollment and revenue.",
      },
      {
        tag: "Technical",
        title: "Full-Stack SaaS Architecture",
        summary: "Next.js 16, Supabase Auth/DB, Prisma ORM, TanStack Table, Recharts, dnd-kit & React-PDF.",
        desc: "Powered by Next.js 16, React 19, TypeScript, Prisma ORM, and Supabase (`@supabase/ssr` & `@supabase/supabase-js`). Features interactive data tables with `@tanstack/react-table`, drag-and-drop Kanban via `@dnd-kit`, charts with `recharts`, `zod` validation, and automated PDF invoices via `@react-pdf/renderer`.",
      },
      {
        tag: "Dashboard",
        title: "Navo Ops SaaS Portal Preview",
        summary: "Protected operations portal deployed on Vercel at navo-dashboard-sigma.vercel.app.",
        media: {
          type: "image",
          url: "/projects/navo-dashboard.png",
        },
      },
    ],
    liveUrl: "https://navo-dashboard-sigma.vercel.app/",
    githubUrl: "#",
    galleryTitle: "Navo Ops SaaS — Live Modules",
    gallery: [
      {
        url: "/projects/navo-dashboard.png",
        title: "Overview & Lead Conversion Funnel",
        caption: "Real-time KPIs (Siswa Aktif, Pemasukan Kas, Gaji Guru), cashflow chart, and registration conversion funnel.",
      },
      {
        url: "/projects/navo-dashboard-classes.png",
        title: "Class & Batch Management (/classes)",
        caption: "Tracks active batches, student capacity, assigned instructors, and program filters in one view.",
      },
      {
        url: "/projects/navo-dashboard-kanban.png",
        title: "Interactive Kanban Workflow (/kanban)",
        caption: "5-column drag-and-drop task board (To Do to Done) keeping marketing & class operations aligned.",
      },
      {
        url: "/projects/navo-dashboard-cashflow.png",
        title: "Cashflow & Finance Ledger (/cashflow)",
        caption: "Automated income, expense, net cash balance, and teacher payroll tracking with daily charts.",
      },
    ],
  },

  // ─── PROJECT 3: Fin's Kitchen Social Media Plan ────────────────────────────
  {
    id: "fins-kitchen-social-media-plan",
    title: "Fin's Kitchen — Social Media Strategy & Content Plan",
    stat: "Bootcamp Case Study • Social Media",
    accentBg: "bg-highlight",
    mockupBg: "bg-highlight/20",
    visualUrl: "/projects/fins-kitchen.png",
    callToActionText: "Open Original Deck",
    callToActionUrl: "https://drive.google.com/drive/folders/1EOhpVDPGOi8aqAdmOAJI_1OjkjjaKF1x?usp=sharing",
    demoText: "View Google Drive",
    featuresHeading: "Storytelling Meets Local Growth",
    featuresSubheading: "How a delivery-only Pekalongan pastry brand wins Gen-Z attention across TikTok & Instagram.",
    desc: "Crafted a full social media strategy and 8-day content calendar for Fin's Kitchen ('Rasa Istimewa Untuk yang Tercinta'), a Pekalongan-based delivery & hamper pastry brand targeting Gen-Z audiences across TikTok and Instagram.",
    heroDesc:
      "Without a physical storefront, a local pastry brand lives or dies by relatable storytelling and digital trust. For this Tempat Belajar Digital Marketing case study, I designed an end-to-end social media plan for Fin's Kitchen — combining 3-tier audience segmentation, 3 content pillars, viral TikTok/Reels series concepts, and a structured 8-day content calendar.",
    tags: ["Social Media Strategy", "Content Planning", "TikTok", "Instagram", "Copywriting", "Content Calendar"],
    metrics: [
      { value: "3", label: "Audience Tiers" },
      { value: "3", label: "Content Pillars" },
      { value: "2", label: "Core Platforms" },
      { value: "8-Day", label: "Content Calendar" },
    ],
    steps: [
      {
        tag: "Overview",
        title: "3-Tier Audience & Platform Focus",
        summary: "Targeting Pekalongan Gen-Z (Mahasiswa 19–20 & SMA 16–18) across TikTok and Instagram.",
        desc: "Defined a 3-tier audience funnel in Pekalongan: (1) Core Target — university students (19–20 yrs) in relationship/dating dynamics who love sweet treats and actively use delivery apps; (2) Secondary Target — high school students (16–18 yrs) who follow viral TikTok food trends; (3) Tertiary Target — broader Gen-Z netizens drawn to episodic storytelling. Focused on TikTok and Instagram to retain the client's existing IG base while tapping Gen-Z short-form discovery.",
      },
      {
        tag: "Problem",
        title: "Delivery-Only Brand Challenge",
        summary: "Growing awareness and trust without a physical dine-in cafe backdrop.",
        desc: "Fin's Kitchen operates without a physical storefront, meaning awareness content cannot rely on aesthetic cafe walk-ins. Every piece of content needed to naturally highlight delivery orders, event hampers, and product quality without feeling overly transactional.",
      },
      {
        tag: "Insight",
        title: "Relatable Gen-Z Series Strategy",
        summary: "2-episode TikTok/Reels romance series ('Cheesecake' & '500 Days of Summer') with organic product placement.",
        desc: "Structured content into 3 pillars: Awareness/Entertainment, Educational, and Promotional. Designed a 2-episode narrative series: Ep. 1 ('Cheesecake bukan buat cewe doang kok kak' set around event/hamper orders) and Ep. 2 ('I Love The Smiths / 500 Days of Summer' lift & flashback trend with subtle cheesecake brand placement).",
      },
      {
        tag: "Recommendation",
        title: "Humanizing the Kitchen & Team",
        summary: "POV Owner (Baker & Cashier), Behind-the-Kitchen, Tier List, Q&A, and interactive Carousels.",
        desc: "Planned interactive formats to build community closeness and organic comments: POV Owner (acting as baker & cashier), Behind-the-Kitchen production clips, Product Tier List, Q&A sessions, and interactive Carousels ('Stress? Dessert is the solution' & best-seller showcases).",
      },
      {
        tag: "Technical",
        title: "8-Day Content Calendar (Day 14–22)",
        summary: "Balanced publishing cadence mixing Series Episodes, Carousels, POVs, Testimonials & IG Stories.",
        desc: "Mapped an actionable 8-day publishing schedule: Day 14 (Series Ep. 1: Cheesecake trend), Day 15 (Carousel: Stress Dessert + IG Story), Day 16 (POV Owner), Day 17 (Product Photo + Testimonial IG Story), Day 19 (Product Tier List), Day 20 (Best-Seller Carousel), Day 21 (IG Story Engagement), and Day 22 (Series Ep. 2: 500 Days of Summer / The Smiths trend).",
      },
      {
        tag: "Dashboard",
        title: "Strategy & Content Calendar Board",
        summary: "Visual overview of the 3 Content Pillars and 8-Day Content Calendar sprint.",
        media: {
          type: "image",
          url: "/projects/fins-kitchen.png",
        },
      },
    ],
    liveUrl: "https://drive.google.com/drive/folders/1EOhpVDPGOi8aqAdmOAJI_1OjkjjaKF1x?usp=sharing",
    githubUrl: "#",
    galleryTitle: "Fin's Kitchen — Visual Content & Calendar",
    gallery: [
      {
        url: "/projects/fins-kitchen.png",
        title: "3 Content Pillars & 8-Day Content Calendar",
        caption: "Sprint schedule (Day 14–22) balancing Awareness series, Educational POVs, and Promotional posts.",
      },
      {
        url: "/projects/fins-kitchen-series.png",
        title: "Awareness Series Ep. 1 & Ep. 2 (TikTok & Reels)",
        caption: "Relatable Gen-Z romance scripts ('Cheesecake bukan buat cewe doang' & '500 Days of Summer' trend).",
      },
      {
        url: "/projects/fins-kitchen-edu.png",
        title: "Educational & Promotional Content Mockups",
        caption: "IG Carousel ('Stress? Dessert Solusinya'), POV Owner, Product Tier List, and Testimonial Stories.",
      },
    ],
  },

  // ─── PROJECT 4: Kopi Tepi Paid Ads Audit ───────────────────────────────────
  {
    id: "kopi-tepi-paid-ads-audit",
    title: "Kopi Tepi — Paid Ads Performance & Anomaly Audit",
    stat: "Bootcamp Case Study • Paid Ads",
    accentBg: "bg-primary",
    mockupBg: "bg-primary/20",
    visualUrl: "/projects/kopi-tepi.png",
    callToActionText: "Discuss Ads Audit",
    callToActionUrl: "#contact",
    demoText: "View Audit Board",
    featuresHeading: "Finding the Hidden CPA Leak",
    featuresSubheading: "Cross-channel performance audit (Sep vs Aug 2026) across Meta Ads, TikTok Ads, and Google Search.",
    desc: "Evaluated multi-channel Paid Ads performance (Meta, TikTok, Google) for Kopi Tepi (AOV ~Rp95k), uncovered a critical TikTok changelog anomaly (Purchase → LPV), and built a recovery plan targeting ROAS ≥ 3.5x and CPA ≤ Rp30k.",
    heroDesc:
      "When ad efficiency drops after scaling budget, guessing wastes money. In this Tempat Belajar team mission for Kopi Tepi, I audited September vs August 2026 performance across Meta, TikTok, and Google Ads — pinpointing a changelog event mismatch on TikTok and ad fatigue on Meta retargeting.",
    tags: ["Meta Ads", "TikTok Ads Manager", "Google Ads", "ROAS Optimization", "Funnel Audit"],
    metrics: [
      { value: "≥ 3.5x", label: "Target ROAS" },
      { value: "≤ Rp30k", label: "Target CPA" },
      { value: "~Rp95k", label: "Target AOV" },
      { value: "3", label: "Ad Channels Audited" },
    ],
    steps: [
      {
        tag: "Overview",
        title: "Sales Objective & Benchmarks",
        summary: "Scaling ground coffee & drip bag website sales while holding ~Rp95k AOV, ≥ 3.5x ROAS, and ≤ Rp30k CPA.",
        desc: "Campaign objective focused on driving website sales for Kopi Tepi's ground coffee and drip bag products across Meta Ads, TikTok Ads, and Google Search while maintaining healthy unit economics (ROAS ≥ 3.5x, CPA ≤ Rp30k, AOV ~Rp95k).",
      },
      {
        tag: "Audit",
        title: "Changelog Anomaly: Purchase → LPV",
        summary: "Switching TikTok optimization to Landing Page View lowered CPC but broke buyer intent.",
        desc: "Auditing the campaign changelog revealed TikTok Ads' optimization event was changed from `Purchase` to `Landing Page View` to chase cheaper CPC. The algorithm shifted toward low-intent random clickers, collapsing Conversion Rate and inflating CPA.",
      },
      {
        tag: "Analysis",
        title: "Meta Fatigue & Google Search Lift",
        summary: "+60% Meta budget hit a static retargeting pool; +20 Google Search keywords sustained sales.",
        desc: "Meta Ads budget increased 60% on a static retargeting audience, triggering ad fatigue without proportional ROAS growth. Meanwhile, adding 20 new high-intent keywords in Google Search helped cushion overall sales volume.",
      },
      {
        tag: "Recommendation",
        title: "3-Channel Recovery Action Plan",
        summary: "Revert TikTok to Purchase, expand Meta to Lookalike + fresh creatives, and audit Google negative keywords.",
        desc: "(1) Revert TikTok optimization back to `Purchase` (KPI: CPA ≤ Rp30k); (2) Expand Meta to Lookalike Audiences with refreshed ad creatives (KPI: ROAS ≥ 3.5x); (3) Audit the 20 new Google Search keywords and tighten negative keywords.",
      },
      {
        tag: "Dashboard",
        title: "Performance Audit & Action Board",
        summary: "Executive summary of benchmarks, changelog anomaly detection, and diagnostic plan.",
        media: {
          type: "image",
          url: "/projects/kopi-tepi.png",
        },
      },
    ],
    liveUrl: "#contact",
    githubUrl: "#",
    galleryTitle: "Kopi Tepi — Audit & Action Plan",
    gallery: [
      {
        url: "/projects/kopi-tepi.png",
        title: "Benchmarks, Changelog Anomaly & Root Cause",
        caption: "Full breakdown of Sep vs Aug 2026 ROAS/CPA targets, TikTok LPV mismatch, and Meta retargeting fatigue.",
      },
    ],
  },

  // ─── PROJECT 5: Ricleanshoes Q4 Growth Blueprint ─────────────────────────
  {
    id: "ricleanshoes-growth-blueprint",
    title: "Ricleanshoes — Q4 2026 Growth & Funnel Blueprint",
    stat: "Growth Strategy • Full-Funnel",
    accentBg: "bg-secondary",
    mockupBg: "bg-secondary/20",
    visualUrl: "/projects/ricleanshoes.png",
    callToActionText: "Discuss Growth Plan",
    callToActionUrl: "#contact",
    demoText: "View Blueprint",
    featuresHeading: "Framework-Driven Q4 Acceleration",
    featuresSubheading: "Scaling a Bandung sneaker care brand from 476 to 1,500 followers (+215%) and 120 paid orders.",
    desc: "Built a 60-day Q4 growth blueprint ('Langkah Bersih, Cerita Berlanjut') for Ricleanshoes Bandung — uniting an 8-episode Reels drama series, Micro-KOL UGC, campus affiliate codes, and a 150K-reach conversion funnel.",
    heroDesc:
      "Growing a local service brand takes more than random promo posts. For Ricleanshoes in Bandung (5 Nov – 31 Dec 2026), I structured a full-funnel campaign blueprint combining Target-Tension-Proof messaging, TikTok Spark Ads, an 8-episode drama series, and WhatsApp retention loops.",
    tags: ["Campaign Strategy", "TikTok Spark Ads", "IG Reels", "KOL Seeding", "Funnel Modeling"],
    metrics: [
      { value: "+215%", label: "Follower Growth (1.5K)" },
      { value: "120", label: "Paid Orders Target" },
      { value: "150K", label: "Awareness Reach" },
      { value: "25%", label: "Repeat Order Rate" },
    ],
    steps: [
      {
        tag: "Overview",
        title: "Target, Tension & Big Idea",
        summary: "'Langkah Bersih, Cerita Berlanjut' — solving suede/canvas care anxiety with Free Pickup Bandung.",
        desc: "Targeted Bandung sneaker enthusiasts & students (18–28 yrs) who want clean shoes without risking sensitive suede/canvas materials. Centered the campaign on 'Langkah Bersih, Cerita Berlanjut' backed by standardized material treatment and Free Pickup & Delivery.",
      },
      {
        tag: "Insight",
        title: "4-Stage Funnel Estimation Model",
        summary: "150,000 Reach → 15,000 Profile Visits (10%) → 3,000 Inbound (20%) → 120 Orders (4%).",
        desc: "Modeled explicit stage-by-stage KPIs: Awareness (476 → 1,500 followers / 150K reach), Education (ER 1.2% → 4.5% / 450 profile clicks), Conversion (~15 → 120 paid orders at 26.6% conv rate), and Retention (~10% → 25% repeat rate).",
      },
      {
        tag: "Recommendation",
        title: "Channel Matrix & Anti-Fatigue System",
        summary: "Rotating 8-Ep Drama Series, POV Courier Logistics, Micro-KOL UGC & Campus Affiliate Codes.",
        desc: "Combined TikTok Organic + Spark Ads + IG Reels Repost for reach, IG Carousels + 3–5 Bandung Micro-KOL UGC for education, and WA Broadcast + Loyalty Stamp Cards for repeat orders — rotating Drama Series (odd days) and POV Logistics (even days) to prevent audience fatigue.",
      },
      {
        tag: "Technical",
        title: "Nov–Des 2026 Execution Calendar",
        summary: "Structured 8-week sprint from Ep. 1 Hook & Free Ongkir push to Year-End Bundle & Drama Finale.",
        desc: "Mapped November (Awareness & Hook: Drama Ep. 1–4, Free Pickup carousels, Affiliate code launch) into December (Conversion & Finale: Ep. 5–8 Drama Finale, Year-End Bundle, Quiz Tebak Noda, Loyalty Stamp Launch, and Holiday Sale).",
      },
      {
        tag: "Dashboard",
        title: "Q4 Growth & Funnel Blueprint",
        summary: "Visual overview of the 150K-to-120-orders funnel and Nov–Dec execution engine.",
        media: {
          type: "image",
          url: "/projects/ricleanshoes.png",
        },
      },
    ],
    liveUrl: "#contact",
    githubUrl: "#",
    galleryTitle: "Ricleanshoes — Q4 Growth Blueprint",
    gallery: [
      {
        url: "/projects/ricleanshoes.png",
        title: "Funnel Model & Nov–Des Execution Engine",
        caption: "150K Reach → 15K Visits → 3K Inbound → 120 Orders funnel paired with anti-fatigue creator tactics.",
      },
    ],
  },
];
