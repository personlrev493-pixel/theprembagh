/**
 * Site-wide settings. Fill in every value marked TODO before going live.
 */

export const site = {
  name: "The Prem Bagh",
  tagline: "Slow, sunny days at The Prem Bagh",
  description:
    "A farm stay in Boraj, just outside Jaipur, with a private pool, jacuzzi, rain dance area, organic farm and three king bedrooms. Sleeps 8.",
  location: "Boraj, Rajasthan, India",
  url: "https://theprembagh.com", // TODO: confirm the final domain

  checkIn: "3:00 pm",
  checkOut: "11:00 am",
  maxGuests: 8,

  hosts: "Heena and Manish",

  contact: {
    // TODO: WhatsApp Business number, digits only with country code, no "+" or spaces. e.g. "919876543210"
    whatsappNumber: "91XXXXXXXXXX",
    whatsappMessage: "Hi! I'd like to know about staying at The Prem Bagh.",
    // TODO: the owner's domain email (enquiries also arrive here through Web3Forms)
    email: "hello@theprembagh.com",
  },

  instagram: {
    // TODO: Instagram handle without the "@"
    handle: "your.instagram.handle",
  },

  airbnb: {
    rating: 5.0,
    reviewCount: 3,
    // TODO: Airbnb listing link (optional)
    url: "",
  },

  map: {
    // TODO: exact pin. Paste the Google Maps "Share > Embed a map" src here.
    embedSrc: "",
    directionsUrl: "https://www.google.com/maps/search/?api=1&query=Boraj+Jaipur+Rajasthan",
  },
} as const;

export const whatsappLink = (text: string = site.contact.whatsappMessage) =>
  `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const instagramLink = `https://www.instagram.com/${site.instagram.handle}/`;

/** Nav order matches the Figma pill nav and footer. `id` is the section anchor. */
export const navItems = [
  { label: "Stay", id: "stay" },
  { label: "Rooms", id: "rooms" },
  { label: "Amenities", id: "amenities" },
  { label: "Gallery", id: "gallery" },
  { label: "Instagram", id: "instagram" },
  { label: "Reviews", id: "reviews" },
  { label: "Location", id: "location" },
] as const;
