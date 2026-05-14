import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import FilmCard from "../components/FilmCard";

const films = [
  {
    tag: "[ ARCHIVAL PIECE ]",
    title: "Sagavaram",
    badges: ["8 AWARDS", "+4.2M IMPACT"],
    actions: [
      { icon: "play_circle", label: "WATCH TRAILER" },
      { icon: "photo_library", label: "EXPLORE BTS" },
    ],
    description:
      "Exploring the intersections of biological longevity and indigenous knowledge in the heart of the Western Ghats.",
    imgSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDzRtPjMhSHUOfLrnc4es_AS3IsLmjbR5a6NujnyIeEtJ3ROpU3TPFP1zzgTnKAMIu_84jTqV_B5m9-nLUsljhtq-P3h1bgS6x8MRqEHAQO9cTTje5O2v9d2b-it_xpx0VW3-5HSek7f_NYteKmeTXg71UzEwA5YhBvVCLd8iPowfYKdap4yzeSL4KZlobMQgHHltiYjnchPcoQ-i_g6fP889rQM_yZqAVOr0eZ6ZRCe_CAAz-j0qdS0AJ6eqXbTH2Cgc1JcGgO7tA",
  },
  {
    tag: "[ RESEARCH EXPEDITION ]",
    title: "Marine Documentaries",
    badges: ["3 SEASONS", "OCEAN ALLY"],
    actions: [
      { icon: "play_circle", label: "WATCH TRAILER" },
      { icon: "analytics", label: "DATA LOGS" },
    ],
    description:
      "A multi-year study of oceanic shifts, documenting the resilient adaptation of coastal ecosystems across the globe.",
    imgSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDdYvjdVCbz7mHe-HgU_AV9xxY3AP79rjWVSTTZDqo1Zk83Kwm5kOF9pXc75D2T9IQnMSVWTFNZwc0yrWZfjWt8tp_u0c4e6WeGTLS_YMx4iK5V2iDY8mnH5jjipEUMmrCXkMODuF3ImGKbuCu3PjIcO0bTuoerY65ZgjRrqV42M1kHYjLH7vG0vrByRxKqNejNaQVCmBXC7zzy5C5obJVlkXux28TZzpTrWcUXBGVAu4vMCNHDlZcjggE_f6G9Gj_BdnR-Aa4eN90",
  },
  {
    tag: "[ GLOBAL ANALYSIS ]",
    title: "Climate Resilience Stories",
    badges: ["UNEP PARTNER", "GLOBAL TOUR"],
    actions: [
      { icon: "play_circle", label: "WATCH TRAILER" },
      { icon: "public", label: "MAP IMPACT" },
    ],
    description:
      "Human-centric narratives highlighting community-led solutions to environmental crises from the Arctic to the Sahara.",
    imgSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB0lWu7Om9VArYfbpAqLFVplNvgrWXCfDfFgAtAFmXz-y-RHEKezPFFCivis9m98tqMnNiSdwpkBioD981tiU2BKIQfqxEwqyjARzKDWttIF2Dbycnr3eVRLmhXP28C8io1A4Rmpwcv4_XfuoE12ay4RfKn0qIzKOh5tB9oWGwoStMTCMbJOh4U5jg2ybbTbXEkkkua90twoUzGkzwKZVThet7_SE5ab-UR9ouytYG4Dz6OLBSwOPgjLgHlP7BdtlWESIV3Xte-ApI",
  },
  {
    tag: "[ NEW RELEASE ]",
    title: "Arid Adaptation",
    badges: [],
    actions: [{ icon: "play_circle", label: "WATCH TRAILER" }],
    description:
      "Mapping the future of sustainable architecture in extreme thermal environments.",
    imgSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBsmzb3NM_G2gBu7RUeTjCq9UMMAr6tad8uLL7i9hw_m0nah1GNxgDsHB3Ct5njj6fyBhiqdB4ju3jdTH1DL2_ivPmWzo_E5u0GAg1t4bhw4-60WueXpVs8ienf0J616gsxXQPHsFqNRW_YJ-sNZXvTvbsBZoq2VnhUTrwlruKiitKkVFeT2NbU_YP0IpgSAnjqmsUA5oTvVZZqiIlwflRON3tp2diHnPB1nEqax6Jn4Fgq7idqOvqwmvO9dWdBxaZgZEzqmmYZYrg",
  },
];

export default function Films() {
  const reelRef = useRef(null);
  const navigate = useNavigate();

  const scrollReel = (direction) => {
    const element = reelRef.current;
    if (!element) return;
    const scrollAmount = element.clientWidth * 0.85;
    element.scrollBy({ left: direction * scrollAmount, behavior: "smooth" });
  };

  const handleFilmAction = (title, actionLabel) => {
    window.alert(`Selected "${actionLabel}" for ${title}.`);
  };

  const handleViewArchive = () => {
    navigate("/archive");
  };

  const handleViewImpact = () => {
    navigate("/impact");
  };

  const handleCollaborate = () => {
    window.alert(
      "Thank you for your interest. Collaboration details are coming soon.",
    );
  };

  return (
    <main className="pt-24 md:pt-32 text-white">
      {/* Hero Section */}
      <section className="px-4 md:px-margin-desktop mb-16 md:mb-section-gap max-w-container-max mx-auto">
        <div className="grid grid-cols-12 gap-gutter items-end">
          <div className="col-span-12 md:col-span-8">
            <span className="font-label-caps text-[10px] md:text-label-caps text-secondary block mb-3 md:mb-4 tracking-widest">
              [ FILMMAKER PORTFOLIO ]
            </span>
            <h1 className="font-display-lg text-[36px] md:text-display-lg-mobile lg:text-display-lg mb-5 md:mb-8 leading-none">
              Dinesh Balasri
              <br />
              <span className="text-on-surface-variant">
                Filmmaker &amp; Environmental Researcher
              </span>
            </h1>
            <p className="font-body-lg text-[15px] md:text-body-lg text-on-surface-variant max-w-2xl mb-4 md:mb-6 leading-relaxed">
              Bridging science and storytelling, I create films and digital
              content that spotlight environmental challenges and social issues.
              My work blends rigorous research with compelling narratives,
              making complex topics accessible and inspiring action.
            </p>
            <p className="font-body-lg text-[15px] md:text-body-lg text-on-surface-variant max-w-2xl leading-relaxed hidden md:block">
              With a background in Biological Sciences and hands-on experience
              in environmental research, I&apos;ve collaborated on projects that
              explore climate resilience, conservation, and community
              empowerment. From award-winning films like Sagavaram to impactful
              documentaries on marine ecosystems, I use visual media to amplify
              important environmental stories.
            </p>
          </div>
          <div className="col-span-12 md:col-span-4 flex flex-col md:items-end pb-2 space-y-4 md:space-y-6 mt-6 md:mt-0">
            <div className="w-full max-w-[240px] md:max-w-[320px] overflow-hidden rounded-2xl md:rounded-3xl border border-secondary/20">
              <img
                src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=700&q=80"
                alt="Portrait of Dinesh Balasri"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex items-center flex-wrap gap-2 md:gap-0 md:space-x-4 border-l border-secondary/20 pl-4 md:pl-8">
              <span className="font-label-caps text-[10px] md:text-label-caps text-on-surface-variant">
                Filmmaker
              </span>
              <span className="w-1 h-1 bg-secondary rounded-full mx-1 hidden md:block"></span>
              <span className="font-label-caps text-[10px] md:text-label-caps text-on-surface-variant">
                Researcher
              </span>
              <span className="w-1 h-1 bg-secondary rounded-full mx-1 hidden md:block"></span>
              <span className="font-label-caps text-[10px] md:text-label-caps text-on-surface-variant">
                Visual Storyteller
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Films */}
      <section className="mb-16 md:mb-section-gap overflow-hidden">
        <div className="px-4 md:px-margin-desktop mb-6 md:mb-12 flex justify-between items-end max-w-container-max mx-auto">
          <div>
            <h2 className="font-headline-md text-[24px] md:text-headline-md">
              Documentary Series
            </h2>
            <div className="h-0.5 w-16 md:w-24 bg-secondary mt-2"></div>
          </div>
          <div className="flex space-x-3 md:space-x-4">
            <button
              type="button"
              onClick={() => scrollReel(-1)}
              className="w-9 h-9 md:w-12 md:h-12 rounded-full border border-secondary/20 flex items-center justify-center text-on-surface hover:border-secondary transition-colors"
              aria-label="Scroll series left"
            >
              <span className="material-symbols-outlined text-[18px] md:text-[24px]">chevron_left</span>
            </button>
            <button
              type="button"
              onClick={() => scrollReel(1)}
              className="w-9 h-9 md:w-12 md:h-12 rounded-full border border-secondary/20 flex items-center justify-center text-on-surface hover:border-secondary transition-colors"
              aria-label="Scroll series right"
            >
              <span className="material-symbols-outlined text-[18px] md:text-[24px]">chevron_right</span>
            </button>
          </div>
        </div>
        <div
          ref={reelRef}
          className="flex space-x-4 md:space-x-8 overflow-x-auto px-4 md:px-margin-desktop hide-scrollbar pb-8 md:pb-12"
        >
          {films.map((film, i) => (
            <div key={i} className="flex-none w-[80vw] md:w-[450px]">
              <FilmCard
                {...film}
                actions={film.actions.map((action) => ({
                  ...action,
                  onClick: () => handleFilmAction(film.title, action.label),
                }))}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Bento Grid: Global Impact Metrics */}
      <section className="px-4 md:px-margin-desktop mb-16 md:mb-section-gap max-w-container-max mx-auto">
        <h2 className="font-headline-md text-[24px] md:text-headline-md mb-6 md:mb-12 text-center">
          Global Impact Metrics
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-gutter">
          {/* Large card */}
          <div className="md:col-span-2 md:row-span-2 bg-surface-container-low border border-secondary/10 p-6 md:p-12 flex flex-col justify-between relative group overflow-hidden min-h-[220px] md:min-h-[300px]">
            <div className="absolute top-0 right-0 p-4 md:p-8 opacity-10 group-hover:opacity-30 transition-opacity">
              <span
                className="material-symbols-outlined text-[60px] md:text-[120px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                public
              </span>
            </div>
            <div>
              <span className="font-label-caps text-[10px] md:text-label-caps text-secondary tracking-[0.3em]">
                [ CONSERVATION REACH ]
              </span>
              <h3 className="font-display-lg text-[52px] md:text-[96px] leading-tight mt-3 md:mt-6">
                12.8M
              </h3>
              <p className="font-body-lg text-[14px] md:text-body-lg text-on-surface-variant mt-2 md:mt-4 max-w-sm">
                Hectares of forest protected through documented evidence and
                local policy shifts instigated by Dinesh Balasri&apos;s films.
              </p>
            </div>
            <button
              type="button"
              onClick={handleViewArchive}
              className="flex items-center space-x-3 mt-6 group/btn"
            >
              <span className="font-label-caps text-[10px] md:text-label-caps border-b border-secondary pb-1 group-hover/btn:text-secondary transition-colors">
                VIEW FILM ARCHIVE
              </span>
              <span className="material-symbols-outlined text-sm">
                arrow_forward
              </span>
            </button>
          </div>

          {/* Awards */}
          <div className="md:col-span-2 bg-surface-container-highest/30 border border-secondary/10 p-5 md:p-8 flex items-center justify-between">
            <div>
              <span className="font-label-caps text-[10px] text-secondary">
                [ FILM AWARDS ]
              </span>
              <div className="flex items-center space-x-4 md:space-x-6 mt-3 md:mt-4">
                {[
                  { count: "24", label: "GRAND JURY" },
                  { count: "12", label: "BAFTA NOM." },
                  { count: "08", label: "SUNDANCE" },
                ].map((item, i, arr) => (
                  <div key={i} className="flex items-center space-x-4 md:space-x-6">
                    <div className="text-center">
                      <div className="text-[18px] md:text-title-sm font-bold">
                        {item.count}
                      </div>
                      <div className="font-label-caps text-[9px] md:text-[10px] text-on-surface-variant">
                        {item.label}
                      </div>
                    </div>
                    {i < arr.length - 1 && (
                      <div className="h-6 md:h-8 w-[1px] bg-secondary/20"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <span className="material-symbols-outlined text-2xl md:text-4xl text-secondary/40">
              emoji_events
            </span>
          </div>

          {/* Species */}
          <div className="md:col-span-1 bg-surface-container-low border border-secondary/10 p-5 md:p-8 flex flex-col justify-center">
            <span className="font-label-caps text-[10px] text-secondary">
              [ SPECIES PROTECTED ]
            </span>
            <h4 className="text-[28px] md:text-headline-md font-bold text-on-surface mt-2">
              114
            </h4>
            <p className="text-footnote font-footnote text-on-surface-variant mt-2">
              Critically endangered species under active protection.
            </p>
          </div>

          {/* Community Fund */}
          <div className="md:col-span-1 bg-secondary text-on-secondary p-5 md:p-8 flex flex-col justify-center">
            <span className="font-label-caps text-[10px] text-on-secondary/70">
              [ COMMUNITY FUND ]
            </span>
            <h4 className="text-[28px] md:text-headline-md font-bold text-on-secondary mt-2">
              $2.4M
            </h4>
            <p className="text-footnote font-footnote text-on-secondary/70 mt-2">
              Direct funding to indigenous guardians.
            </p>
          </div>
        </div>
      </section>

      {/* Ethical Standards CTA */}
      <section className="px-4 md:px-margin-desktop py-12 md:py-section-gap bg-surface-container-lowest text-center">
        <div className="max-w-3xl mx-auto">
          <span className="material-symbols-outlined text-secondary text-3xl md:text-5xl mb-4 md:mb-8 block">
            verified_user
          </span>
          <h2 className="font-headline-md text-[22px] md:text-headline-md mb-4 md:mb-6 italic">
            &ldquo;Integrity is the only lens I use.&rdquo;
          </h2>
          <p className="font-body-lg text-[14px] md:text-body-lg text-on-surface-variant mb-8 md:mb-12">
            My filming process adheres to the highest ethical standards,
            ensuring zero footprint on fragile ecosystems and full transparency
            with the communities I document.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-0 md:space-x-8">
            <button
              type="button"
              onClick={handleViewImpact}
              className="w-full sm:w-auto font-label-caps text-[11px] md:text-label-caps border border-secondary px-8 md:px-10 py-3 md:py-4 hover:bg-secondary/10 transition-colors"
            >
              MY VALUES
            </button>
            <button
              type="button"
              onClick={handleCollaborate}
              className="w-full sm:w-auto font-label-caps text-[11px] md:text-label-caps underline hover:text-secondary transition-colors"
            >
              COLLABORATE WITH ME
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
