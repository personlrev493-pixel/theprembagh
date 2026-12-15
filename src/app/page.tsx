import { Navbar } from "@/components/layout/Navbar";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Hero } from "@/components/sections/Hero";
import { Highlights } from "@/components/sections/Highlights";
import { Story } from "@/components/sections/Story";
import { Rooms } from "@/components/sections/Rooms";
import { Amenities } from "@/components/sections/Amenities";
import { Gallery } from "@/components/sections/Gallery";
import { Instagram } from "@/components/sections/Instagram";
import { Reviews } from "@/components/sections/Reviews";
import { Location } from "@/components/sections/Location";
import { Enquiry } from "@/components/sections/Enquiry";
import { Footer } from "@/components/sections/Footer";

/** Single page, in the order of the Figma desktop frame (01–11). */
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <Story />
        <Rooms />
        <Amenities />
        <Gallery />
        <Instagram />
        <Reviews />
        <Location />
        <Enquiry />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileBottomBar />
    </>
  );
}
