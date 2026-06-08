import { hotelData } from "@/data/hotel";

const NAV_LINKS = ["Rooms", "Amenities", "Gallery", "Contact"] as const;

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex flex-col items-center md:items-start">
            <span className="text-[#c9a84c] font-bold tracking-[0.3em] text-xs uppercase">
              {hotelData.name}
            </span>
            <span className="text-white font-light tracking-[0.15em] text-xl">HOTEL</span>
            <p className="text-white/20 text-xs mt-2 tracking-wider">{hotelData.location}</p>
          </div>

          {/* Links */}
          <nav className="flex gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-white/30 hover:text-[#c9a84c] text-xs tracking-widest uppercase transition-colors"
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Phone */}
          <a
            href={`tel:${hotelData.phone}`}
            className="text-[#c9a84c] text-sm tracking-wide hover:text-white transition-colors"
          >
            {hotelData.phone}
          </a>
        </div>

        <div className="border-t border-white/5 mt-8 pt-8 text-center">
          <p className="text-white/15 text-xs tracking-widest">
            &copy; {CURRENT_YEAR} {hotelData.name}. All rights reserved. {hotelData.location}. Designed by{" "}
            <a
              href="https://www.officialcloverdigital.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#c9a84c] hover:text-white transition-colors"
            >
              cloverdigital
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
