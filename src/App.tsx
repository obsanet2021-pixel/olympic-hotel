import { Navbar } from "@/components/hotel/Navbar";
import { Hero } from "@/components/hotel/Hero";
import { Rooms } from "@/components/hotel/Rooms";
import { Amenities } from "@/components/hotel/Amenities";
import { Gallery } from "@/components/hotel/Gallery";
import { Reviews } from "@/components/hotel/Reviews";
import { Contact } from "@/components/hotel/Contact";
import { Footer } from "@/components/hotel/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar />
      <Hero />
      <Rooms />
      <Amenities />
      <Gallery />
      <Reviews />
      <Contact />
      <Footer />
    </div>
  );
}