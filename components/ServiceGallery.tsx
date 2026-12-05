"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ServicePhoto } from "./serviceGalleries";
import styles from "./ServiceGallery.module.css";

type ServiceGalleryProps = {
  title: string;
  photos: ServicePhoto[];
  layout: "portrait" | "pair";
};

const controlClassName =
  "inline-flex h-11 min-w-11 shrink-0 items-center justify-center border border-white/20 text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f0a45f] motion-reduce:transition-none";

export function ServiceGallery({ title, photos, layout }: ServiceGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const titleId = useId();
  const captionId = useId();
  const isOpen = selectedIndex !== null;
  const selectedPhoto = selectedIndex === null ? null : photos[selectedIndex];
  const visiblePhotos = photos.slice(0, layout === "pair" ? 2 : 3);

  useEffect(() => {
    if (!isOpen) return;
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog?.showModal();
    closeRef.current?.focus();

    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  function openPhoto(index: number, trigger: HTMLButtonElement) {
    triggerRef.current = trigger;
    setSelectedIndex(index);
  }

  function navigate(direction: number) {
    setSelectedIndex(current => current === null ? null : (current + direction + photos.length) % photos.length);
  }

  return (
    <>
      <div>
        <div className={`${styles.composition} ${styles[layout]}`}>
          {visiblePhotos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              className={styles.photo}
              style={layout === "pair" ? { flex: `${photo.width / photo.height} 1 0%` } : undefined}
              aria-label={`View photograph ${index + 1} of ${photos.length}: ${photo.alt}`}
              aria-haspopup="dialog"
              onClick={event => openPhoto(index, event.currentTarget)}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 1023px) 60vw, (max-width: 1343px) 30vw, 360px"
                className="h-auto w-full"
              />
            </button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
          <span className="text-white/52">Site photographs</span>
          <button
            type="button"
            className="inline-flex min-h-11 items-center gap-2 font-semibold text-[#f0a45f] transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f0a45f] motion-reduce:transition-none"
            aria-haspopup="dialog"
            aria-label={`View all ${photos.length} photographs for ${title}`}
            onClick={event => openPhoto(0, event.currentTarget)}
          >
            View all {photos.length} photographs
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby={titleId}
        aria-describedby={captionId}
        data-lenis-prevent
        onClose={() => setSelectedIndex(null)}
        onCancel={() => setSelectedIndex(null)}
        onClick={event => { if (event.target === event.currentTarget) setSelectedIndex(null); }}
        onKeyDown={event => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            navigate(event.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        {selectedPhoto && selectedIndex !== null ? (
          <>
            <div className="mx-auto flex w-full max-w-7xl shrink-0 items-center justify-between gap-4 pb-4">
              <h2 id={titleId} className="text-base font-bold sm:text-xl">{title}</h2>
              <button ref={closeRef} type="button" className={controlClassName} aria-label="Close photograph gallery" onClick={() => setSelectedIndex(null)}>
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <figure className="mx-auto flex min-h-0 w-full max-w-7xl flex-1 flex-col">
              <div className="relative min-h-0 flex-1">
                <Image
                  key={selectedPhoto.src}
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt}
                  fill
                  sizes="(max-width: 767px) 100vw, 90vw"
                  loading="eager"
                  className="object-contain"
                />
              </div>
              <figcaption id={captionId} className="mt-4 text-center text-sm leading-6 text-white/76" aria-live="polite" aria-atomic="true">
                {selectedPhoto.alt}
                <span className="mt-1 block font-semibold text-[#f0a45f]">{selectedIndex + 1} / {photos.length}</span>
              </figcaption>
            </figure>
            <div className="mx-auto mt-4 flex w-full max-w-7xl shrink-0 items-center justify-center gap-4">
              <button type="button" className={`${controlClassName} gap-2 px-4`} aria-label="Previous photograph" onClick={() => navigate(-1)}>
                <ChevronLeft className="h-5 w-5" aria-hidden="true" /><span className="text-sm font-semibold">Previous</span>
              </button>
              <button type="button" className={`${controlClassName} gap-2 px-4`} aria-label="Next photograph" onClick={() => navigate(1)}>
                <span className="text-sm font-semibold">Next</span><ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </>
        ) : null}
      </dialog>
    </>
  );
}
