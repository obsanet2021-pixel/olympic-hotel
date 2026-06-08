export const hotelData = {
  name: "Tesfaye Olympic Hotel",
  tagline: "Where Champions Rest",
  location: "Adama, Ethiopia",
  address: "G7V9+MVV, Adama",
  phone: "091 391 4745",
  rating: 4.0,
  reviews: 24,
  description:
    "Experience unmatched hospitality in the heart of Adama. The Tesfaye Olympic Hotel combines Ethiopian warmth with world-class comfort — your sanctuary after every victory.",

  amenities: [
    { icon: "wifi", label: "Free Wi-Fi" },
    { icon: "parking", label: "Free Parking" },
    { icon: "pool", label: "Swimming Pool" },
    { icon: "restaurant", label: "Restaurant" },
    { icon: "gym", label: "Fitness Center" },
    { icon: "ac", label: "Air Conditioning" },
    { icon: "conference", label: "Conference Room" },
    { icon: "laundry", label: "Laundry Service" },
  ],

  rooms: [
    {
      id: "standard",
      name: "Standard Room",
      price: 1800,
      currency: "ETB",
      size: "28 m²",
      capacity: 2,
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
      features: ["King Bed", "City View", "Free Wi-Fi", "AC", "Flat-screen TV"],
      available: true,
    },
    {
      id: "deluxe",
      name: "Deluxe Suite",
      price: 2800,
      currency: "ETB",
      size: "42 m²",
      capacity: 2,
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
      features: ["King Bed", "Sitting Area", "Premium View", "Mini Bar", "Jacuzzi"],
      available: true,
    },
    {
      id: "presidential",
      name: "Presidential Suite",
      price: 4500,
      currency: "ETB",
      size: "75 m²",
      capacity: 4,
      image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
      features: ["2 Bedrooms", "Private Lounge", "Panoramic View", "Butler Service", "Full Kitchen"],
      available: false,
    },
  ],

  gallery: [
    { url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80", caption: "Hotel Exterior" },
    { url: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80", caption: "Standard Room" },
    { url: "https://images.unsplash.com/photo-1560347876-aeef00ee58a1?w=800&q=80", caption: "Restaurant" },
    { url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80", caption: "Pool Area" },
    { url: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80", caption: "Lobby" },
    { url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80", caption: "Deluxe Suite" },
  ],

  testimonials: [
    {
      name: "Dawit Bekele",
      role: "Business Traveler",
      text: "Exceptional service and spotless rooms. The staff went above and beyond to make my stay memorable. Will definitely return on my next Adama visit.",
      rating: 5,
    },
    {
      name: "Sara Haile",
      role: "Tourist",
      text: "Perfectly located hotel with great amenities. The restaurant serves authentic Ethiopian cuisine that was absolutely divine.",
      rating: 4,
    },
    {
      name: "Yonas Tadesse",
      role: "Event Organizer",
      text: "Hosted our corporate event here — the conference facilities were modern and the team was incredibly professional.",
      rating: 4,
    },
  ],

  stats: [
    { value: "15+", label: "Years of Excellence" },
    { value: "5000+", label: "Happy Guests" },
    { value: "24/7", label: "Guest Support" },
    { value: "4.0★", label: "Google Rating" },
  ],
};