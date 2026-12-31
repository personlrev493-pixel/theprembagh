/**
 * The photo slots: P01–P18 from the Figma shot list (page "00 · Read me + photo list";
 * P08 outdoor dining and P19 driveway were dropped, the farmhouse has neither),
 * plus P20–P29 extras for the gallery and highlights.
 *
 * To add a photo: save it in /public/images with the file name below,
 * then add its id to the `ready` set. Until then the site shows a labelled placeholder
 * in that slot, like the Figma file does.
 */

export type PhotoId =
  | "P01" | "P02" | "P03" | "P04" | "P05" | "P06" | "P07" | "P09" | "P10"
  | "P11" | "P12" | "P13" | "P14" | "P15" | "P16" | "P17" | "P18" | "P20" | "P21" | "P22" | "P23" | "P24" | "P25" | "P26" | "P27" | "P28" | "P29";

export type Photo = {
  id: PhotoId;
  src: string;
  alt: string;
  /** What to shoot, from the Figma shot list. */
  brief: string;
  /** Where it is used on the page. */
  usedIn: string;
  ready: boolean;
};

/** Slots that have a real photo in /public/images. Everything else shows a placeholder. */
const ready = new Set<PhotoId>([
  "P01", "P02", "P03", "P04", "P05", "P06", "P07", "P09", "P10", "P11", "P12",
  "P13", "P14", "P15", "P16", "P17", "P20", "P21", "P22", "P23", "P24", "P25", "P26", "P27", "P28", "P29",
]);

const p = (
  id: PhotoId,
  file: string,
  alt: string,
  brief: string,
  usedIn: string,
): Photo => ({ id, src: `/images/${file}`, alt, brief, usedIn, ready: ready.has(id) });

export const photos: Record<PhotoId, Photo> = {
  P01: p("P01", "p01-hero-pool.jpg", "The private pool lit up at night with the farmhouse glowing behind it", "Wide shot of the private pool with the farmhouse behind, golden hour/dusk (landscape, 2400px+)", "Hero, gallery"),
  P02: p("P02", "p02-hero-garden.jpg", "The huge lawn and garden, with trees and a carved stone railing", "The huge lawn & garden, wide angle", "Hero"),
  P03: p("P03", "p03-hero-house.jpg", "The red-and-cream farmhouse seen across the garden", "Farmhouse facade / entrance gate", "Hero"),
  P04: p("P04", "p04-pool.jpg", "The private pool beside the wooden deck", "Private pool - close, clean blue water", "Highlights"),
  P05: p("P05", "p05-jacuzzi.jpg", "The jacuzzi tub for two", "Jacuzzi", "Highlights, gallery"),
  P06: p("P06", "p06-rain-dance.jpg", "The rain dance area: a pergola over a chequered dance floor on the wooden deck", "Rain dance area (ideally in use)", "Highlights"),
  P07: p("P07", "p07-organic-farm.jpg", "Organic cabbage and vegetable beds on the farm", "Organic vegetable farm beds", "Highlights, gallery"),
  P09: p("P09", "p09-projector-room.jpg", "The projector room with a big screen and sofas", "Projector room, screen on, lights low", "Highlights"),
  P10: p("P10", "p10-bedroom-1.jpg", "Bedroom 1 with a king bed and a balcony door", "Bedroom 1 - king bed + TV in frame", "Rooms"),
  P11: p("P11", "p11-bedroom-2.jpg", "Bedroom 2 with a king bed, writing desk and seating", "Bedroom 2 - king bed + TV in frame", "Rooms, gallery"),
  P12: p("P12", "p12-bedroom-3.jpg", "Bedroom 3 with a king bed, writing desk and seating", "Bedroom 3 - king bed + TV in frame", "Rooms"),
  P13: p("P13", "p13-bathroom.jpg", "Bathroom with a glass-screen, step-free shower", "Bathroom (step-free shower)", "Gallery"),
  P14: p("P14", "p14-kitchenette.jpg", "The kitchenette", "Kitchenette", "Story, gallery"),
  P15: p("P15", "p15-living-area.jpg", "A cosy corner with a sofa and The Prem Bagh sign", "Interior / living-area detail", "Story"),
  P16: p("P16", "p16-garden-detail.jpg", "White daisies and a stone fountain in the garden", "Garden detail - flowers, trees, pathways", "Story, gallery"),
  P17: p("P17", "p17-evening-lights.jpg", "The farmhouse balcony in the evening with the lights on", "Evening/night shot with lights on", "Gallery"),
  P18: p("P18", "p18-hosts.jpg", "Hosts Hina and Rewant Chandra Maurya", "Hosts Hina & Rewant Chandra Maurya (optional, with permission)", "Story host card"),
  P20: p("P20", "p20-farm-aerial.jpg", "The farm rows and the pool seen from above", "Extra: farm and pool from above", "Gallery"),
  P21: p("P21", "p21-palm-garden.jpg", "Palm trees in a stone-edged flower bed", "Extra: palm and flower bed", "Gallery"),
  P22: p("P22", "p22-balcony-view.jpg", "The lawn, trees and pool seen from the balcony", "Extra: view from the balcony", "Highlights"),
  P23: p("P23", "p23-pool-deck.jpg", "The wooden deck beside the pool at dusk", "Extra: pool deck", "Gallery"),
  P24: p("P24", "p24-hibiscus.jpg", "A hibiscus bush in bloom on the lawn", "Extra: hibiscus", "Gallery"),
  P25: p("P25", "p25-garden-path.jpg", "A paved path along the garden railing", "Extra: garden path", "Gallery"),
  P26: p("P26", "p26-night-garden.jpg", "The garden lit up at night", "Extra: garden at night", "Lightbox"),
  P27: p("P27", "p27-projector-room-2.jpg", "Another view of the projector room", "Extra: projector room", "Gallery"),
  P28: p("P28", "p28-kitchen-corner.jpg", "The kitchenette sink, kettle and fridge by the window", "Extra: kitchen corner", "Lightbox"),
  P29: p("P29", "p29-bathroom-vanity.jpg", "Bathroom vanity with a round mirror", "Extra: bathroom vanity", "Lightbox"),
};

/** Hero slideshow order (Figma: P01 → P02 → P03). */
export const heroSlides = [
  { photo: photos.P01, label: "Pool" },
  { photo: photos.P02, label: "Garden" },
  { photo: photos.P03, label: "House" },
];

/** Gallery masonry, column by column as in the Figma frame. */
export const galleryColumns: Photo[][] = [
  [photos.P01, photos.P25, photos.P13, photos.P24],
  [photos.P17, photos.P21, photos.P27, photos.P20],
  [photos.P11, photos.P07, photos.P05, photos.P23],
];
