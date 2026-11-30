'use client'
import React from 'react'
import { useState } from 'react'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import Image from 'next/image'
import styles from './GameTheory.module.css'

export default function ThoughtGalleryLightbox({ images, title, copy }) {
  const [index, setIndex] = useState(-1);
  
      // The enlarged image gets the full story as its alt text, so screen
      // reader users hear it inside the lightbox too.
      const slides = images.map((img) => ({
          src: img.src,
          alt: [img.alt, img.text].filter(Boolean).join(". "),
          width: img.width,
          height: img.height
      }));

        const highlighted = copy.replace(
          /BE/gi,
          `<span style="color: var(--red)">BE</span>`,
        );


  return (
      <div className={styles.gallery}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
        <p 
            className={styles.meta}
            dangerouslySetInnerHTML={{ __html: highlighted }} 
            />
      </div>
      <div className={styles.grid}>
        {images.map(function (img, idx) {
            return (
                <React.Fragment key={idx}>
                <button
                    type="button"
                    className={styles.tile}
                    aria-label={`Enlarge: ${img.alt || `image ${idx + 1} of ${images.length}`}`}
                    onClick={function () {
                        setIndex(idx);
                    }}
                >
                    <Image
                        src={img.src}
                        alt=""
                        width={400} // thumbnail size
                        height={300}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 20vw"
                        className={styles.image}
                        placeholder="blur"
                        blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAErgH3Xv0Z3QAAAABJRU5ErkJggg=="
                    />
                </button>
                {/* Full text of the image, read by screen readers only */}
                {img.text && <p className="visually-hidden">{img.text}</p>}
                </React.Fragment>
                )})}
            
      </div>
    
      
    <Lightbox
        open={index >= 0}
        close={function () {
          setIndex(-1);
        }}
        slides={slides}
        index={index}
    />
    </div>
  )
}
