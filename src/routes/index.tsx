import { createFileRoute } from "@tanstack/react-router";

import { birthdayAssets } from "@/lib/birthday-assets";

// Change this one value when you know her name.
const RECIPIENT_NAME = "Cousin";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Happy Birthday, Cousin | A Little Keepsake" },
      {
        name: "description",
        content:
          "A heartfelt birthday note, personal photos, and little video memories for a wonderful cousin.",
      },
      { property: "og:title", content: "Happy Birthday, Cousin" },
      {
        property: "og:description",
        content: "A keepsake birthday wish made with love for a wonderful cousin.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="birthday-page">
      <header className="topbar">
        <a className="topbar-brand" href="#home">
          <span className="brand-mark" aria-hidden="true">
            ✷
          </span>
          <span>For you, with love</span>
        </a>
        <span className="topbar-note">A birthday keepsake</span>
        <a className="topbar-link" href="#photos">
          <span>Little moments</span>
          <span aria-hidden="true">↘</span>
        </a>
      </header>

      <section className="birthday-hero" id="home" aria-labelledby="birthday-title">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            A little something, just for you
          </p>
          <h1 id="birthday-title">
            Happy
            <br />
            Birthday,
            <br />
            <em>{RECIPIENT_NAME}</em>
          </h1>
          <p className="hero-deck">
            To a wonderful cousin whose kindness and warmth make our family
            brighter. Today is all about celebrating you.
          </p>
          <a className="birthday-button" href="#birthday-note">
            <span>Read your birthday note</span>
            <span className="button-arrow" aria-hidden="true">
              ↓
            </span>
          </a>
          <p className="hero-signature">
            <span className="signature-rule" aria-hidden="true" />
            From your cousin, with love
          </p>
        </div>

        <div className="hero-art">
          <div className="hero-photo-label">
            <span>A day to celebrate you</span>
            <span aria-hidden="true">✦</span>
          </div>
          <div className="hero-photo-frame">
            <img
              className="hero-portrait"
              src={birthdayAssets.hero}
              alt="Her in a bright pink outfit, enjoying a sunny moment outdoors"
              width={568}
              height={1012}
              fetchPriority="high"
            />
          </div>
          <div className="hero-photo-foot">
            <span>one of a kind</span>
            <span aria-hidden="true">✽</span>
          </div>
          <div className="hero-stamp" aria-hidden="true">
            <span>You are</span>
            <strong>so loved</strong>
          </div>
        </div>
      </section>

      <section className="letter-section" id="birthday-note" aria-labelledby="note-title">
        <div className="letter-inner">
          <p className="section-kicker">01 / A note from the heart</p>
          <article className="letter-card">
            <span className="letter-ornament" aria-hidden="true">
              ✦
            </span>
            <p className="letter-salutation">Dear {RECIPIENT_NAME},</p>
            <h2 id="note-title">
              Today, we celebrate <em>you.</em>
            </h2>
            <p className="letter-body">
              Your kindness, grace, and the warmth you bring to our family make
              you truly special. I hope the year ahead is filled with good
              health, peaceful days, bright new memories, and all the happiness
              you deserve.
            </p>
            <p className="letter-body">
              I feel so fortunate to have you as my cousin. I hope you feel just
              how loved and appreciated you are today and every day.
            </p>
            <div className="letter-signoff">
              <span>With love and warm wishes,</span>
              <strong>Your cousin</strong>
            </div>
          </article>
        </div>
      </section>

      <section className="photos-section" id="photos" aria-labelledby="photos-title">
        <div className="section-heading">
          <div>
            <p className="section-kicker">02 / Keepsakes</p>
            <h2 id="photos-title">
              Little moments, <em>big love.</em>
            </h2>
          </div>
          <p className="section-description">
            A few memories to keep close, and a reminder of how special you are.
          </p>
        </div>
        <div className="photo-grid">
          {birthdayAssets.photos.map((photo, index) => {
            const number = String(index + 1).padStart(2, "0");

            return (
              <figure className="photo-tile" key={photo}>
                <img
                  src={photo}
                  alt={`Birthday keepsake photo ${number}`}
                  width={568}
                  height={1012}
                  loading="lazy"
                />
                <figcaption>Memory {number}</figcaption>
              </figure>
            );
          })}
        </div>
      </section>

      <section className="video-section" aria-labelledby="video-title">
        <div className="video-inner">
          <div className="video-heading">
            <div>
              <p className="section-kicker">03 / Little glimpses</p>
              <h2 id="video-title">Moments in motion</h2>
            </div>
            <p className="section-description">
              Press play whenever you feel like revisiting a little moment.
            </p>
          </div>
          <div className="video-grid">
            {birthdayAssets.videos.map((video, index) => {
              const number = String(index + 1).padStart(2, "0");

              return (
                <article className="video-card" key={video.source}>
                  <div className="video-frame">
                    <video
                      controls
                      playsInline
                      preload="none"
                      poster={video.poster}
                      width={352}
                      height={624}
                      aria-label={`Personal video memory ${number}`}
                    >
                      <source src={video.source} type="video/mp4" />
                      Your browser does not support video playback.
                    </video>
                  </div>
                  <div className="video-caption">
                    <span>A little moment</span>
                    <span>{number}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="birthday-footer">
        <span>A day made brighter because you are in it.</span>
        <span className="footer-note">With love, always.</span>
      </footer>
    </main>
  );
}