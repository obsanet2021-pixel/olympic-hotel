// ─── Room ───────────────────────────────────────────────────────────────────
export interface Room {
  id: string
  name: string
  price: number
  currency: string
  size: string
  capacity: number
  image: string
  features: string[]
  available: boolean
}

// ─── Amenity ─────────────────────────────────────────────────────────────────
export interface Amenity {
  icon: string
  label: string
}

// ─── Gallery Item ─────────────────────────────────────────────────────────────
export interface GalleryItem {
  url: string
  caption: string
}

// ─── Testimonial ─────────────────────────────────────────────────────────────
export interface Testimonial {
  name: string
  role: string
  text: string
  rating: number
}

// ─── Stat ────────────────────────────────────────────────────────────────────
export interface Stat {
  value: string
  label: string
}

// ─── Hotel Data shape ────────────────────────────────────────────────────────
export interface HotelData {
  name: string
  tagline: string
  location: string
  address: string
  phone: string
  rating: number
  reviews: number
  description: string
  amenities: Amenity[]
  rooms: Room[]
  gallery: GalleryItem[]
  testimonials: Testimonial[]
  stats: Stat[]
}

// ─── Booking Form ────────────────────────────────────────────────────────────
export interface BookingFormValues {
  checkIn: string
  checkOut: string
  guests: number
  roomId?: string
}

// ─── Contact Form ────────────────────────────────────────────────────────────
export interface ContactFormValues {
  firstName: string
  lastName: string
  email: string
  phone?: string
  roomInterest?: string
  message: string
}