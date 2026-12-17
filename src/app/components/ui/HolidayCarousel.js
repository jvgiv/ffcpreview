"use client";

import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import Inline from "yet-another-react-lightbox/plugins/inline";
import "yet-another-react-lightbox/styles.css";

// The slides are pictures of text, so the alt text carries the full wording.
const slides = [
  {
    src: "/holiday/holiday1.png",
    alt: "Gift tag with a red bow. To: The Grandkids. From: Grandma and Grandpa, for Growin' Up's Sake. Swipe to see what's inside.",
  },
  {
    src: "/holiday/holiday2.png",
    alt: "What's inside: an entire year of finding their bearings. CaddyBook of Orientation, to identify and clarify their unique circumstances and perspective. Far Flung Treasure Map, to show what they own, where it is, what they owe, and to whom. DogStar Definitions, to provide plain-spoken explanations of 650+ terms about money matters. Inquiry-Response Loop, to answer their real questions with fiduciary care all year long.",
  },
  {
    src: "/holiday/holiday3.png",
    alt: "Holiday gift offer: 10% off any Orientation given as a gift. 50% off regular price for each additional gift to the same household. Call to gift: 401.596.0193. Far Flung Change provides financial orientation only, not financial advice.",
  },
];

// next/image serves resized copies instead of the multi-megabyte originals.
function renderSlide({ slide }) {
  return (
    <Image
      src={slide.src}
      alt={slide.alt}
      fill
      sizes="(max-width: 640px) 100vw, 600px"
      loading="eager"
      draggable={false}
      style={{ objectFit: "contain" }}
    />
  );
}

export default function HolidayCarousel() {
  return (
    <Lightbox
      slides={slides}
      plugins={[Inline]}
      inline={{
        style: {
          width: "100%",
          maxWidth: 600,
          aspectRatio: "1 / 1",
          margin: "1.5rem auto",
        },
      }}
      carousel={{ padding: 0, spacing: 0 }}
      render={{ slide: renderSlide }}
      styles={{
        // Smaller arrows on phones so they stay in the margin, off the text.
        root: { "--yarl__icon_size": "clamp(16px, 3.5vw, 32px)" },
        container: { backgroundColor: "transparent" },
        // Dark circles keep the white arrows visible on the cream slide.
        button: {
          backgroundColor: "rgba(10, 10, 10, 0.65)",
          borderRadius: "50%",
          padding: "clamp(4px, 1vw, 6px)",
          margin: "clamp(0px, calc(1vw - 4px), 6px)",
          filter: "none",
        },
      }}
    />
  );
}
