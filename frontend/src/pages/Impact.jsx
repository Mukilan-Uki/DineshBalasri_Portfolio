import { useState } from "react";
import { useNavigate } from "react-router-dom";

const milestones = [
  {
    year: "[ 2018: GENESIS ]",
    title: "First Expedition",
    desc: "Launch of the 'Silent Horizon' project in the High Arctic. 6 months documenting glacier retreat through long-exposure archival photography.",
    tags: ["ARCTIC", "RESEARCH"],
    imgSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB7TIwK9ZAPfF94DNpfWBX8VA2z8QFir62hzKW5iKU1QUmblIF9eLCSbRyybCAlS_Up6CyJXwxCCN87o9sQhqefbpb7jMZyD8pUMv8Vdcy_0kgYPeTJtk0fbgd5Zr7Ex-7Hftp5vwM_R7_Dv51fGq5EMEBPObf41LIbwUBXy0IdN3Q2xplJ97pwhrxsvPgBhycSkUZ_AhEg0m10Zj3s1YyC9xgAJeY5p0-0iauNDikphf0P4eE13HgRJbiywqYSbf5Not0rqreRMDY",
    imgAlt: "Arctic Research Project",
    reverse: true,
  },
  {
    year: "[ 2020: CINEMA ]",
    title: "The Tides Rise",
    desc: "Feature documentary premiere at Cannes. Winner of the Climate Awareness Award. Reaching a global audience of over 5 million viewers through streaming partners.",
    tags: ["AWARDS", "FILM"],
    imgSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCZQOHEYLLrmZQpAHvzk5tph0mXj_EhiPkLAqrO_7RcIXucqtfd3yWP3vTxqC1wYMP5p7aeDA9DzAQNYoyrM-NnMQ8tInEAk6SMyV2WEcDkjlhbjBRx_YLBY2qB6m0zeL0f5de2wGKnphUAEnfpfV93yrbFzZRgPkLlKxEmv2PUOyYwiY0sO4Cd4wqwZzdhOSx8hpiLkYNqtAHIPxqqUqcjoVqEyi3h4DUgQMg_QEh7RAfSmGbT-Gq2v0w8ksxQzrXAKclo6x_Vi2o",
    imgAlt: "Film Festival Release",
    reverse: false,
  },
  {
    year: "[ 2022: POLICY ]",
    title: "The Green Corridor",
    desc: "Collaboration with the Global Conservation Fund. Visual evidence from our Amazon series leads to the designation of a new 800k hectare wildlife corridor.",
    tags: ["TROPICAL", "CAMPAIGN"],
    imgSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAyvLuUyqmsFoTa3rvFF9Yw4qZlulc3B2JagSOIQ6excsgqBysiJVwiW9QHkh8AqWWbYDsjddYKvAhlfg9FqMp8t3LOlkzNq2DkZIJWjNGiUNu2__vr9Nf-zccoiUNaHWY2UbXYNQJ-PodBkfOdZGYagTCe9X_7ImlhBg2Yl0GHpGajUe2Zu0bBD-fC5JUc78hTfMS4lWi2GySIqpf4wCQKyqaoEzrvnHBtff09pzds6qhpBhLMFPMVce03srrhskQHk7L-Qjj36kI",
    imgAlt: "Conservation Campaign",
    reverse: true,
  },
];

export default function Impact() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  const handleViewArchive = () => {
    navigate("/archive");
  };

  const handleCollaborateClick = () => {
    setMessage(
      "Thanks for your interest in collaborating. I'll share details shortly.",
    );
  };

  const handleInsightsClick = () => {
    navigate("/journal");
  };

  const handleFooterLink = (label, to) => {
    if (to) navigate(to);
    else setMessage(`${label} is currently under development.`);
  };

  return (
    <div
      className="bg-background text-on-surface selection:bg-secondary selection:text-on-secondary"
      style={{
        backgroundImage:
          "radial-gradient(circle at 2px 2px, rgba(255, 255, 255, 0.03) 1px, transparent 0)",
        backgroundSize: "40px 40px",
      }}
    >
      <div className="film-grain"></div>
      <main className="pt-24 md:pt-32">
        {/* Hero Section */}
        <header className="px-4 md:px-margin-desktop max-w-container-max mx-auto mb-12 md:mb-section-gap">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-secondary/10 pb-8 md:pb-12">
            <div className="max-w-2xl">
              <span className="font-label-caps text-[10px] md:text-label-caps text-secondary mb-3 md:mb-4 block tracking-[0.3em] uppercase">
                [ IMPACT HIGHLIGHTS 2024 ]
              </span>
              <h1 className="font-display-lg text-[36px] md:text-display-lg-mobile lg:text-display-lg text-on-surface leading-none italic">
                A Legacy of Resilience.
              </h1>
            </div>
            <p className="font-body-lg text-[14px] md:text-body-lg text-on-surface-variant max-w-md pb-0 md:pb-2">
              Documenting the shifting interface between human civilization and
              the natural world. My impact is measured in the hearts changed
              and ecosystems protected.
            </p>
          </div>
        </header>

        {/* Stats Grid */}
        <section className="px-4 md:px-margin-desktop max-w-container-max mx-auto mb-12 md:mb-section-gap">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-gutter">
            <div className="md:col-span-8 bg-surface-container-low p-6 md:p-12 border border-secondary/5 relative overflow-hidden">
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <span className="font-label-caps text-[10px] md:text-label-caps text-secondary mb-2 block">
                    CONSERVATION FOOTPRINT
                  </span>
                  <div className="font-display-lg text-[52px] md:text-display-lg leading-none">
                    1.2M
                  </div>
                  <div className="font-body-md text-[14px] md:text-body-md text-on-surface-variant mt-2">
                    Hectares of protected boreal forest influenced by my
                    research and storytelling.
                  </div>
                </div>
                <div className="mt-8 md:mt-20 border-t border-secondary/20 pt-5 md:pt-8">
                  <button
                    type="button"
                    onClick={handleViewArchive}
                    className="font-label-caps text-[10px] md:text-label-caps text-on-surface hover:text-secondary flex items-center gap-2"
                  >
                    VIEW FILM ARCHIVE
                    <span className="material-symbols-outlined text-[18px]">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
              <div className="absolute right-[-10%] top-[-10%] opacity-10 blur-3xl w-96 h-96 bg-secondary/30 rounded-full"></div>
            </div>

            <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 grid-rows-1 md:grid-rows-2 gap-4 md:gap-gutter">
              <div className="bg-surface-container-high p-5 md:p-8 border border-secondary/5 flex flex-col justify-center text-center">
                <span className="font-label-caps text-[10px] text-tertiary mb-2">
                  FILM AWARDS
                </span>
                <div className="font-headline-md text-[28px] md:text-headline-md italic">
                  24
                </div>
                <div className="font-footnote text-footnote text-on-surface-variant uppercase mt-1 tracking-widest text-[11px]">
                  Global Recognitions
                </div>
              </div>
              <div className="bg-secondary-container/20 p-5 md:p-8 border border-secondary/10 flex flex-col justify-center text-center">
                <span className="font-label-caps text-[10px] text-secondary mb-2">
                  RESEARCH PARTNERS
                </span>
                <div className="font-headline-md text-[28px] md:text-headline-md italic">
                  15+
                </div>
                <div className="font-footnote text-footnote text-on-surface-variant uppercase mt-1 tracking-widest text-[11px]">
                  Academic Institutions
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The Visual Journey - Timeline */}
        <section className="mb-12 md:mb-section-gap relative">
          <div className="px-4 md:px-margin-desktop max-w-container-max mx-auto mb-8 md:mb-12">
            <h2 className="font-display-lg text-[32px] md:text-display-lg-mobile lg:text-display-lg text-on-surface text-center">
              The Visual Journey
            </h2>
            <div className="h-px w-20 md:w-32 bg-secondary mx-auto mt-4 md:mt-6"></div>
          </div>

          <div className="relative max-w-container-max mx-auto px-4 md:px-margin-desktop py-8 md:py-20">
            {/* Center Line — desktop only */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-secondary/20 hidden md:block"></div>

            {milestones.map((m, i) => (
              <div
                key={i}
                className="relative flex flex-col md:flex-row items-start md:items-center mb-12 md:mb-32 group"
              >
                {/* Mobile: stacked layout */}
                <div className="flex flex-col gap-4 w-full md:hidden">
                  <span className="font-label-caps text-[10px] text-secondary">{m.year}</span>
                  <div className="aspect-video w-full overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 bg-surface-container-highest">
                    <img
                      alt={m.imgAlt}
                      src={m.imgSrc}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="font-headline-md text-[22px] italic">{m.title}</h3>
                  <p className="font-body-md text-[14px] text-on-surface-variant">{m.desc}</p>
                  <div className="flex gap-2">
                    {m.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 border border-secondary/30 font-label-caps text-[9px] text-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Desktop: alternating layout */}
                <div
                  className={`hidden md:block md:w-1/2 mb-8 md:mb-0 ${
                    m.reverse
                      ? "pr-0 md:pr-20 text-right order-2 md:order-1"
                      : "pl-0 md:pl-20 order-2"
                  }`}
                >
                  <span className="font-label-caps text-label-caps text-secondary mb-4 block">
                    {m.year}
                  </span>
                  <h3 className="font-headline-md text-headline-md mb-4 italic">
                    {m.title}
                  </h3>
                  <p
                    className={`font-body-md text-body-md text-on-surface-variant max-w-sm ${
                      m.reverse ? "ml-auto" : ""
                    }`}
                  >
                    {m.desc}
                  </p>
                  <div
                    className={`mt-6 flex gap-2 ${m.reverse ? "justify-end" : ""}`}
                  >
                    {m.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 border border-secondary/30 font-label-caps text-[10px] text-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Center dot */}
                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-secondary bg-background z-10 hidden md:block group-hover:scale-150 transition-transform"></div>

                {/* Image side */}
                <div
                  className={`hidden md:block md:w-1/2 ${
                    m.reverse
                      ? "pl-0 md:pl-20 order-1 md:order-2"
                      : "pr-0 md:pr-20 order-1"
                  }`}
                >
                  <div className="aspect-video w-full overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 bg-surface-container-highest">
                    <img
                      alt={m.imgAlt}
                      src={m.imgSrc}
                      className="w-full h-full object-cover transform scale-105 group-hover:scale-100 transition-transform duration-1000"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Ethical Standards Banner */}
        <section className="bg-surface-container-lowest border-y border-secondary/10 py-12 md:py-32 mb-12 md:mb-section-gap">
          <div className="px-4 md:px-margin-desktop max-w-container-max mx-auto text-center">
            <span className="font-label-caps text-[10px] md:text-label-caps text-secondary mb-5 md:mb-8 block tracking-[0.5em]">
              MY PRINCIPLES
            </span>
            <h2 className="font-headline-md text-[20px] md:text-headline-md max-w-3xl mx-auto italic mb-8 md:mb-12">
              &ldquo;Integrity is the bedrock of storytelling. I document the world
              as it is, without embellishment, to spark the world as it could
              be.&rdquo;
            </h2>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16">
              {[
                { icon: "verified_user", label: "VERIFIED SCIENCE" },
                { icon: "eco", label: "ZERO-CARBON PRODUCTION" },
                { icon: "diversity_3", label: "COMMUNITY CO-AUTHORSHIP" },
              ].map((p) => (
                <div key={p.label} className="flex flex-col items-center">
                  <span className="material-symbols-outlined text-secondary text-3xl md:text-4xl mb-3 md:mb-4">
                    {p.icon}
                  </span>
                  <span className="font-label-caps text-[10px] md:text-[11px] tracking-widest text-on-surface-variant">
                    {p.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Collaborate CTA */}
        <section className="px-4 md:px-margin-desktop max-w-container-max mx-auto mb-12 md:mb-section-gap">
          <div className="relative py-10 md:py-24 px-6 md:px-24 border border-secondary/20 overflow-hidden flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="relative z-10 flex-1">
              <h2 className="font-display-lg text-[28px] md:text-headline-md text-on-surface italic mb-4 md:mb-6">
                Let&rsquo;s Work Together.
              </h2>
              <p className="font-body-lg text-[14px] md:text-body-lg text-on-surface-variant mb-6 md:mb-8">
                Support my next major expedition documenting the transition of
                coastal communities in Southeast Asia. 100% of contributions
                fund field research and film production.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                <button
                  type="button"
                  onClick={handleCollaborateClick}
                  className="w-full sm:w-auto bg-secondary text-on-secondary px-6 md:px-10 py-3 md:py-4 font-label-caps text-[11px] md:text-label-caps hover:bg-on-surface hover:text-surface transition-colors"
                >
                  WORK WITH ME
                </button>
                <button
                  type="button"
                  onClick={handleInsightsClick}
                  className="w-full sm:w-auto border border-secondary px-6 md:px-10 py-3 md:py-4 font-label-caps text-[11px] md:text-label-caps hover:bg-secondary/10 transition-colors"
                >
                  READ MY INSIGHTS
                </button>
              </div>
              {message && (
                <p className="mt-4 text-footnote text-secondary max-w-xl">
                  {message}
                </p>
              )}
            </div>
            <div className="w-full md:flex-1 md:max-w-sm aspect-[3/2] md:aspect-[3/4] overflow-hidden grayscale opacity-40">
              <img
                alt="Research collaboration"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTBxIMwB43oDKvmTb_jfnDmzjLqLHoVcWJX3_z9RHTGDu8sfLiLHb3g-hOIynmuMUrx-SUhLi6-ehnNVloCfMfpvee00sQThpHzJtU125qE9TKdGraceXGRyBkP5czb281BLvX41t12nwoWwNlKf02-vQeA_frqz9F3cw2VL2JBscXSYsdLCHVCeH23mJrauYssjWBbc-xAYET7hCbj1HZWCEI6lBGDD1LN9uSwhjJlGA3DOmPYxKoyQkmNJ6xrNjPp7m6GCu01YE"
              />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full bg-surface-container-lowest border-t border-secondary/20">
        <div className="flex flex-col items-center justify-center py-10 md:py-20 px-6 md:px-margin-desktop space-y-5 md:space-y-8 max-w-container-max mx-auto">
          <div className="font-label-caps text-[11px] md:text-label-caps text-on-surface tracking-[0.4em]">
            DINESH BALASRI
          </div>
          <div className="flex flex-wrap justify-center gap-x-6 md:gap-x-12 gap-y-3">
            {[
              { label: "Films", to: "/" },
              { label: "Insights", to: "/journal" },
              { label: "Impact", to: "/impact" },
              { label: "Archive", to: "/archive" },
            ].map(({ label, to }) => (
              <button
                key={label}
                type="button"
                onClick={() => handleFooterLink(label, to)}
                className="font-footnote text-[12px] text-on-surface-variant hover:text-primary transition-colors"
              >
                {label}
              </button>
            ))}
          </div>
          <div className="h-px w-16 md:w-24 bg-secondary/30"></div>
          <p className="font-footnote text-[12px] text-secondary text-center max-w-md opacity-60">
            &copy; 2024 Dinesh Balasri. Filmmaker &amp; Environmental Researcher. All
            rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
