import { useState } from "react";
import { useScrolled } from "@/hooks/useScrolled";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Rooms", href: "#rooms" },
  { label: "Amenities", href: "#amenities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const scrolled = useScrolled(50);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-[#0a0a0a]/95 backdrop-blur-md shadow-2xl py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex flex-col leading-none group">
          <span className="text-[#c9a84c] font-bold tracking-[0.3em] text-xs uppercase">Tesfaye Olympic</span>
          <span className="text-white font-light tracking-[0.15em] text-lg">HOTEL</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-white/70 hover:text-[#c9a84c] text-sm tracking-widest uppercase font-light transition-colors duration-300 relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#c9a84c] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#rooms"
          className="hidden md:block bg-[#c9a84c] text-[#0a0a0a] px-6 py-2.5 text-xs tracking-[0.2em] uppercase font-bold hover:bg-[#e8c56a] transition-all duration-300"
        >
          Book Now
        </a>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white flex flex-col gap-1.5 p-1"
        >
          <span className={`block h-px w-6 bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block h-px w-6 bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-px w-6 bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden bg-[#0a0a0a]/98 backdrop-blur-md overflow-hidden transition-all duration-500 ${menuOpen ? "max-h-96 py-6" : "max-h-0"}`}>
        <div className="flex flex-col items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-white/70 hover:text-[#c9a84c] text-sm tracking-widest uppercase font-light transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#rooms"
            className="bg-[#c9a84c] text-[#0a0a0a] px-8 py-3 text-xs tracking-[0.2em] uppercase font-bold"
          >
            Book Now
          </a>
        </div>
      </div>
    </nav>
  );
}