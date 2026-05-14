import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "Films", to: "/" },
    { label: "Insights", to: "/journal" },
    { label: "Impact", to: "/impact" },
    { label: "Archive", to: "/archive" },
  ];

  const handleContactClick = () => {
    window.alert("Contact Dinesh Balasri at contact@dineshbalasri.com");
    setMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-surface/80 border-b border-secondary/20">
        <div className="flex justify-between items-center px-4 md:px-margin-desktop py-4 md:py-5 max-w-container-max mx-auto">
          <Link
            to="/"
            className="font-headline-md text-[20px] md:text-[28px] tracking-tighter text-on-surface leading-none"
            onClick={() => setMenuOpen(false)}
          >
            Dinesh Balasri
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map(({ label, to }) => (
              <Link
                key={label}
                to={to}
                className={`font-label-caps text-label-caps transition-colors ${
                  pathname === to
                    ? "text-on-surface border-b border-secondary-fixed pb-1"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {label}
              </Link>
            ))}
            <button
              type="button"
              className="font-label-caps text-label-caps text-on-surface border border-secondary px-5 py-2 hover:bg-secondary/10 transition-all active:scale-95 duration-300 ease-out"
              onClick={handleContactClick}
            >
              Contact
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="md:hidden flex flex-col justify-center items-center w-9 h-9 space-y-1.5"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-px bg-on-surface transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-[7px]" : ""
              }`}
            />
            <span
              className={`block w-6 h-px bg-on-surface transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-px bg-on-surface transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-[7px]" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          menuOpen ? "visible" : "invisible"
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-background/80 backdrop-blur-sm transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMenuOpen(false)}
        />
        {/* Drawer Panel */}
        <div
          className={`absolute top-0 right-0 h-full w-3/4 max-w-xs bg-surface-container-low border-l border-secondary/20 flex flex-col pt-20 pb-8 px-6 transition-transform duration-300 ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <nav className="flex flex-col space-y-1 flex-1">
            {navLinks.map(({ label, to }) => (
              <Link
                key={label}
                to={to}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center py-4 border-b border-secondary/10 font-label-caps text-label-caps transition-colors ${
                  pathname === to
                    ? "text-on-surface"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {pathname === to && (
                  <span className="w-1 h-4 bg-secondary mr-3 rounded-full" />
                )}
                {label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            className="w-full font-label-caps text-label-caps text-on-surface border border-secondary py-3 hover:bg-secondary/10 transition-all mt-auto"
            onClick={handleContactClick}
          >
            Contact
          </button>
        </div>
      </div>
    </>
  );
}
