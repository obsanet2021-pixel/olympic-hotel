import React from "react";
import { hotelData } from "@/data/hotel";

const iconMap: Record<string, React.ReactNode> = {
  wifi: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.14 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" /></svg>,
  parking: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>,
  pool: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 18c.6-1 1.4-2 2.5-2S7.4 17 8 18s1.4 2 2.5 2 1.9-1 2.5-2 1.4-2 2.5-2 1.9 1 2.5 2 1.4 2 2.5 2M3 12c.6-1 1.4-2 2.5-2S7.4 11 8 12s1.4 2 2.5 2 1.9-1 2.5-2 1.4-2 2.5-2 1.9 1 2.5 2 1.4 2 2.5 2M8 6l2-3h4l2 3" /></svg>,
  restaurant: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" /></svg>,
  gym: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg>,
  ac: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1M4.22 4.22l.707.707m12.02 12.02l.707.707M1 12h1m20 0h1M4.22 19.78l.707-.707m12.02-12.02l.707-.707M12 6a6 6 0 100 12 6 6 0 000-12z" /></svg>,
  conference: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
  laundry: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7a4 4 0 018 0 4 4 0 018 0M3 7v10a2 2 0 002 2h14a2 2 0 002-2V7M3 7h18" /></svg>,
};

export function Amenities() {
  return (
    <section id="amenities" className="bg-[#111] py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image stack */}
          <div className="relative h-[500px] hidden lg:block">
            <img
              src="https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=600&q=80"
              alt="Hotel lobby"
              className="absolute top-0 left-0 w-72 h-80 object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80"
              alt="Pool"
              className="absolute bottom-0 right-0 w-64 h-64 object-cover"
            />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#c9a84c] p-8 w-40 h-40 flex flex-col items-center justify-center text-center z-10">
              <span className="text-[#0a0a0a] text-3xl font-bold">15+</span>
              <span className="text-[#0a0a0a]/70 text-xs tracking-widest uppercase mt-1">Years of Service</span>
            </div>
          </div>

          {/* Right: Amenities list */}
          <div>
            <p className="text-[#c9a84c] text-xs tracking-[0.4em] uppercase font-light mb-3">World Class</p>
            <h2 className="text-white text-4xl md:text-5xl font-light leading-tight mb-6">
              Premium <span className="font-bold">Amenities</span>
            </h2>
            <p className="text-white/40 text-sm font-light leading-relaxed mb-10 max-w-md">
              Every detail at Tesfaye Olympic Hotel is curated for your comfort. From our Olympic-inspired facilities to our warm Ethiopian hospitality, we ensure an unforgettable experience.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {hotelData.amenities.map((amenity, i) => (
                <div
                  key={amenity.label}
                  className="group flex items-center gap-4 p-4 border border-white/10 hover:border-[#c9a84c]/40 hover:bg-[#c9a84c]/5 transition-all duration-300 cursor-default"
                >
                  <div className="text-[#c9a84c] group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                    {iconMap[amenity.icon] || <div className="w-6 h-6" />}
                  </div>
                  <span className="text-white/70 text-sm font-light tracking-wide group-hover:text-white transition-colors">
                    {amenity.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}