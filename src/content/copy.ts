/**
 * Page copy, taken from the Figma design (Look B · Garden Fresh).
 * Edit text here rather than inside the components.
 */
import { photos } from "./photos";

export const hero = {
  headline: ["Slow, sunny days", "at The Prem Bagh"],
  subline:
    "A farm stay in Boraj, just outside Jaipur, for up to 8 guests. Private pool, Jacuzzi, a huge garden and an organic vegetable farm.",
  sublineShort: "A farm stay in Boraj, just outside Jaipur, for up to 8 guests.",
} as const;

export const highlights = {
  heading: "Made for big families, long lunches and birthdays",
  intro:
    "Swim, dance in the rain, pick vegetables from the farm and end the night with a film in the projector room.",
  tiles: [
    { key: "pool", title: "Large private pool", text: "Clean, big and all yours for lazy afternoons.", photo: photos.P04 },
    { key: "jacuzzi", title: "Jacuzzi", photo: photos.P05 },
    { key: "rain", title: "Rain dance area", photo: photos.P06 },
    { key: "garden", title: "Huge garden and organic farm", text: "Wander the lawns and pick fresh vegetables.", photo: photos.P07 },
    { key: "dining", title: "Outdoor dining", photo: photos.P08 },
    { key: "projector", title: "Projector room", text: "Projector and sound system for movie nights.", photo: photos.P09 },
  ],
  facts: "Sleeps 8 across three bedrooms, each with a king bed. Four bathrooms.",
} as const;

export const story = {
  quote: "The property has a beautiful, peaceful ambience that makes you feel relaxed the moment you arrive.",
  quoteBy: "Khushboo, guest in August 2026",
  photos: [photos.P14, photos.P16, photos.P15],
  hostRole: "Your host and caretaker",
  body:
    "Escape to our spacious farmhouse featuring a large private pool, Jacuzzi, rain dance area, huge garden and an organic vegetable farm. Perfect for large families and groups, it offers 3 spacious bedrooms with TVs, a projector room with sound system for movie nights, a kitchenette with basic essentials, and ample parking. Enjoy nature, comfort, and unforgettable moments all in one place.",
} as const;

const roomText = "A spacious, air-conditioned bedroom with a king bed and its own TV.";

export const rooms = {
  heading: "Three king bedrooms",
  list: [
    { name: "Bedroom 1", photos: [photos.P10], text: roomText, features: ["1 king bed", "TV", "Split AC"] },
    { name: "Bedroom 2", photos: [photos.P11], text: roomText, features: ["1 king bed", "TV", "Split AC"] },
    { name: "Bedroom 3", photos: [photos.P12], text: roomText, features: ["1 king bed", "TV", "Split AC"] },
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

export const gallery = {
  heading: "Take a look around",
} as const;

export const instagram = {
  heading: "Follow along on Instagram",
  intro: "Reels and posts from recent stays, pulled straight from our account.",
} as const;

export const reviews = {
  heading: "Rated 5.0 by every guest",
  list: [
    {
      name: "Khushboo",
      date: "August 2026",
      tone: "haldi",
      text: "The property has a beautiful, peaceful ambience that makes you feel relaxed the moment you arrive. A special mention to our host, Heena, and caretaker, Manish.",
    },
    {
      name: "Saiyam",
      date: "August 2026",
      tone: "sage",
      text: "We celebrated a birthday party here and everything was absolutely top-notch. The pool was very clean, the garden was huge and beautifully maintained.",
    },
    { name: "Piyush", date: "August 2026", tone: "white", text: "Beautiful Place With Superior Interior." },
  ],
} as const;

export const location = {
  heading: "Boraj, on the outskirts of Jaipur",
  text: "Easy to reach by car, with ample free parking on the property.",
} as const;

export const enquiry = {
  heading: "Tell us about your plans",
  intro:
    "Share your dates, group size and the occasion, and we will reply personally. There is no booking or payment on this site.",
  sent: "Thanks, your enquiry is on its way. We'll get back to you soon.",
} as const;
