import { Link } from "react-router-dom";

const footerLinks = [
  { label: "Films", to: "/" },
  { label: "Insights", to: "/journal" },
  { label: "Impact", to: "/impact" },
  { label: "Archive", to: "/archive" },
];

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-lowest text-secondary font-footnote text-footnote border-t border-secondary/20 mt-section-gap">
      <div className="flex flex-col items-center justify-center py-12 md:py-20 px-6 md:px-margin-desktop space-y-6 md:space-y-8 max-w-container-max mx-auto">
        <span className="font-label-caps text-[11px] md:text-label-caps text-on-surface tracking-[0.4em] uppercase">
          Dinesh Balasri
        </span>
        <div className="flex flex-wrap justify-center gap-x-6 md:gap-x-12 gap-y-3">
          {footerLinks.map(({ label, to }) => (
            <Link
              key={label}
              to={to}
              className="font-label-caps text-[11px] text-on-surface-variant hover:text-primary transition-colors"
            >
              {label}
            </Link>
          ))}
        </div>
        <div className="h-px w-16 bg-secondary/30" />
        <p className="font-footnote text-footnote text-on-surface-variant/60 text-center text-[12px]">
          © 2024 Dinesh Balasri. Filmmaker &amp; Environmental Researcher.
        </p>
        <div className="flex space-x-6">
          <button
            type="button"
            onClick={() => window.alert("Web profile coming soon.")}
            className="text-on-surface-variant hover:text-on-surface transition-colors"
            aria-label="Web profile"
          >
            <span className="material-symbols-outlined text-[18px]">public</span>
          </button>
          <button
            type="button"
            onClick={() => window.alert("Film reel coming soon.")}
            className="text-on-surface-variant hover:text-on-surface transition-colors"
            aria-label="Films"
          >
            <span className="material-symbols-outlined text-[18px]">movie</span>
          </button>
          <button
            type="button"
            onClick={() => window.alert("Contact Dinesh at contact@dineshbalasri.com")}
            className="text-on-surface-variant hover:text-on-surface transition-colors"
            aria-label="Email"
          >
            <span className="material-symbols-outlined text-[18px]">mail</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
