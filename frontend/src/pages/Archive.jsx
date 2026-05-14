import { useRef, useState } from "react";

const archiveFilms = [
  {
    tag: "[ ARCTIC ]",
    title: "The Melting Silence",
    meta: "14 Minutes | Svalbard, 2023",
    imgSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCMKTItTzXm59NRvTjYLbWNROq1wYft84jtN-eiK5lN5nOx6L0MG2VUy_vpRhaQGjF6ErxiAXtRi7XqHoBS52wD22WWR81RrndXd2lC2DsCqT60U7MAZb3I_WREjOnGxq6ltRK2gops5kY0l3NE4FnZobz2Vnyi5tH2Yltj3qKtNClZFqyyUdoS2S_sMqx2SF1YdArQ2uvZYH0ul0169EY5SmLqO5tMLoaJKDle5_ymUzHd-4qlYfJkzklFuNA8hRFRXaRACgEo5oA",
  },
  {
    tag: "[ TROPICAL ]",
    title: "Echoes of the Canopy",
    meta: "22 Minutes | Amazon Basin, 2024",
    imgSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD8_7pVKr9SOqsPZ2yApLlQIY4nElxgZtA5_Fw8c8VK2ZZANj7DExPtGb5cvt4Bui6Vg5yZEH7aWmZ8cEu8I-GA94x7Sc_X62ioVoEzHvW7-OMMRmBbujg0trmXHzkTn4Caq3wD8IwfOcCN6g3SHkCv3jhxmLaW0cIet-UOF_EH6_xzys7aQgvitQz5MAaMtO7lP39EnGSUEEjbB3mSy0H9P-X7QRy2Ve32728bH5hFp6QTZt2Rsf1Ds48no5IZgpgJ-PA7QxJmBl0",
  },
  {
    tag: "[ COASTAL ]",
    title: "Salt & Resentment",
    meta: "18 Minutes | Outer Banks, 2023",
    imgSrc:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuClHCbi3XsJPy0lKLnAuXc16ALnukPCNGDE4piQUR8SFWGtdNvMkH7pETZQDOEV4GwtqxlTLRR9nbuCwGckBylzlvUwuSUKQYouc9jW3S4iiy98qbNQAhv1ouddTQ74Yosjw4HSYft1UfV2eAw49uqcQMn5J0RLmLPmxTWQPvlMT1dcNZzAOpyEnARBrc_zlTmxK4AHefye7P5_IszZ5AMkqv4vPAYA70jB5RW2aHNCcKbSj4hugfc69TWpfc_CA5xjKZHhvPzDeY4",
  },
];

export default function Archive() {
  const archiveScrollRef = useRef(null);
  const [email, setEmail] = useState("");
  const [subscriptionMessage, setSubscriptionMessage] = useState("");

  const handleArchiveScroll = (direction) => {
    const element = archiveScrollRef.current;
    if (!element) return;
    element.scrollBy({
      left: direction * element.clientWidth * 0.85,
      behavior: "smooth",
    });
  };

  const handleSubscribe = () => {
    if (!email.trim()) {
      setSubscriptionMessage("Please enter a valid email address.");
      return;
    }
    setSubscriptionMessage("Thanks for subscribing! I'll be in touch soon.");
    setEmail("");
  };

  const handleMethodologyClick = () => {
    window.alert("Research approach details are coming soon.");
  };

  return (
    <>
      <div className="film-grain"></div>
      <main>
        {/* Full-screen Cinematic Hero */}
        <section className="relative h-screen w-full flex flex-col justify-center items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA45Ucvj6UZ0bGZDh-_aKOMXtUk8j4QdJgcvJO4GBnEoOwlBw0lstPXqS_RXZlrj0OoGE1kzd8gPk2MUkq_oRuf6dcJzfG0MyWWEahFIRuJ4jAVTJz6l0nsWiQZxpksaX7cYimnEaPQy3hIE8uenninhcCWuAaLKUqr7TV83C_vXiL2IU0-Ic5ivF9zP9xO7Q9Gps0XJR1cb7myyYOh_DfHLZRpjXIljWHmeDx05Yy77ujIGniyEegUreHPf7y7Hl50pSDSolMpHGA"
              alt="Hero"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50"></div>
          </div>
          <div className="relative z-10 text-center px-4 md:px-margin-mobile max-w-4xl">
            <p className="font-label-caps text-[10px] md:text-label-caps text-secondary mb-4 md:mb-8 tracking-[0.3em] md:tracking-[0.4em] uppercase">
              Film Archive
            </p>
            <h1 className="font-display-lg text-[36px] md:text-display-lg-mobile lg:text-display-lg mb-6 md:mb-12 text-on-surface leading-none italic">
              Films, Research &amp; <br className="hidden md:block" />
              Narrative Impact
            </h1>
            <div className="flex flex-wrap justify-center gap-x-4 md:gap-x-8 gap-y-2 md:gap-y-4 border-t border-secondary/20 pt-6 md:pt-10">
              <span className="font-label-caps text-[10px] md:text-label-caps text-on-surface-variant tracking-widest">
                FILMMAKER
              </span>
              <span className="text-secondary/30 hidden md:inline">/</span>
              <span className="font-label-caps text-[10px] md:text-label-caps text-on-surface-variant tracking-widest">
                ENVIRONMENTAL RESEARCHER
              </span>
              <span className="text-secondary/30 hidden md:inline">/</span>
              <span className="font-label-caps text-[10px] md:text-label-caps text-on-surface-variant tracking-widest">
                VISUAL STORYTELLER
              </span>
            </div>
          </div>
          <div className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
            <span className="material-symbols-outlined text-secondary/60">
              expand_more
            </span>
          </div>
        </section>

        {/* Mission Statement */}
        <section className="bg-surface py-12 md:py-section-gap px-4 md:px-margin-mobile">
          <div className="max-w-container-max mx-auto grid md:grid-cols-12 gap-6 md:gap-gutter items-start">
            <div className="md:col-span-4 flex flex-col space-y-4 md:space-y-6">
              <span className="font-label-caps text-[10px] md:text-label-caps text-secondary uppercase">
                [ ABOUT MY WORK ]
              </span>
              <div className="w-16 md:w-24 h-[1px] bg-secondary/20"></div>
            </div>
            <div className="md:col-span-8">
              <h2 className="font-headline-md text-[22px] md:text-headline-md text-on-surface mb-6 md:mb-10 italic">
                Stories That Change Ecosystems
              </h2>
              <p className="font-body-lg text-[14px] md:text-body-lg text-on-surface-variant max-w-2xl leading-relaxed mb-8 md:mb-12">
                I create films and digital content that illuminate environmental
                challenges and social justice issues. My process blends rigorous
                research with narrative craft to make complex topics accessible
                and inspire action.
              </p>
              <button
                type="button"
                onClick={handleMethodologyClick}
                className="group inline-flex items-center space-x-3 md:space-x-4 border-b border-secondary/40 pb-2 hover:border-secondary transition-all duration-300"
              >
                <span className="font-label-caps text-[10px] md:text-label-caps text-secondary uppercase">
                  View My Research Approach
                </span>
                <span className="material-symbols-outlined text-[14px] md:text-[16px] group-hover:translate-x-2 transition-transform">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Featured Works */}
        <section className="bg-surface-container-lowest py-12 md:py-section-gap overflow-hidden">
          <div className="max-w-container-max mx-auto px-4 md:px-margin-mobile mb-8 md:mb-16 flex justify-between items-end">
            <div>
              <span className="font-label-caps text-[10px] md:text-label-caps text-secondary mb-3 md:mb-4 block uppercase tracking-widest">
                Film Archive
              </span>
              <h3 className="font-headline-md text-[22px] md:text-headline-md text-on-surface">
                Selected Works
              </h3>
            </div>
            <div className="hidden md:flex space-x-4">
              <button
                type="button"
                onClick={() => handleArchiveScroll(-1)}
                className="p-3 md:p-4 border border-secondary/20 hover:bg-secondary/10 transition-colors"
                aria-label="Scroll archive left"
              >
                <span className="material-symbols-outlined text-[18px] md:text-[24px]">chevron_left</span>
              </button>
              <button
                type="button"
                onClick={() => handleArchiveScroll(1)}
                className="p-3 md:p-4 border border-secondary/20 hover:bg-secondary/10 transition-colors"
                aria-label="Scroll archive right"
              >
                <span className="material-symbols-outlined text-[18px] md:text-[24px]">chevron_right</span>
              </button>
            </div>
          </div>

          <div
            ref={archiveScrollRef}
            className="flex overflow-x-auto gap-4 md:gap-8 px-4 md:px-margin-mobile pb-8 md:pb-12 snap-x no-scrollbar"
          >
            {archiveFilms.map((film, i) => (
              <div
                key={i}
                className="flex-none w-[80vw] md:w-[600px] group snap-center"
              >
                <div className="relative aspect-[16/9] mb-4 md:mb-8 overflow-hidden bg-surface-container-high">
                  <img
                    src={film.imgSrc}
                    alt={film.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 md:top-6 right-3 md:right-6">
                    <span className="font-label-caps text-[9px] md:text-[10px] text-on-surface bg-background/60 backdrop-blur-md px-2 md:px-3 py-1 border border-white/10 uppercase">
                      {film.tag}
                    </span>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-title-sm text-[16px] md:text-title-sm text-on-surface mb-1 md:mb-2">
                      {film.title}
                    </h4>
                    <p className="font-footnote text-[11px] md:text-footnote text-on-surface-variant uppercase tracking-tighter">
                      {film.meta}
                    </p>
                  </div>
                  <span className="material-symbols-outlined text-secondary/40 text-[18px] md:text-[24px]">
                    north_east
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Newsletter / Contact Split */}
        <section className="max-w-container-max mx-auto px-4 md:px-margin-mobile py-12 md:py-section-gap border-t border-secondary/10">
          <div className="grid md:grid-cols-2 gap-10 md:gap-section-gap items-center">
            <div className="space-y-5 md:space-y-10">
              <h2 className="font-headline-md text-[22px] md:text-headline-md text-on-surface italic leading-tight">
                Join My Research Network
              </h2>
              <p className="font-body-md text-[14px] md:text-body-md text-on-surface-variant max-w-md">
                Receive seasonal dispatches from the field, featuring raw field
                notes, unreleased visual studies, and impact reports.
              </p>
              <div className="flex border-b border-secondary/40 pb-2 group focus-within:border-secondary transition-colors">
                <input
                  className="bg-transparent border-none text-on-surface placeholder:text-on-surface-variant/40 focus:ring-0 flex-grow font-label-caps text-[11px] md:text-label-caps py-2 outline-none"
                  placeholder="email@address.com"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
                />
                <button
                  type="button"
                  onClick={handleSubscribe}
                  className="font-label-caps text-[11px] md:text-label-caps text-secondary uppercase hover:text-on-surface transition-colors pl-4"
                >
                  Subscribe
                </button>
              </div>
              {subscriptionMessage && (
                <p className="text-footnote text-secondary">{subscriptionMessage}</p>
              )}
            </div>
            <div className="relative aspect-[4/3] md:aspect-[4/5] bg-surface-container-high overflow-hidden">
              <img
                className="w-full h-full object-cover grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-1000"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuARgudxmC6_jYVhf2voKn_SZdPDsQs7axDtlghKatSv-lYuFO_eqdg19nrU15iktMSW4Q6kSlyyyRxjQzJs9aPwDUsT9WsF2WXzM3ocpuRbcJhwCOEPjXzc1ohF_5Fu7pk_LgTqFKIgEiqSMn7M5SWMb9BDm86Mbr3h99o3-OcouiuON9KcIIyhW3VB--9IK9f6WX4AAB6y8MEII6Quil1mu-7Nup8WNE4hyddE6hZ29gg_oG7QuKbL4MgiyQMDQBHoItl0cCg9G4k"
                alt="Field Researcher"
              />
              <div className="absolute bottom-5 md:bottom-10 left-4 md:left-10 right-4 md:right-10">
                <div className="p-4 md:p-8 border border-white/20 backdrop-blur-xl bg-black/40">
                  <p className="font-label-caps text-[10px] md:text-label-caps text-white mb-2">
                    [ FIELD NOTES 2024 ]
                  </p>
                  <p className="font-body-md text-[13px] md:text-on-surface text-white/90">
                    &ldquo;Observation is the first step toward salvation. The camera
                    doesn&rsquo;t just record; it bears witness.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
