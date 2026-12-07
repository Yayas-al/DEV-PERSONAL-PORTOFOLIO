import { GraduationCap, Megaphone, Briefcase } from "lucide-react";

const experiences = [
  {
    icon: Megaphone,
    period: "2026 — Present",
    label: "Work Experience",
    title: "Digital Marketing & Operations Lead",
    company: "Navo Lab Academy — Malang (Remote)",
    desc: "Planned and executed social media strategy and visual designs to grow brand awareness and attract prospective students. Managed incoming digital leads from initial chat to enrollment, designed and built the company website (UI/UX & front-end) for paid ads touchpoints, and developed an internal class & financial dashboard.",
    tools: ["Social Media Strategy", "Lead Management", "Figma", "Next.js", "TypeScript", "Supabase"],
  },
  {
    icon: GraduationCap,
    period: "2026 — Present",
    label: "Bootcamp",
    title: "Career Accelerator Digital Marketing Bootcamp",
    company: "Tempat Belajar — Online",
    desc: "Intensive hands-on training in SEO, Paid Ads (Meta Ads, Google Ads, TikTok Ads), Social Media Strategy, and Content Planning — bridging data-driven insights with measurable campaign execution.",
    tools: ["SEO", "Meta Ads", "Google Ads", "TikTok Ads", "Content Planning", "Ahrefs"],
  },
  {
    icon: Briefcase,
    period: "2026 — Present",
    label: "Work Experience",
    title: "IT End User Support",
    company: "PT. Indesso Aroma — Purwokerto",
    desc: "Resolved 20+ monthly IT support tickets, collaborated with the Network Team on daily network operations, performed scheduled 6-month IT device inspections, and administered an IT device borrowing portal to streamline equipment tracking.",
    tools: ["IT Support", "Network Operations", "Asset Portal", "Troubleshooting"],
  },
  {
    icon: Briefcase,
    period: "2024 — 2025",
    label: "Work Experience",
    title: "IT Support Specialist",
    company: "Damessa Family Dental Care (PT. Dian Bayu Tribuana) — Kota Bekasi",
    desc: "Managed 50+ monthly tickets with 95% SLA compliance (cutting resolution time from 4h to 1h) across 19 branches. Architected a 2,000+ item digital asset database in Notion, built an internal ticketing system (80% migration from WhatsApp, +75% coordination efficiency), and managed Google Workspace, VPS, WordPress, and corporate social media assets.",
    tools: ["Notion", "Google Workspace", "WordPress", "VPS", "Ticketing System", "CRM"],
  },
];

export const Experience = () => {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-background border-t-2 border-border"
    >
      <div className="container mx-auto px-6 py-24 md:py-32 relative z-10">
        {/* ─── Header ─── */}
        <div className="mb-20">
          <p className="text-sm font-bold text-muted-foreground uppercase tracking-[0.25em] mb-4">
            Career Journey
          </p>
          <h2
            className="font-serif font-black text-foreground leading-[1.08] tracking-[-0.03em] mb-4"
            style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.5rem)" }}
          >
            Experience that{" "}
            <em className="font-serif text-primary italic">speaks volumes.</em>
          </h2>
          <p className="text-base text-muted-foreground max-w-xl leading-relaxed">
            A timeline of my professional journey — from IT systems & operations
            to hands-on digital marketing execution and growth strategy.
          </p>
        </div>

        {/* ─── Timeline ─── */}
        <div className="relative">
          {/* Center vertical line — visible on lg+ */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-border" />

          <div className="flex flex-col gap-16 lg:gap-24">
            {experiences.map((exp, idx) => {
              const isLeft = idx % 2 === 0;

              return (
                <div
                  key={idx}
                  className="relative grid lg:grid-cols-2 gap-8 lg:gap-16 items-center"
                >
                  {/* Timeline dot — center on lg */}
                  <div className="hidden lg:flex absolute left-1/2 top-8 -translate-x-1/2 z-20">
                    <div className="w-4 h-4 rounded-full bg-primary border-[3px] border-border shadow-[0_0_0_4px_var(--color-background)]" />
                  </div>

                  {/* Card — alternates position */}
                  <div
                    className={`${isLeft ? "lg:col-start-1" : "lg:col-start-2"
                      } lg:row-start-1`}
                  >
                    <div className="neo-card bg-card p-8 flex flex-col gap-5 hover:bg-secondary/10 transition-colors duration-200">
                      {/* Label badge */}
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/15 border-2 border-border rounded-full text-xs font-black text-foreground">
                          <exp.icon size={14} strokeWidth={2.5} />
                          {exp.label}
                        </span>
                      </div>

                      {/* Period */}
                      <p className="text-sm font-bold text-primary tracking-wide">
                        {exp.period}
                      </p>

                      {/* Title & Company */}
                      <div>
                        <h3 className="text-xl font-black text-foreground leading-tight">
                          {exp.title}
                        </h3>
                        <p className="text-sm font-medium text-muted-foreground mt-1">
                          {exp.company}
                        </p>
                      </div>

                      {/* Description */}
                      <p className="text-[0.95rem] leading-[1.8] text-foreground/65">
                        {exp.desc}
                      </p>

                      {/* Tools */}
                      <div className="flex flex-wrap gap-2 mt-1">
                        {exp.tools.map((tool) => (
                          <span
                            key={tool}
                            className="px-3 py-1 bg-background border-2 border-border rounded-full text-xs font-bold text-foreground hover:bg-highlight hover:-translate-y-0.5 hover:shadow-[0_2px_0px_var(--color-border)] cursor-default transition-all"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Empty spacer for the other side on lg */}
                  <div
                    className={`hidden lg:block ${isLeft ? "lg:col-start-2" : "lg:col-start-1"
                      } lg:row-start-1`}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};