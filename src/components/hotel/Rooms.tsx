import { useState } from "react";
import { hotelData } from "@/data/hotel";

function RoomCard({ room, index }: { room: typeof hotelData.rooms[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="group relative overflow-hidden cursor-pointer"
      style={{ animationDelay: `${index * 0.1}s` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={room.image}
          alt={room.name}
          className={`w-full h-full object-cover transition-transform duration-700 ${hovered ? "scale-110" : "scale-100"}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        
        {!room.available && (
          <div className="absolute top-4 right-4 bg-red-500/90 text-white text-xs px-3 py-1 tracking-widest uppercase">
            Booked
          </div>
        )}
        {room.available && (
          <div className="absolute top-4 right-4 bg-[#c9a84c]/90 text-[#0a0a0a] text-xs px-3 py-1 tracking-widest uppercase font-bold">
            Available
          </div>
        )}

        {/* Hover overlay */}
        <div className={`absolute inset-0 bg-[#c9a84c]/10 transition-opacity duration-300 ${hovered ? "opacity-100" : "opacity-0"}`} />
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[#c9a84c] text-[10px] tracking-[0.3em] uppercase mb-1">{room.size} • {room.capacity} Guests</p>
            <h3 className="text-white text-xl font-light tracking-wide">{room.name}</h3>
            <div className={`flex flex-wrap gap-2 mt-3 transition-all duration-300 ${hovered ? "opacity-100 max-h-20" : "opacity-0 max-h-0"} overflow-hidden`}>
              {room.features.slice(0, 3).map(f => (
                <span key={f} className="text-white/60 text-[10px] tracking-wider border border-white/20 px-2 py-0.5">{f}</span>
              ))}
            </div>
          </div>
          <div className="text-right">
            <span className="block text-[#c9a84c] text-2xl font-bold">
              {room.price.toLocaleString()}
            </span>
            <span className="text-white/40 text-xs">ETB / night</span>
          </div>
        </div>

        <div className={`mt-4 transition-all duration-300 ${hovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <button
            disabled={!room.available}
            className={`w-full py-3 text-xs tracking-[0.3em] uppercase font-bold transition-all duration-300 ${
              room.available
                ? "bg-[#c9a84c] text-[#0a0a0a] hover:bg-[#e8c56a]"
                : "bg-white/10 text-white/40 cursor-not-allowed"
            }`}
          >
            {room.available ? "Reserve Room" : "Currently Unavailable"}
          </button>
        </div>
      </div>
    </div>
  );
}

export function Rooms() {
  return (
    <section id="rooms" className="bg-[#0a0a0a] py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <p className="text-[#c9a84c] text-xs tracking-[0.4em] uppercase font-light mb-3">Accommodations</p>
            <h2 className="text-white text-4xl md:text-5xl font-light leading-tight">
              Rooms & <span className="font-bold">Suites</span>
            </h2>
          </div>
          <p className="text-white/40 max-w-xs text-sm font-light leading-relaxed">
            Each room is thoughtfully designed for your comfort, combining modern amenities with the warmth of Ethiopian hospitality.
          </p>
        </div>

        {/* Room Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hotelData.rooms.map((room, i) => (
            <RoomCard key={room.id} room={room} index={i} />
          ))}
        </div>

        {/* Price Note */}
        <p className="text-center text-white/20 text-xs tracking-wider mt-8">
          All prices include breakfast. Taxes may apply. Contact us for special packages.
        </p>
      </div>
    </section>
  );
}