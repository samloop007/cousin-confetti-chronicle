import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ChevronLeft, ChevronRight, Heart } from "lucide-react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { birthdayAssets } from "@/lib/birthday-assets";
import { birthdayContent } from "@/lib/birthday-content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `Happy Birthday, ${birthdayContent.recipientName} | A Little Keepsake` },
      {
        name: "description",
        content:
          "A personal birthday keepsake filled with photographs, a little birthday film, and a letter.",
      },
      { property: "og:title", content: `Happy Birthday, ${birthdayContent.recipientName}` },
      {
        property: "og:description",
        content: "A personal birthday keepsake made with love.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [surpriseOpen, setSurpriseOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
  const [galleryWidth, setGalleryWidth] = useState(0);
  const galleryRef = useRef<HTMLDivElement>(null);
  const name = birthdayContent.recipientName;

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;
    const observer = new ResizeObserver(([entry]) => {
      setGalleryWidth(entry.contentRect.width);
    });
    observer.observe(gallery);
    return () => observer.disconnect();
  }, []);

  const changePhoto = (direction: -1 | 1) => {
    setSelectedPhoto((current) => {
      if (current === null) return current;
      return (current + direction + birthdayAssets.photos.length) % birthdayAssets.photos.length;
    });
  };

  return (
    <main className={surpriseOpen ? "keepsake is-party-popping" : "keepsake"} id="home">
      <header className="masthead">
        <a className="masthead-mark" href="#home" aria-label="Back to the beginning">
          A little keepsake
        </a>
        <nav aria-label="Page sections">
          <a href="#photos">Photographs</a>
          <a href="#letter">The letter</a>
          <a href="#wishes">Wishes</a>
        </nav>
      </header>

      <section className="opening" aria-labelledby="birthday-title">
        <video
          className="opening-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={birthdayAssets.hero}
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src={birthdayAssets.backgroundVideo} type="video/mp4" />
        </video>
        <div className="opening-copy">
          <p className="eyebrow">{birthdayContent.heroEyebrow}</p>
          <h1 id="birthday-title">
            A day for
            <br />
            <em>{name}.</em>
          </h1>
          <p className="opening-note">{birthdayContent.introduction}</p>
          <button className="opening-link" type="button" onClick={() => setSurpriseOpen(true)}>
            <span>{birthdayContent.heroButton}</span>
            <span className="opening-link-icon" aria-hidden="true">
              <ArrowDown size={15} strokeWidth={1.5} />
            </span>
          </button>
          <span className="opening-byline">{birthdayContent.heroByline}</span>
        </div>

        <figure className="opening-photo">
          <img
            src={birthdayAssets.hero}
            alt="A portrait from the birthday photo collection"
            width={564}
            height={1000}
            fetchPriority="high"
          />
          <figcaption>
            <span>{birthdayContent.heroPhotoCaption}</span>
            <span>01</span>
          </figcaption>
        </figure>
        <div className="birthday-decor" aria-hidden="true">
          <div className="balloon-cluster">
            <span className="balloon balloon-rose" />
            <span className="balloon balloon-champagne" />
            <span className="balloon balloon-blush" />
          </div>
          <div className="birthday-cake">
            <span className="cake-candle candle-one" />
            <span className="cake-candle candle-two" />
            <span className="cake-candle candle-three" />
            <span className="cake-layer cake-layer-top" />
            <span className="cake-layer cake-layer-bottom" />
            <span className="cake-plate" />
          </div>
        </div>
        <span className="opening-index" aria-hidden="true">
          A / 01
        </span>
      </section>

      <section className="album" id="photos" aria-labelledby="photos-title">
        <div className="album-heading">
          <p className="eyebrow">{birthdayContent.gallery.eyebrow}</p>
          <div className="album-heading-row">
            <h2 id="photos-title">
              {birthdayContent.gallery.opening}
              <br />
              <em>{birthdayContent.gallery.emphasis}</em>
            </h2>
            <p>{birthdayContent.gallery.description}</p>
          </div>
        </div>

        <div className="album-grid" ref={galleryRef}>
          {birthdayAssets.photos.map((photo, index) => {
            const columns = galleryWidth > 0 && galleryWidth <= 760 ? 2 : 3;
            const gap = 14;
            const rowHeight = 8;
            const width = galleryWidth > 0 ? (galleryWidth - gap * (columns - 1)) / columns : 384;
            const rows = Math.max(
              1,
              Math.round((width * (photo.height / photo.width) + gap) / (rowHeight + gap)),
            );

            return (
              <figure
                className="album-photo"
                key={photo.src}
                style={{ gridRowEnd: `span ${rows}` }}
              >
                <button
                  className="album-photo-button"
                  type="button"
                  aria-label={`View photograph ${String(index + 1).padStart(2, "0")}`}
                  onClick={() => setSelectedPhoto(index)}
                >
                  <img
                    src={photo.src}
                    alt={`Photo memory ${String(index + 1).padStart(2, "0")}`}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              </figure>
            );
          })}
        </div>
        <p className="album-colophon">{birthdayContent.gallery.closing}</p>
      </section>

      <section className="letter-section" id="letter" aria-labelledby="letter-title">
        <article className="letter-sheet">
          <p className="eyebrow">02 / A few words for you</p>
          <p className="letter-greeting">Dear {name},</p>
          <h2 id="letter-title">
            {birthdayContent.letterHeading.opening}{" "}
            <em>{birthdayContent.letterHeading.emphasis}</em>
          </h2>
          {birthdayContent.letter.map((paragraph) => (
            <p className="letter-paragraph" key={paragraph}>
              {paragraph}
            </p>
          ))}
          <p className="letter-signature">With love,</p>
          <span className="letter-signoff">Your cousin</span>
        </article>
      </section>

      <section className="wishes-section" id="wishes" aria-labelledby="wishes-title">
        <div className="wishes-heading">
          <p className="eyebrow">03 / For the year ahead</p>
          <h2 id="wishes-title">{birthdayContent.wishesHeading}</h2>
          <p>{birthdayContent.wishesDescription}</p>
        </div>
        <div className="wishes-list">
          {birthdayContent.wishes.map((wish, index) => (
            <article className="wish" key={wish.title}>
              <span className="wish-index">{String(index + 1).padStart(2, "0")}</span>
              <h3>{wish.title}</h3>
              <p>{wish.message}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="closing" aria-labelledby="closing-title">
        <Heart className="closing-heart" size={20} strokeWidth={1.25} aria-hidden="true" />
        <p className="eyebrow">{birthdayContent.closing.eyebrow}</p>
        <h2 id="closing-title">
          {birthdayContent.closing.heading.split("\n").map((line, index) => (
            <span key={line}>
              {index > 0 && <br />}
              {line}
            </span>
          ))}
        </h2>
        <p className="closing-message">{birthdayContent.closing.message.replace("{name}", name)}</p>
        <a href="#home" className="closing-return">
          Back to the beginning <ArrowDown size={14} aria-hidden="true" />
        </a>
      </section>

      <footer className="page-footer">
        <span>Made with love, for {name}.</span>
        <span>December 2026</span>
      </footer>

      <Dialog open={surpriseOpen} onOpenChange={setSurpriseOpen}>
        <DialogContent className="surprise-dialog">
          <p className="eyebrow">{birthdayContent.surprise.eyebrow}</p>
          <DialogTitle>{birthdayContent.surprise.heading.replace("{name}", name)}</DialogTitle>
          <DialogDescription>{birthdayContent.surprise.message}</DialogDescription>
          <DialogClose className="surprise-dismiss">Keep exploring</DialogClose>
        </DialogContent>
      </Dialog>

      <Dialog
        open={selectedPhoto !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedPhoto(null);
        }}
      >
        <DialogContent
          className="photo-lightbox"
          aria-describedby="photo-caption"
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              changePhoto(-1);
            } else if (event.key === "ArrowRight") {
              event.preventDefault();
              changePhoto(1);
            }
          }}
        >
          {selectedPhoto !== null && (
            <>
              <DialogTitle className="visually-hidden">
                Photograph {String(selectedPhoto + 1).padStart(2, "0")} of{" "}
                {birthdayAssets.photos.length}
              </DialogTitle>
              <div className="lightbox-viewer">
                <button
                  className="lightbox-arrow lightbox-prev"
                  type="button"
                  aria-label="Previous photograph"
                  onClick={() => changePhoto(-1)}
                >
                  <ChevronLeft size={22} />
                </button>
                <img
                  className="lightbox-image"
                  src={birthdayAssets.photos[selectedPhoto].src}
                  alt={`Photo memory ${String(selectedPhoto + 1).padStart(2, "0")}`}
                  width={birthdayAssets.photos[selectedPhoto].width}
                  height={birthdayAssets.photos[selectedPhoto].height}
                />
                <button
                  className="lightbox-arrow lightbox-next"
                  type="button"
                  aria-label="Next photograph"
                  onClick={() => changePhoto(1)}
                >
                  <ChevronRight size={22} />
                </button>
              </div>
              <DialogDescription id="photo-caption" className="lightbox-caption">
                {String(selectedPhoto + 1).padStart(2, "0")} <span>/</span>{" "}
                {String(birthdayAssets.photos.length).padStart(2, "0")}
              </DialogDescription>
            </>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}
