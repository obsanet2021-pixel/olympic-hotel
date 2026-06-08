import { useState } from "react";
import { hotelData } from "@/data/hotel";

export function Hero() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-end overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=90"
          alt="Tesfaye Olympic Hotel"
          className="w-full h-full object-cover scale-105"
          style={{ animation: "slowZoom 20s ease-in-out infinite alternate" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
      </div>

      {/* Floating Badge */}
      <div className="absolute top-32 right-8 md:right-16 flex flex-col items-center">
        <div className="border border-[#c9a84c]/60 rounded-full w-20 h-20 flex flex-col items-center justify-center backdrop-blur-sm bg-black/20">
          <span className="text-[#c9a84c] text-xl font-bold leading-none">{hotelData.rating}</span>
          <div className="flex gap-0.5 mt-1">
            {[1,2,3,4].map(i => (
              <svg key={i} className="w-2.5 h-2.5 text-[#c9a84c] fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-white/60 text-[9px] mt-0.5">Google</span>
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 pt-32">
        <div className="max-w-2xl">
          <p className="text-[#c9a84c] text-xs tracking-[0.4em] uppercase font-light mb-4 animate-fadeInUp">
            Adama, Ethiopia
          </p>
          <h1 className="text-white font-light leading-none mb-6 animate-fadeInUp" style={{ animationDelay: "0.1s" }}>
            <span className="block text-5xl md:text-7xl lg:text-8xl tracking-tight">Where</span>
            <span className="block text-5xl md:text-7xl lg:text-8xl tracking-tight font-bold text-[#c9a84c]">Champions</span>
            <span className="block text-5xl md:text-7xl lg:text-8xl tracking-tight">Rest</span>
          </h1>
          <p className="text-white/60 text-base md:text-lg font-light leading-relaxed max-w-md animate-fadeInUp" style={{ animationDelay: "0.2s" }}>
            {hotelData.description}
          </p>
        </div>

        {/* Booking Bar */}
        <div className="mt-12 bg-white/10 backdrop-blur-lg border border-white/20 p-1 flex flex-col md:flex-row gap-0 animate-fadeInUp" style={{ animationDelay: "0.3s" }}>
          <div className="flex-1 flex flex-col px-5 py-3 border-b md:border-b-0 md:border-r border-white/20">
            <span className="text-[#c9a84c] text-[10px] tracking-[0.3em] uppercase font-semibold mb-1">Check In</span>
            <input
              type="date"
              value={checkIn}
              onChange={e => setCheckIn(e.target.value)}
              className="bg-transparent text-white text-sm font-light outline-none placeholder-white/40 [color-scheme:dark]"
            />
          </div>
          <div className="flex-1 flex flex-col px-5 py-3 border-b md:border-b-0 md:border-r border-white/20">
            <span className="text-[#c9a84c] text-[10px] tracking-[0.3em] uppercase font-semibold mb-1">Check Out</span>
            <input
              type="date"
              value={checkOut}
              onChange={e => setCheckOut(e.target.value)}
              className="bg-transparent text-white text-sm font-light outline-none [color-scheme:dark]"
            />
          </div>
          <div className="flex-1 flex flex-col px-5 py-3 border-b md:border-b-0 md:border-r border-white/20">
            <span className="text-[#c9a84c] text-[10px] tracking-[0.3em] uppercase font-semibold mb-1">Guests</span>
            <select
              value={guests}
              onChange={e => setGuests(e.target.value)}
              className="bg-transparent text-white text-sm font-light outline-none"
            >
              {[1,2,3,4].map(n => <option key={n} value={n} className="bg-[#0a0a0a]">{n} Guest{n>1?"s":""}</option>)}
            </select>
          </div>
          <button className="bg-[#c9a84c] text-[#0a0a0a] px-10 py-4 text-xs tracking-[0.3em] uppercase font-bold hover:bg-[#e8c56a] transition-all duration-300 whitespace-nowrap">
            Check Availability
          </button>
        </div>

        {/* Stats row */}
        <div className="mt-8 flex gap-8 animate-fadeInUp" style={{ animationDelay: "0.4s" }}>
          {hotelData.stats.map(stat => (
            <div key={stat.label} className="flex flex-col">
              <span className="text-[#c9a84c] text-xl font-bold">{stat.value}</span>
              <span className="text-white/40 text-xs tracking-wider uppercase">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="text-white/30 text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent animate-pulse" />
      </div>
    </section>
  );
}