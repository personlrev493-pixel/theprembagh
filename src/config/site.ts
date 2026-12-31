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

  hosts: "Hina and Rewant Chandra Maurya",

  contact: {
    // TODO: WhatsApp Business number, digits only with country code, no "+" or spaces. e.g. "919876543210"
    whatsappNumber: "91XXXXXXXXXX",
    whatsappMessage: "Hi! I'd like to know about staying at The Prem Bagh.",
    // TODO: the owner's domain email (enquiries also arrive here through Web3Forms)
    email: "hello@theprembagh.com",
  },

  instagram: {
    // Instagram handle without the "@"
    handle: "prembagh_jaipur",
  },

  airbnb: {
    rating: 5.0,
    reviewCount: 3,
    // TODO: Airbnb listing link (optional)
    url: "",
  },

  map: {
    // Google Maps "Share > Embed a map" src, pinned on The Prem Bagh.
    embedSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28473.279089553438!2d75.52302770385488!3d26.86666084049685!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396c47001bf5c63d%3A0x916361440179d37a!2sThe%20Prem%20Bagh!5e0!3m2!1sen!2sin!4v1797493168134!5m2!1sen!2sin",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=The+Prem+Bagh+Boraj+Jaipur",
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
