import { useState } from "react";
import { hotelData } from "@/data/hotel";

export function Reviews() {
  const [active, setActive] = useState(0);

  return (
    <section id="reviews" className="bg-[#111] py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <p className="text-[#c9a84c] text-xs tracking-[0.4em] uppercase font-light mb-3">Guest Voices</p>
            <h2 className="text-white text-4xl md:text-5xl font-light leading-tight mb-6">
              What Our <span className="font-bold">Guests Say</span>
            </h2>
            <div className="flex items-center gap-4 mb-10">
              <div className="flex gap-1">
                {[1,2,3,4].map(i => (
                  <svg key={i} className="w-5 h-5 text-[#c9a84c] fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-white/40 text-sm">4.0 / 5 — {hotelData.reviews} Google Reviews</span>
            </div>

            {/* Testimonial */}
            <div className="relative">
              <div className="text-[#c9a84c] text-8xl font-serif leading-none opacity-20 absolute -top-4 -left-2">"</div>
              <div key={active} className="relative z-10">
                <p className="text-white/70 text-lg font-light leading-relaxed mb-6 pl-4">
                  {hotelData.testimonials[active].text}
                </p>
                <div className="pl-4 border-l-2 border-[#c9a84c]">
                  <p className="text-white font-medium">{hotelData.testimonials[active].name}</p>
                  <p className="text-[#c9a84c] text-xs tracking-widest uppercase">{hotelData.testimonials[active].role}</p>
                </div>
              </div>
            </div>

            {/* Navigation dots */}
            <div className="flex gap-3 mt-8">
              {hotelData.testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`h-px transition-all duration-300 ${i === active ? "w-8 bg-[#c9a84c]" : "w-4 bg-white/20"}`}
                />
              ))}
            </div>
          </div>

          {/* Right: Reviewer avatars */}
          <div className="relative hidden lg:flex flex-col gap-4">
            {hotelData.testimonials.map((t, i) => (
              <div
                key={i}
                onClick={() => setActive(i)}
                className={`flex items-center gap-4 p-5 border cursor-pointer transition-all duration-300 ${
                  i === active
                    ? "border-[#c9a84c]/50 bg-[#c9a84c]/5"
                    : "border-white/10 hover:border-white/20"
                }`}
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#c9a84c] to-[#8B6914] flex items-center justify-center flex-shrink-0">
                  <span className="text-[#0a0a0a] font-bold text-lg">{t.name[0]}</span>
                </div>
                <div className="flex-1">
                  <p className="text-white font-medium text-sm">{t.name}</p>
                  <p className="text-white/40 text-xs">{t.role}</p>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <svg key={j} className="w-3 h-3 text-[#c9a84c] fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}