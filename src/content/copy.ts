/**
 * Page copy taken from the Figma design (Look B · Garden Fresh).
 * Edit text here rather than inside the components.
 */
import { photos } from "./photos";

export const highlights = {
  heading: "Made for big families, long lunches and birthdays",
  intro:
    "Swim, dance in the rain, pick vegetables from the farm and end the night with a film in the projector room.",
  tiles: [
    { title: "Large private pool", text: "Clean, big and all yours for lazy afternoons.", photo: photos.P04, size: "large" },
    { title: "Jacuzzi", photo: photos.P05, size: "small" },
    { title: "Rain dance area", photo: photos.P06, size: "small" },
    { title: "Huge garden and organic farm", text: "Wander the lawns and pick fresh vegetables.", photo: photos.P07, size: "wide" },
    { title: "Outdoor dining", photo: photos.P08, size: "third" },
    { title: "Projector room", text: "Projector and sound system for movie nights.", photo: photos.P09, size: "third" },
  ],
  facts: "Sleeps 8 across three bedrooms, each with a king bed. Four bathrooms.",
} as const;

export const story = {
  quote:
    "The property has a beautiful, peaceful atmosphere, surrounded by greenery. Perfect for a relaxing getaway with family.", // TODO: paste the full quote from the Figma frame / Airbnb review
  quoteBy: "Khushboo, guest in August 2026",
  photos: [photos.P14, photos.P16, photos.P15],
  hostRole: "Your host and caretaker",
  body:
    "Escape to our spacious farmhouse featuring a private pool, jacuzzi and a huge garden with an organic vegetable farm.", // TODO: paste the full paragraph from the Figma frame / Airbnb listing
} as const;

export const rooms = {
  heading: "Three king bedrooms",
  list: [
    { name: "Bedroom 1", photo: photos.P10, text: "A spacious, air-conditioned bedroom with a king bed and TV.", features: ["1 king bed", "TV", "Split AC"] },
    { name: "Bedroom 2", photo: photos.P11, text: "A spacious, air-conditioned bedroom with a king bed and TV.", features: ["1 king bed", "TV", "Split AC"] },
    { name: "Bedroom 3", photo: photos.P12, text: "A spacious, air-conditioned bedroom with a king bed and TV.", features: ["1 king bed", "TV", "Split AC"] },
  ],
} as const;

/** `icon` names map to lucide-react icons in the Amenities section. */
export const amenities = {
  heading: "What this place offers",
  intro: "Everything on one list, as listed on Airbnb.",
  list: [
    { label: "Private pool", icon: "Waves" },
    { label: "Jacuzzi", icon: "Bubbles" },
    { label: "Rain dance area", icon: "CloudRain" },
    { label: "Wifi", icon: "Wifi" },
    { label: "Kitchenette", icon: "CookingPot" },
    { label: "Free parking on premises", icon: "Car" },
    { label: "Pets allowed", icon: "PawPrint" },
    { label: "TV in every bedroom", icon: "Tv" },
    { label: "Split AC", icon: "Snowflake" },
    { label: "Projector + sound system", icon: "Film" },
    { label: "Washing machine (paid)", icon: "WashingMachine" },
    { label: "Bath", icon: "Bath" },
    { label: "4 bathrooms", icon: "ShowerHead" },
    { label: "Outdoor dining area", icon: "UtensilsCrossed" },
    { label: "Organic vegetable farm", icon: "Leaf" },
    { label: "Exterior security cameras", icon: "Cctv" },
  ],
} as const;

export const reviews = {
  heading: "Rated 5.0 by every guest",
  list: [
    { name: "Khushboo", date: "August 2026", text: "The property has a beautiful, peaceful atmosphere…" }, // TODO: full review text
    { name: "Saiyam", date: "August 2026", text: "We celebrated a birthday party here and…" }, // TODO: full review text
    { name: "Piyush", date: "August 2026", text: "Beautiful Place With Superior Interior." }, // TODO: full review text
  ],
} as const;

export const location = {
  heading: "Boraj, on the outskirts of Jaipur",
  text: "Easy to reach by car, with ample free parking on the property.", // TODO: confirm against Figma text
} as const;

export const enquiry = {
  heading: "Tell us about your plans",
  intro:
    "Share your dates, group size and the occasion, and we will reply personally. There is no booking or payment on this site.",
} as const;
