import { Target, BarChart3, Layers, Sparkles } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Paid Ads & SEO",
    desc: "Building high-intent acquisition funnels across Meta Ads, Google Ads, TikTok Ads Manager, and SEO optimization.",
  },
  {
    icon: BarChart3,
    title: "Data-Driven Growth",
    desc: "Combining an IT & Data background with Ahrefs, Social Blade, and CRM tracking to optimize campaign ROI.",
  },
  {
    icon: Layers,
    title: "Web & Digital Touchpoints",
    desc: "Designing and building high-converting websites and SaaS dashboards with Figma, WordPress, Next.js, and TypeScript.",
  },
  {
    icon: Sparkles,
    title: "Content & Lead Ops",
    desc: "Planning social media strategies, creating promotional visuals, and managing digital leads from first chat to conversion.",
  },
];

export const About = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-background border-t-2 border-border"
    >
      <div className="container mx-auto px-6 py-24 md:py-32 relative z-10">
        {/* ─── Top label ─── */}
        <p className="text-sm font-bold text-muted-foreground uppercase tracking-[0.25em] mb-16">
          About Me
        </p>

        {/* ─── Main Grid: Left text / Right cards ─── */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-start">

          {/* ════ LEFT COLUMN ════ */}
          <div className="flex flex-col gap-10">
            {/* Big italic serif heading */}
            <h2
              className="font-serif font-black text-foreground leading-[1.08] tracking-[-0.03em]"
              style={{ fontSize: "clamp(2.4rem, 4.5vw, 3.8rem)" }}
            >
              Turning digital systems into{" "}
              <em className="font-serif text-primary italic">
                measurable brand
              </em>
              <br />
              growth.
            </h2>

            {/* Lead intro — slightly larger, sets the tone */}
            <p className="text-[1.15rem] leading-[1.85] font-sans text-foreground/80">
              Hi, I&apos;m <span className="font-black text-foreground">Nuryasin (XINN)</span> — a Digital Marketing
              enthusiast with an IT & Data background. I combine technical skills in web development
              and data management with hands-on marketing execution, currently expanding my expertise
              through the <span className="font-bold text-foreground">Career Accelerator Bootcamp at Tempat Belajar</span>.
            </p>

            {/* Expertise block — with accent border for visual break */}
            <div className="pl-5 border-l-[3px] border-primary">
              <p className="text-[0.98rem] leading-[1.9] font-sans text-foreground/65">
                My toolkit spans{" "}
                <span className="font-bold text-foreground/85">SEO, Meta Ads, Google Ads, & TikTok Ads</span>, alongside{" "}
                <span className="font-bold text-foreground/85">Ahrefs, CRM, & Notion</span> — backed by
                hands-on web skills in{" "}
                <span className="font-bold text-foreground/85">Figma, WordPress, & Next.js</span> to build
                credible digital touchpoints that convert.
              </p>
            </div>

            {/* Closing — lighter, shorter */}
            <p className="text-[0.95rem] leading-[1.9] font-sans text-foreground/55">
              When I&apos;m not optimizing campaigns or planning content, you&apos;ll find me
              designing landing pages, refining lead funnels, or exploring new growth
              strategies.
            </p>

            {/* Quote card */}
            <div className="neo-card bg-secondary p-6">
              <p className="text-[1rem] leading-[1.8] font-serif italic text-foreground">
                &ldquo;Great marketing isn&apos;t guesswork — it&apos;s the intersection of sharp
                creative storytelling, reliable digital systems, and data-driven
                execution.&rdquo;
              </p>
            </div>
          </div>

          {/* ════ RIGHT COLUMN — 2×2 Value Cards ════ */}
          <div className="grid grid-cols-2 gap-4">
            {values.map((item, idx) => (
              <div
                key={idx}
                className="neo-card bg-card p-6 flex flex-col gap-4 hover:bg-secondary/20 hover:-translate-y-1 transition-all duration-200 cursor-default"
              >
                {/* Icon */}
                <div className="p-2.5 bg-background border-2 border-border rounded-lg shadow-[2px_2px_0px_var(--color-border)] w-fit">
                  <item.icon size={22} strokeWidth={2} className="text-foreground" />
                </div>

                {/* Title */}
                <h3 className="text-base font-black text-foreground">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};