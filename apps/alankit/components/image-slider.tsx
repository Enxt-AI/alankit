"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface ImageSliderProps extends React.HTMLAttributes<HTMLDivElement> {
  images: string[];
  interval?: number;
  alt?: string;
  showDots?: boolean;
}

const ImageSlider = React.forwardRef<HTMLDivElement, ImageSliderProps>(
  (
    {
      images,
      interval = 5000,
      alt = "",
      showDots = true,
      className,
      ...props
    },
    ref,
  ) => {
    const [currentIndex, setCurrentIndex] = React.useState(0);
    const reduceMotion = useReducedMotion();
    const count = images.length;

    // Preload every slide so the first transition never flashes an empty frame.
    React.useEffect(() => {
      for (const src of images) {
        const image = new window.Image();
        image.src = src;
      }
    }, [images]);

    React.useEffect(() => {
      if (count <= 1 || reduceMotion) return;

      const timer = window.setInterval(() => {
        if (document.hidden) return;
        setCurrentIndex((prevIndex) => (prevIndex + 1) % count);
      }, interval);

      return () => window.clearInterval(timer);
      // Reset the timer whenever the slide changes manually.
    }, [count, interval, reduceMotion, currentIndex]);

    if (count === 0) return null;

    const safeIndex = currentIndex % count;
    const offset = reduceMotion ? 0 : 48;

    return (
      <div
        ref={ref}
        className={cn(
          "relative h-full w-full overflow-hidden bg-background",
          className,
        )}
        {...props}
      >
        <AnimatePresence initial={false}>
          <motion.img
            key={safeIndex}
            src={images[safeIndex]}
            alt={alt ? `${alt} ${safeIndex + 1}` : ""}
            aria-hidden={alt ? undefined : true}
            initial={{ opacity: 0, transform: `translateX(${offset}px)` }}
            animate={{ opacity: 1, transform: "translateX(0px)" }}
            exit={{ opacity: 0, transform: `translateX(-${offset}px)` }}
            transition={{
              duration: reduceMotion ? 0.2 : 0.7,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="absolute inset-0 h-full w-full object-cover"
            draggable={false}
          />
        </AnimatePresence>

        {showDots && count > 1 && (
          <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
            {images.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={safeIndex === index ? "true" : undefined}
                className={cn(
                  "h-2 w-2 rounded-full transition-colors duration-200",
                  safeIndex === index
                    ? "bg-white"
                    : "bg-white/50 hover:bg-white",
                )}
              />
            ))}
          </div>
        )}
      </div>
    );
  },
);

ImageSlider.displayName = "ImageSlider";

export { ImageSlider };
export type { ImageSliderProps };
