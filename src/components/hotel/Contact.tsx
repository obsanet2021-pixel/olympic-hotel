import { hotelData } from "@/data/hotel";

export function Contact() {
  return (
    <section id="contact" className="bg-[#0a0a0a] py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: Info */}
          <div>
            <p className="text-[#c9a84c] text-xs tracking-[0.4em] uppercase font-light mb-3">Get In Touch</p>
            <h2 className="text-white text-4xl md:text-5xl font-light leading-tight mb-10">
              Contact & <span className="font-bold">Location</span>
            </h2>

            <div className="space-y-6">
              <a
                href={`tel:${hotelData.phone}`}
                className="flex items-start gap-5 group"
              >
                <div className="w-12 h-12 border border-[#c9a84c]/30 flex items-center justify-center flex-shrink-0 group-hover:bg-[#c9a84c] transition-colors duration-300">
                  <svg className="w-5 h-5 text-[#c9a84c] group-hover:text-[#0a0a0a] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white/40 text-xs tracking-widest uppercase mb-1">Phone</p>
                  <p className="text-white text-lg font-light group-hover:text-[#c9a84c] transition-colors">{hotelData.phone}</p>
                </div>
              </a>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 border border-[#c9a84c]/30 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-[#c9a84c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white/40 text-xs tracking-widest uppercase mb-1">Address</p>
                  <p className="text-white text-lg font-light">{hotelData.address}</p>
                  <p className="text-white/40 text-sm">{hotelData.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 border border-[#c9a84c]/30 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-[#c9a84c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white/40 text-xs tracking-widest uppercase mb-1">Open Hours</p>
                  <p className="text-white text-lg font-light">24 / 7</p>
                  <p className="text-white/40 text-sm">Reception always available</p>
                </div>
              </div>
            </div>

            <a
              href="https://maps.google.com/?q=Tesfaye+Olympic+Hotel+Adama"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 mt-10 border border-[#c9a84c] text-[#c9a84c] px-8 py-4 text-xs tracking-[0.3em] uppercase font-bold hover:bg-[#c9a84c] hover:text-[#0a0a0a] transition-all duration-300"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              View on Google Maps
            </a>
          </div>

          {/* Right: Contact Form */}
          <div className="bg-[#111] p-8 border border-white/5">
            <h3 className="text-white text-xl font-light mb-6">Send a Message</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-white/40 text-[10px] tracking-[0.3em] uppercase block mb-2">First Name</label>
                  <input
                    type="text"
                    placeholder="Dawit"
                    className="w-full bg-transparent border-b border-white/20 focus:border-[#c9a84c] text-white placeholder-white/20 py-2.5 text-sm outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="text-white/40 text-[10px] tracking-[0.3em] uppercase block mb-2">Last Name</label>
                  <input
                    type="text"
                    placeholder="Bekele"
                    className="w-full bg-transparent border-b border-white/20 focus:border-[#c9a84c] text-white placeholder-white/20 py-2.5 text-sm outline-none transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="text-white/40 text-[10px] tracking-[0.3em] uppercase block mb-2">Email</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full bg-transparent border-b border-white/20 focus:border-[#c9a84c] text-white placeholder-white/20 py-2.5 text-sm outline-none transition-colors"
                />
              </div>
              <div>
                <label className="text-white/40 text-[10px] tracking-[0.3em] uppercase block mb-2">Room Interest</label>
                <select className="w-full bg-transparent border-b border-white/20 focus:border-[#c9a84c] text-white py-2.5 text-sm outline-none transition-colors">
                  <option value="" className="bg-[#111]">Select a room type</option>
                  {hotelData.rooms.map(r => <option key={r.id} value={r.id} className="bg-[#111]">{r.name}</option>)}
                </select>
              </div>
              <div>
                <label className="text-white/40 text-[10px] tracking-[0.3em] uppercase block mb-2">Message</label>
                <textarea
                  rows={3}
                  placeholder="Tell us about your stay..."
                  className="w-full bg-transparent border-b border-white/20 focus:border-[#c9a84c] text-white placeholder-white/20 py-2.5 text-sm outline-none transition-colors resize-none"
                />
              </div>
              <button className="w-full bg-[#c9a84c] text-[#0a0a0a] py-4 text-xs tracking-[0.3em] uppercase font-bold hover:bg-[#e8c56a] transition-colors duration-300 mt-4">
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}