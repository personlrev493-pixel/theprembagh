/**
 * The 19 photo slots from the Figma shot list (page "00 · Read me + photo list").
 *
 * To add a photo: save it in /public/images with the file name below,
 * then set `ready: true`. Until then the site shows a labelled placeholder
 * in that slot, like the Figma file does.
 */

export type PhotoId =
  | "P01" | "P02" | "P03" | "P04" | "P05" | "P06" | "P07" | "P08" | "P09" | "P10"
  | "P11" | "P12" | "P13" | "P14" | "P15" | "P16" | "P17" | "P18" | "P19";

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

const p = (
  id: PhotoId,
  file: string,
  alt: string,
  brief: string,
  usedIn: string,
): Photo => ({ id, src: `/images/${file}`, alt, brief, usedIn, ready: false });

export const photos: Record<PhotoId, Photo> = {
  P01: p("P01", "p01-hero-pool.jpg", "The private pool with the farmhouse behind at golden hour", "Wide shot of the private pool with the farmhouse behind, golden hour/dusk (landscape, 2400px+)", "Hero, gallery"),
  P02: p("P02", "p02-hero-garden.jpg", "The huge lawn and garden", "The huge lawn & garden, wide angle", "Hero"),
  P03: p("P03", "p03-hero-house.jpg", "The farmhouse facade and entrance gate", "Farmhouse facade / entrance gate", "Hero"),
  P04: p("P04", "p04-pool.jpg", "Clean blue water in the private pool", "Private pool - close, clean blue water", "Highlights"),
  P05: p("P05", "p05-jacuzzi.jpg", "The jacuzzi", "Jacuzzi", "Highlights, gallery"),
  P06: p("P06", "p06-rain-dance.jpg", "The rain dance area", "Rain dance area (ideally in use)", "Highlights"),
  P07: p("P07", "p07-organic-farm.jpg", "Organic vegetable beds on the farm", "Organic vegetable farm beds", "Highlights, gallery"),
  P08: p("P08", "p08-outdoor-dining.jpg", "The outdoor dining table, set for a meal", "Outdoor dining area, table set", "Highlights, gallery"),
  P09: p("P09", "p09-projector-room.jpg", "The projector room with the screen on", "Projector room, screen on, lights low", "Highlights"),
  P10: p("P10", "p10-bedroom-1.jpg", "Bedroom 1 with a king bed and TV", "Bedroom 1 - king bed + TV in frame", "Rooms"),
  P11: p("P11", "p11-bedroom-2.jpg", "Bedroom 2 with a king bed and TV", "Bedroom 2 - king bed + TV in frame", "Rooms, gallery"),
  P12: p("P12", "p12-bedroom-3.jpg", "Bedroom 3 with a king bed and TV", "Bedroom 3 - king bed + TV in frame", "Rooms"),
  P13: p("P13", "p13-bathroom.jpg", "Bathroom with a step-free shower", "Bathroom (step-free shower)", "Gallery"),
  P14: p("P14", "p14-kitchenette.jpg", "The kitchenette", "Kitchenette", "Story, gallery"),
  P15: p("P15", "p15-living-area.jpg", "Living area detail", "Interior / living-area detail", "Story"),
  P16: p("P16", "p16-garden-detail.jpg", "Flowers, trees and pathways in the garden", "Garden detail - flowers, trees, pathways", "Story, gallery"),
  P17: p("P17", "p17-evening-lights.jpg", "The farmhouse in the evening with the lights on", "Evening/night shot with lights on", "Gallery"),
  P18: p("P18", "p18-hosts.jpg", "Hosts Heena and Manish", "Hosts Heena & Manish (optional, with permission)", "Story host card"),
  P19: p("P19", "p19-driveway.jpg", "The driveway and parking area", "Driveway / parking area", "Gallery"),
};

/** Hero slideshow order (Figma: P01 → P02 → P03). */
export const heroSlides = [
  { photo: photos.P01, label: "Pool" },
  { photo: photos.P02, label: "Garden" },
  { photo: photos.P03, label: "House" },
];

/** Gallery masonry, column by column as in the Figma frame. */
export const galleryColumns: Photo[][] = [
  [photos.P01, photos.P13, photos.P19],
  [photos.P17, photos.P08],
  [photos.P11, photos.P07, photos.P05],
];
