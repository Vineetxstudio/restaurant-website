import { IMG, img } from "./images";

export interface GalleryImage {
  src: string;
  alt: string;
  span: "tall" | "wide" | "square";
}

export const GALLERY_IMAGES: GalleryImage[] = [
  { src: img(IMG.galleryFood1), alt: "Traditional thali with roti, dal, and chutney", span: "tall" },
  { src: img(IMG.galleryInterior1), alt: "Warm, bamboo-screened dining room at EMBER", span: "wide" },
  { src: img(IMG.galleryChef1), alt: "Chef Arjun Mehra at the pass", span: "square" },
  { src: img(IMG.galleryFire1), alt: "Live-fire skewers over charcoal in the EMBER kitchen", span: "square" },
  { src: img(IMG.galleryIngredients1), alt: "Seasonal produce used across the EMBER menu", span: "tall" },
  { src: img(IMG.galleryInterior2), alt: "Moody lounge seating in the main dining room", span: "wide" },
  { src: img(IMG.galleryFood2), alt: "Roti and slow-cooked dal, EMBER-style", span: "square" },
  { src: img(IMG.galleryInterior3), alt: "Warm, pendant-lit dining room at EMBER", span: "tall" },
  { src: img(IMG.galleryFood3), alt: "A slow-cooked curry, finished tableside", span: "wide" },
  { src: img(IMG.galleryInterior4), alt: "An intimate table set for the evening", span: "square" },
  { src: img(IMG.galleryFood4), alt: "Ember Biryani, dum-sealed and served family style", span: "tall" },
  { src: img(IMG.galleryDining1), alt: "Guests dining at EMBER in the evening light", span: "wide" },
];
