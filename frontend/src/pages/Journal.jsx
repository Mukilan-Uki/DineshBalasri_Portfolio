import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const sideNavLinks = [
  { icon: "home", label: "Films", to: "/" },
  { icon: "movie", label: "Archive", to: "/archive" },
  { icon: "menu_book", label: "Insights", to: "/journal" },
  { icon: "public", label: "Impact", to: "/impact" },
];

export default function Journal() {
  const { pathname } = useLocation();
  const [message, setMessage] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const handleCollaborate = () => {
    setMessage(
      "Thanks for your interest! I'll update you when collaboration opens.",
    );
  };

  const handleActionClick = (label) => {
    setMessage(`${label} is coming soon.`);
  };

  return (
    <div className="bg-background text-on-surface selection:bg-secondary/30">
      <div className="film-grain"></div>

      {/* Desktop Side Navigation */}
      <aside className="fixed left-0 top-0 h-full w-56 lg:w-64 z-40 border-r border-secondary/10 bg-surface-container-low hidden lg:flex flex-col py-8 pt-28">
        <div className="px-6 lg:px-8 mb-8 lg:mb-12">
          <h2 className="font-headline-md text-[20px] lg:text-[24px] text-on-surface">
            Dinesh Balasri
          </h2>
          <p className="font-label-caps text-[9px] lg:text-[10px] text-on-surface-variant mt-2 uppercase tracking-widest">
            Filmmaker. Researcher. Storyteller.
          </p>
        </div>
        <nav className="flex-grow">
          <ul className="space-y-1">
            {sideNavLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  className={`flex items-center px-6 lg:px-8 py-3 font-label-caps text-[10px] lg:text-label-caps transition-colors ${
                    pathname === link.to
                      ? "text-primary font-bold border-r-2 border-primary translate-x-1 duration-200"
                      : "text-on-surface-variant hover:bg-surface-container-highest"
                  }`}
                >
                  <span className="material-symbols-outlined mr-3 lg:mr-4 text-[18px] lg:text-[20px]">
                    {link.icon}
                  </span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="px-6 lg:px-8 mt-auto">
          <button
            type="button"
            onClick={handleCollaborate}
            className="w-full font-label-caps text-[9px] lg:text-[10px] py-3 lg:py-4 bg-secondary-container text-secondary-fixed tracking-widest uppercase hover:bg-secondary-container/80 transition-colors"
          >
            Work with Me
          </button>
          {message && (
            <p className="mt-3 text-[10px] text-secondary text-justify leading-snug">
              {message}
            </p>
          )}
        </div>
      </aside>

      {/* Mobile Bottom Nav Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-surface-container-low border-t border-secondary/10 flex lg:hidden">
        {sideNavLinks.map((link) => (
          <Link
            key={link.label}
            to={link.to}
            className={`flex-1 flex flex-col items-center justify-center py-3 gap-1 font-label-caps text-[9px] transition-colors ${
              pathname === link.to
                ? "text-secondary"
                : "text-on-surface-variant"
            }`}
          >
            <span className="material-symbols-outlined text-[20px]">
              {link.icon}
            </span>
            {link.label}
          </Link>
        ))}
      </nav>

      <main className="lg:pl-56 xl:pl-64 pt-20 md:pt-28 px-4 md:px-8 lg:px-margin-desktop max-w-container-max mx-auto pb-24 lg:pb-section-gap">
        {/* Hero Header */}
        <header className="mb-8 md:mb-section-gap text-center md:text-left relative">
          <p className="font-label-caps text-[10px] md:text-label-caps text-secondary mb-3 md:mb-4">
            [ RESEARCH INSIGHTS ]
          </p>
          <h1 className="font-display-lg text-[30px] md:text-display-lg-mobile leading-tight mb-4 md:mb-6">
            Field Notes: The Silenced Permafrost
          </h1>
          <p className="font-body-lg text-[14px] md:text-body-lg max-w-2xl text-on-surface-variant">
            Observations and insights from a climate-focused Arctic research
            expedition. Stories that connect data, community, and visual
            narrative.
          </p>
        </header>

        {/* Journal Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start">
          {/* Photo with Tape */}
          <div className="md:col-span-7 group">
            <div className="bg-secondary p-3 md:p-6 shadow-2xl hover:-rotate-1 transition-transform duration-500">
              <div className="relative mb-4 md:mb-6">
                <div className="absolute -top-6 md:-top-10 left-1/2 -translate-x-1/2 w-20 md:w-32 h-5 md:h-8 bg-on-background/20 backdrop-blur-sm -rotate-2 z-10"></div>
                <img
                  className="w-full aspect-[16/10] object-cover grayscale-[0.3] brightness-90"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzkRZ8MF9InWCKppz2v7sqtAP_5rZC0gMkmqFn_D_GR5fucK5gOCY0XqSZaKr1l-qy3kvbcRFynfdqlzzU3a8t4bSjvtKJpNQVhOVUlfVrp8b3nJ6i0qDIN05oevY7FLNNIS1vLvUF0y7RWku60k8e51M18514Js5A4QyIwDg4yi6tBcO9afjnH0OFTFBFXM7_4aQFgaSh_VmaZ_9ZJdtuC0imqpUVqN9UKs9gmqFva_8XsSpGCq-iVJXH77CeXbsYS1pN4GZIfCA"
                  alt="Arctic permafrost"
                />
              </div>
              <div className="flex justify-between items-start border-t border-secondary-container/20 pt-3 md:pt-4">
                <div>
                  <p className="font-handwritten text-base md:text-xl text-secondary-container/80 italic">
                    70.12° N, 148.45° W
                  </p>
                  <p className="font-label-caps text-[9px] md:text-[10px] text-secondary-container mt-1 uppercase">
                    Sub-surface Thaw Pattern #042
                  </p>
                </div>
                <span className="material-symbols-outlined text-secondary-container text-[18px] md:text-[24px]">
                  photo_camera
                </span>
              </div>
            </div>
          </div>

          {/* Sketch Card */}
          <div className="md:col-span-5">
            <div className="bg-secondary-fixed p-5 md:p-8 border border-secondary/50 shadow-lg relative overflow-hidden paper-texture">
              <div className="absolute top-0 right-0 w-12 md:w-16 h-12 md:h-16 bg-on-background/10 -rotate-45 translate-x-6 md:translate-x-8 -translate-y-6 md:-translate-y-8"></div>
              <p className="font-label-caps text-[9px] md:text-label-caps text-secondary-container mb-4 md:mb-8">
                [ SKETCHBOOK_ENTRY ]
              </p>
              <div className="mb-6 md:mb-10 flex justify-center">
                <img
                  className="w-full max-w-[200px] md:max-w-[300px] mix-blend-multiply opacity-80"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVkggMz_zU9jBLVP7NlZc-PNFunrJZr9AvJuLUPAFBIK5zL65Lx172WnHaDj3lA8qLpe54CzfOuNBXQI9aKzSA5-b3zT2pSGKFmNVJR9h-jCrBHDv2xZV3v3tc8gB6yHFKrxpCKbDdIj7CYiv1aQHJam2DXnwN0QYVdPCbx-kRF5_qHvYwMvRSb-TOGeQ2lGBVuIcR6UHWV3iIqo12D-Wd5KNMNAJluJ7myQHlGyvAY08lJGCKN5TdKub1z123rxAVkpObUjtLy7k"
                  alt="Arctic fox sketch"
                />
              </div>
              <p className="font-handwritten text-lg md:text-2xl text-secondary-container leading-tight mb-4 italic">
                The fox moved like smoke over the ice. Fur already transitioning
                to summer-mottled phase. 3 weeks early.
              </p>
              <div className="h-px bg-secondary-container/20 w-full mb-3 md:mb-4"></div>
              <div className="flex justify-between items-center text-secondary-container">
                <p className="font-label-caps text-[9px] md:text-[10px]">Observation 14B</p>
                <p className="font-label-caps text-[9px] md:text-[10px]">April 12, 2024</p>
              </div>
            </div>
          </div>

          {/* Data Entry + Polaroid */}
          <div className="md:col-span-4 space-y-4 md:space-y-8">
            <div className="bg-surface-container p-5 md:p-6 border-l-2 border-primary">
              <div className="flex items-center mb-3 md:mb-4 text-primary">
                <span className="material-symbols-outlined text-sm mr-2">
                  thermostat
                </span>
                <p className="font-label-caps text-[9px] md:text-[10px] tracking-widest uppercase">
                  Atmospheric Readings
                </p>
              </div>
              <div className="space-y-3 md:space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-footnote text-[12px] text-on-surface-variant">
                    Base Temp
                  </span>
                  <span className="font-label-caps text-[11px] text-on-surface">
                    -14.2°C
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-footnote text-[12px] text-on-surface-variant">
                    Methane Release
                  </span>
                  <span className="font-label-caps text-[11px] text-error">+4.2% YoY</span>
                </div>
              </div>
              <div className="mt-4 md:mt-6">
                <div className="w-full h-[2px] bg-surface-container-highest overflow-hidden">
                  <div className="w-3/4 h-full bg-secondary"></div>
                </div>
                <p className="font-handwritten text-base md:text-lg text-secondary-fixed-dim mt-2 italic">
                  Critical threshold exceeded near sector 7.
                </p>
              </div>
            </div>

            {/* Polaroid */}
            <div className="bg-secondary p-2 md:p-3 pb-6 md:pb-8 shadow-md rotate-2 hover:rotate-0 transition-all duration-300">
              <img
                className="w-full aspect-square object-cover mb-3 md:mb-4 grayscale-[0.2]"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB11RtQErRWBIpggF2waME8Gb5XWlj532q2aoRPLiNLFOmMGdPAt7zAVeHa3wd68LMT4DOtNF_rIvNCsl5cqXBXJPjh55pF0vvgZP9YNT7Ohg_MbOSdMY8wni5kQT2dFapBzYo_zOgOydoX04isCbOr4280EHooKsnlQuvexHIJzpusE6OzFI8a7RCqHl0w-4tWt7yWVWexhI9s1a4ccWXcIpTzFe7Yup-rcTQh_Iau5QLMdV7o--keOCa3kyIPyB8gHYNMkT4TnGw"
                alt="Lichen specimen"
              />
              <p className="font-handwritten text-base md:text-lg text-secondary-container/90 text-center">
                Specimen C-01
              </p>
            </div>
          </div>

          {/* Large Observation Block */}
          <div className="md:col-span-8">
            <div className="relative border border-secondary/10 p-5 md:p-8 lg:p-12 bg-surface-container-low">
              <div className="absolute top-3 md:top-4 right-3 md:right-4 opacity-30">
                <span className="material-symbols-outlined text-3xl md:text-4xl">
                  inventory_2
                </span>
              </div>
              <div className="flex flex-col md:flex-row gap-6 md:gap-12">
                <div className="md:w-1/3">
                  <p className="font-label-caps text-[10px] text-secondary mb-3 md:mb-4 uppercase">
                    [ FIELD_OBSERVATIONS ]
                  </p>
                  <h3 className="font-headline-md text-[22px] md:text-[28px] mb-4 md:mb-6 italic">
                    The Unraveling
                  </h3>
                  <div className="space-y-4 md:space-y-6">
                    <div>
                      <p className="font-label-caps text-[9px] md:text-[10px] text-on-surface-variant uppercase tracking-tighter">
                        Timeline
                      </p>
                      <p className="font-body-md text-[14px] text-on-surface mt-1">
                        Day 142 of 300
                      </p>
                    </div>
                    <div>
                      <p className="font-label-caps text-[9px] md:text-[10px] text-on-surface-variant uppercase tracking-tighter">
                        Status
                      </p>
                      <div className="flex items-center text-on-surface mt-1">
                        <div className="w-2 h-2 rounded-full bg-error mr-2"></div>
                        <p className="font-body-md text-[14px]">Accelerated Melt</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="md:w-2/3 border-l-0 md:border-l border-secondary/10 pl-0 md:pl-12">
                  <p className="font-body-lg text-[14px] md:text-body-lg leading-relaxed text-on-surface-variant mb-5 md:mb-8 italic">
                    &ldquo;The sound is the first thing you notice. Not the silence of
                    the ice, but the sound of trickling water where it should be
                    frozen solid. It&rsquo;s a low-frequency hum of a landscape
                    undergoing a violent, slow-motion transformation. We found
                    ancient willow roots exposed for the first time in ten
                    thousand years.&rdquo;
                  </p>
                  <div className="flex flex-wrap items-center gap-4 md:gap-6">
                    <button
                      type="button"
                      onClick={() => handleActionClick("Listen to Audio Log")}
                      className="flex items-center font-label-caps text-[9px] md:text-[10px] text-on-surface hover:text-secondary transition-colors"
                    >
                      <span className="material-symbols-outlined text-base mr-2">
                        volume_up
                      </span>
                      LISTEN TO AUDIO LOG
                    </button>
                    <button
                      type="button"
                      onClick={() => handleActionClick("Open Coordinates")}
                      className="flex items-center font-label-caps text-[9px] md:text-[10px] text-on-surface hover:text-secondary transition-colors"
                    >
                      <span className="material-symbols-outlined text-base mr-2">
                        map
                      </span>
                      OPEN COORDINATES
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Fragment Grid */}
          <div className="md:col-span-12 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-8">
            <div className="bg-surface-container-high p-4 md:p-6 border border-secondary/10">
              <p className="font-handwritten text-base md:text-xl text-on-surface mb-3 md:mb-4">
                Sample gathered: Ice Core #A9
              </p>
              <p className="font-label-caps text-[9px] md:text-[10px] text-on-surface-variant mb-4 md:mb-6">
                Archive ID: 8821-X
              </p>
              <div className="flex justify-between items-end">
                <span className="material-symbols-outlined text-secondary text-[18px]">
                  science
                </span>
                <span className="font-label-caps text-on-surface text-[9px] md:text-[10px]">
                  VERIFIED
                </span>
              </div>
            </div>

            <div className="bg-secondary p-1 flex items-center justify-center -rotate-1">
              <div className="border border-secondary-container/20 w-full h-full p-2 md:p-4">
                <img
                  className="w-full aspect-square object-cover mb-2 md:mb-4"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrK_KmpXXMiKk-3u4WGU5cdcc4oHLWtNVrbUxlmUwwqaKd9X3d7F1vNJA136aOlyWjqnMkZ2P2g31VgnbsYEqpYl0t9TMkO0cK8aUEsnCDnrGyFhSS_1FbCCGCFMwJhb6xiFAOS0JMjtz1i8xwwcWpXUoHxH-27QhRTPrl2488Z1XSI_g039fnyW_dZdX_c7n7tp4vgPNJGjHWR6dr2rpSeTECm1ELwTbYxnDxzFcxze6YzU_xGFVY8dz9pScEwIna_y5LXEeRnn8"
                  alt="Soil Core"
                />
                <p className="font-label-caps text-[8px] md:text-[9px] text-secondary-container text-center uppercase tracking-widest">
                  Soil Core Archive
                </p>
              </div>
            </div>

            <div className="col-span-2 bg-secondary-fixed p-5 md:p-8 paper-texture border border-secondary/20">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-label-caps text-[9px] md:text-[10px] text-secondary-container mb-2 uppercase">
                    [ EXPEDITION_LOG ]
                  </p>
                  <p className="font-handwritten text-lg md:text-2xl text-secondary-container leading-tight italic">
                    Visibility dropping. Wind speeds at 45 knots. The sensor
                    array at Base 2 is offline. Will attempt recovery at dawn.
                  </p>
                </div>
                <span className="material-symbols-outlined text-secondary-container opacity-40 text-[18px] md:text-[24px]">
                  warning
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full bg-surface-container-lowest text-secondary border-t border-secondary/20 pb-16 lg:pb-0">
        <div className="flex flex-col items-center justify-center py-10 md:py-20 px-4 md:px-margin-desktop space-y-5 md:space-y-8 max-w-container-max mx-auto">
          <div className="flex flex-wrap justify-center gap-x-6 md:gap-x-12 gap-y-3">
            {[
              { label: "Films", to: "/" },
              { label: "Insights", to: "/journal" },
              { label: "Impact", to: "/impact" },
              { label: "Archive", to: "/archive" },
            ].map(({ label, to }) => (
              <Link
                key={label}
                to={to}
                className="font-label-caps text-[10px] md:text-label-caps text-on-surface-variant hover:text-primary transition-colors"
              >
                {label}
              </Link>
            ))}
          </div>
          <div className="h-px w-16 md:w-24 bg-secondary/30"></div>
          <h2 className="font-label-caps text-[11px] md:text-label-caps text-on-surface uppercase tracking-[0.3em]">
            Dinesh Balasri
          </h2>
          <p className="font-footnote text-[12px] opacity-60 text-center">
            &copy; 2024 Dinesh Balasri. Filmmaker &amp; Environmental Researcher.
          </p>
        </div>
      </footer>
    </div>
  );
}
