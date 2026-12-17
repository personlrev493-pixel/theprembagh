"use client";

import Lightbox, { type Slide } from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

/** Full-screen photo viewer. Loaded on demand by Gallery. */
export default function GalleryLightbox({ index, close, slides }: { index: number; close: () => void; slides: Slide[] }) {
  return <Lightbox open index={index} close={close} slides={slides} styles={{ container: { backgroundColor: "var(--color-leaf)" } }} />;
}
