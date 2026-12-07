import { AlertTriangle, ArrowRight, Calendar, CheckCircle2, Database, Layers, Megaphone, Search, Sparkles, Target } from "lucide-react";

export const BespokeProjectBody = ({ project }) => {
  switch (project.id) {
    case "navo-lab-academy":
      return (
        <div className="w-full bg-[#A7D7D1] px-10 md:px-16 py-16 border-t-[3px] border-black">
          <div className="max-w-[72rem] mx-auto grid lg:grid-cols-2 gap-8">
            <div className="bg-[#FFF9EB] border-[2.5px] border-black rounded-2xl shadow-[6px_6px_0_#000000] p-7">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFDE59] border-2 border-black text-xs font-black uppercase mb-4">
                <Target size={14} /> Conversion Funnel
              </span>
              <h3 className="text-2xl font-serif font-black text-black mb-4">Social &amp; Ads Landing Flow</h3>
              <div className="space-y-3">
                {[
                  ["1. Ad / Social Click", "Consistent messaging: 'English Learning, The Human Way'"],
                  ["2. Trust & Social Proof", "4.9/5 rating from 200+ students & curated tutor badges"],
                  ["3. Program Discovery", "Dedicated /program tiers (TOEFL, IELTS, Grammar)"],
                  ["4. Lead Capture", "Direct 'Coba Kelas Gratis' CTA & FAQ objection handling"],
                ].map(([step, desc]) => (
                  <div key={step} className="p-3.5 bg-white border-2 border-black rounded-xl">
                    <div className="text-sm font-black text-black">{step}</div>
                    <div className="text-xs font-medium text-gray-700 mt-0.5">{desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border-[2.5px] border-black rounded-2xl shadow-[6px_6px_0_#000000] p-7 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#86D2D2] border-2 border-black text-xs font-black uppercase mb-4">
                  <Search size={14} /> Technical SEO &amp; Stack
                </span>
                <h3 className="text-2xl font-serif font-black text-black mb-4">Search &amp; Performance Foundations</h3>
                <ul className="space-y-3 text-sm font-medium text-gray-800">
                  {[
                    "Automated sitemap.ts & robots.ts for clean Google indexing",
                    "Next.js 16 App Router + React 19 fast static/SSR delivery",
                    "Responsive UI/UX designed in Figma & styled with Tailwind v4",
                    "Structured sections: Beranda, Program, Tentang NAVO, Pengajar, FAQ",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 size={18} className="shrink-0 text-emerald-600 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t-2 border-black/15 flex flex-wrap gap-2">
                {project.tags.map((t) => (
                  <span key={t} className="px-3 py-1 bg-[#FDF8E1] border-2 border-black rounded-full text-xs font-black">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case "navo-lab-dashboard":
      return (
        <div className="w-full bg-[#F9B89B] px-10 md:px-16 py-16 border-t-[3px] border-black">
          <div className="max-w-[72rem] mx-auto">
            <div className="mb-8">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border-2 border-black text-xs font-black uppercase mb-3">
                <Database size={14} /> 20 Prisma Models &bull; 15+ Routes
              </span>
              <h3 className="text-3xl font-serif font-black text-black">Unified SaaS Architecture</h3>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "Marketing & Leads",
                  bg: "bg-[#FFF9EB]",
                  items: ["Lead Pipeline & Conversion Funnel", "Promo Code Tracking", "Registration Source Attribution", "Kanban Follow-up Board (@dnd-kit)"],
                },
                {
                  title: "Academic Operations",
                  bg: "bg-white",
                  items: ["Student & Teacher Directories", "Course & Batch Scheduling", "Portal Guru & Class Timeline", "Assessment Templates & Grades"],
                },
                {
                  title: "Finance & Reporting",
                  bg: "bg-[#FFDE59]",
                  items: ["Automated PDF Invoices (@react-pdf)", "Cashflow & Daily Ledger (Recharts)", "Teacher Payroll Calculation", "Supabase Auth & Prisma PostgreSQL"],
                },
              ].map((col) => (
                <div key={col.title} className={`${col.bg} border-[2.5px] border-black rounded-2xl shadow-[5px_5px_0_#000000] p-6`}>
                  <h4 className="text-lg font-black text-black mb-4 flex items-center gap-2">
                    <Layers size={18} /> {col.title}
                  </h4>
                  <ul className="space-y-2.5 text-sm font-semibold text-gray-800">
                    {col.items.map((item) => (
                      <li key={item} className="px-3 py-2 bg-white/80 border-2 border-black rounded-lg">{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "fins-kitchen-social-media-plan":
      return (
        <div className="w-full bg-[#FDF8E1] px-10 md:px-16 py-16 border-t-[3px] border-black">
          <div className="max-w-[72rem] mx-auto space-y-10">
            {/* 3 Audience Tiers + 3 Pillars */}
            <div className="grid md:grid-cols-3 gap-5">
              {[
                { badge: "Core Target", title: "Mahasiswa (19–20 thn)", desc: "Gen-Z Pekalongan dalam dinamika relationship, suka makanan manis & aktif delivery order.", bg: "bg-[#86D2D2]" },
                { badge: "Secondary Target", title: "Pelajar SMA (16–18 thn)", desc: "Aktif mengikuti tren kuliner viral di TikTok area Pekalongan.", bg: "bg-[#F9B89B]" },
                { badge: "Tertiary Target", title: "Netizen Gen-Z", desc: "Audiens yang menyukai konten series bersambung & penasaran dengan dessert viral.", bg: "bg-[#F2D067]" },
              ].map((aud) => (
                <div key={aud.badge} className={`${aud.bg} border-[2.5px] border-black rounded-2xl shadow-[4px_4px_0_#000000] p-5`}>
                  <span className="inline-block px-2.5 py-0.5 bg-white border-2 border-black rounded-full text-[11px] font-black uppercase mb-2">{aud.badge}</span>
                  <h4 className="text-lg font-black text-black">{aud.title}</h4>
                  <p className="text-xs font-semibold text-gray-800 mt-1 leading-relaxed">{aud.desc}</p>
                </div>
              ))}
            </div>

            {/* 8-Day Content Calendar Grid */}
            <div>
              <h3 className="text-2xl font-serif font-black text-black mb-4 flex items-center gap-2">
                <Calendar size={22} /> 8-Day Content Calendar Sprint (Day 14 – Day 22)
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  ["Day 14", "Series Ep. 1: 'Cheesecake bukan buat cewe doang'", "TikTok / Reels • Awareness", "bg-[#86D2D2]"],
                  ["Day 15", "Carousel: Stress? Dessert Solusinya + IG Story", "Instagram • Educational", "bg-[#F9B89B]"],
                  ["Day 16", "POV Owner: Baker & Kasir Behind the Kitchen", "TikTok / Reels • Educational", "bg-[#F9B89B]"],
                  ["Day 17", "Product Photo Showcase + Testimonial Story", "Instagram • Promotional", "bg-[#F2D067]"],
                  ["Day 19", "Product Tier List & Best-Seller Ranking", "TikTok / IG • Educational", "bg-[#F9B89B]"],
                  ["Day 20", "Carousel: Produk Terlaris Fin's Kitchen", "Instagram • Promotional", "bg-[#F2D067]"],
                  ["Day 21", "Interactive IG Story Poll & Q&A", "IG Story • Engagement", "bg-[#F2D067]"],
                  ["Day 22", "Series Ep. 2: 'I Love The Smiths' (500 Days)", "TikTok / Reels • Awareness", "bg-[#86D2D2]"],
                ].map(([day, title, meta, pillBg]) => (
                  <div key={day} className="bg-white border-2 border-black rounded-xl shadow-[3px_3px_0_#000000] p-4 flex flex-col justify-between gap-3">
                    <div>
                      <span className={`inline-block px-2.5 py-0.5 ${pillBg} border-2 border-black rounded-md text-[11px] font-black`}>{day}</span>
                      <div className="text-sm font-black text-black mt-2 leading-snug">{title}</div>
                    </div>
                    <div className="text-[11px] font-bold text-gray-600">{meta}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case "kopi-tepi-paid-ads-audit":
      return (
        <div className="w-full bg-[#FFF9EB] px-10 md:px-16 py-16 border-t-[3px] border-black">
          <div className="max-w-[72rem] mx-auto space-y-8">
            {/* Anomaly Alert Banner */}
            <div className="bg-[#F9B89B] border-[2.5px] border-black rounded-2xl shadow-[6px_6px_0_#000000] p-6 flex items-start gap-4">
              <div className="p-2.5 bg-white border-2 border-black rounded-xl shrink-0">
                <AlertTriangle size={24} className="text-red-600" />
              </div>
              <div>
                <div className="text-xs font-black uppercase tracking-wider text-black/70">Changelog Anomaly Detected (Sep vs Agu 2026)</div>
                <h3 className="text-xl font-black text-black mt-0.5">TikTok Event Switched: Purchase &rarr; Landing Page View</h3>
                <p className="text-sm font-semibold text-gray-900 mt-1">
                  Optimizing for LPV lowered CPC on paper, but shifted the algorithm toward random non-buyers — causing Conversion Rate to drop and CPA to spike above Rp30k.
                </p>
              </div>
            </div>

            {/* 3-Channel Root Cause + Action Plan */}
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  ch: "TikTok Ads",
                  bg: "bg-white",
                  issue: "Event mismatch (LPV) distorted buyer intent.",
                  action: "Revert optimization event to Purchase.",
                  kpi: "KPI: CPA ≤ Rp30.000",
                },
                {
                  ch: "Meta Ads",
                  bg: "bg-[#F2D067]",
                  issue: "+60% budget on static retargeting caused ad fatigue.",
                  action: "Expand to Lookalike Audience & refresh creatives.",
                  kpi: "KPI: ROAS ≥ 3.5x",
                },
                {
                  ch: "Google Search",
                  bg: "bg-[#86D2D2]",
                  issue: "+20 new keywords expanded reach & supported sales.",
                  action: "Audit keyword intent & tighten negative keywords.",
                  kpi: "KPI: High-Intent CTR",
                },
              ].map((c) => (
                <div key={c.ch} className={`${c.bg} border-[2.5px] border-black rounded-2xl shadow-[5px_5px_0_#000000] p-6 flex flex-col justify-between gap-4`}>
                  <div>
                    <span className="inline-block px-3 py-1 bg-white border-2 border-black rounded-full text-xs font-black mb-3">{c.ch}</span>
                    <div className="text-xs font-black uppercase text-black/60">Root Cause</div>
                    <p className="text-sm font-bold text-black mb-3">{c.issue}</p>
                    <div className="text-xs font-black uppercase text-black/60">Action Plan</div>
                    <p className="text-sm font-semibold text-gray-900">{c.action}</p>
                  </div>
                  <div className="px-3 py-1.5 bg-black text-white rounded-lg text-xs font-black w-fit">{c.kpi}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "ricleanshoes-growth-blueprint":
      return (
        <div className="w-full bg-[#A7D7D1] px-10 md:px-16 py-16 border-t-[3px] border-black">
          <div className="max-w-[72rem] mx-auto space-y-8">
            {/* Big Idea + Funnel Estimation */}
            <div className="bg-[#FFF9EB] border-[2.5px] border-black rounded-2xl shadow-[6px_6px_0_#000000] p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F2D067] border-2 border-black rounded-full text-xs font-black uppercase mb-2">
                  <Sparkles size={13} /> Big Idea &bull; Bandung
                </span>
                <h3 className="text-2xl font-serif font-black text-black">&ldquo;Langkah Bersih, Cerita Berlanjut&rdquo;</h3>
                <p className="text-sm font-semibold text-gray-700">Standardized material treatment + Free Pickup &amp; Delivery (5 Nov – 31 Des 2026).</p>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-black">
                {["150K Reach", "15K Visits (10%)", "3K Inbound (20%)", "120 Orders (4%)"].map((stage, i, arr) => (
                  <span key={stage} className="inline-flex items-center gap-1.5">
                    <span className="px-3 py-1.5 bg-white border-2 border-black rounded-lg">{stage}</span>
                    {i < arr.length - 1 && <ArrowRight size={14} />}
                  </span>
                ))}
              </div>
            </div>

            {/* 4-Week Execution Matrix */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { wk: "Week 1 • Awareness", ch: "TikTok Organic & Spark Ads", focus: "Drama Series Ep. 1 & Hook Problem (Cold Audience Bandung)", kpi: "150K Reach", bg: "bg-white" },
                { wk: "Week 2 • Education", ch: "IG Carousel & Micro-KOL UGC", focus: "Suede/Canvas Care, Free Pickup & BTS Courier", kpi: "ER 4.5% / Saves", bg: "bg-[#F9B89B]" },
                { wk: "Week 3 • Conversion", ch: "IG Reels & Affiliate Code", focus: "Paket Cuci 2 Pasang & Campus Promo Push", kpi: "120 Paid Orders", bg: "bg-[#F2D067]" },
                { wk: "Week 4 • Retention", ch: "WA Broadcast & IG Story", focus: "Drama Finale Ep. 8 & Loyalty Stamp Card", kpi: "25% Repeat Rate", bg: "bg-[#FFF9EB]" },
              ].map((w) => (
                <div key={w.wk} className={`${w.bg} border-[2.5px] border-black rounded-2xl shadow-[4px_4px_0_#000000] p-5 flex flex-col justify-between gap-4`}>
                  <div>
                    <div className="text-xs font-black uppercase tracking-wider text-black/70 mb-1 flex items-center gap-1.5">
                      <Megaphone size={13} /> {w.wk}
                    </div>
                    <h4 className="text-base font-black text-black mb-2">{w.ch}</h4>
                    <p className="text-xs font-semibold text-gray-800 leading-relaxed">{w.focus}</p>
                  </div>
                  <span className="px-2.5 py-1 bg-black text-white rounded-md text-xs font-black w-fit">{w.kpi}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
};
