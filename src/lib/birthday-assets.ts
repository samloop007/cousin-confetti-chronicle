const mediaPath = (filename: string) =>
  `/birthday-media/${filename.split(" ").map(encodeURIComponent).join("%20")}`;

export const birthdayAssets = {
  hero: mediaPath("WhatsApp Image 2026-12-20 at 4.08.19 AM.jpeg"),
  photos: [
    { filename: "WhatsApp Image 2026-12-20 at 4.08.02 AM.jpeg", width: 720, height: 1280 },
    { filename: "WhatsApp Image 2026-12-20 at 4.08.04 AM.jpeg", width: 373, height: 466 },
    { filename: "WhatsApp Image 2026-12-20 at 4.08.19 AM (1).jpeg", width: 564, height: 1000 },
    { filename: "WhatsApp Image 2026-12-20 at 4.08.03 AM.jpeg", width: 540, height: 960 },
    { filename: "WhatsApp Image 2026-12-20 at 4.08.05 AM.jpeg", width: 900, height: 1600 },
    { filename: "WhatsApp Image 2026-12-20 at 4.08.04 AM (1).jpeg", width: 750, height: 1334 },
    { filename: "WhatsApp Image 2026-12-20 at 4.08.09 AM.jpeg", width: 503, height: 522 },
    { filename: "WhatsApp Image 2026-12-20 at 4.08.14 AM.jpeg", width: 540, height: 960 },
    { filename: "WhatsApp Image 2026-12-20 at 4.08.18 AM.jpeg", width: 540, height: 960 },
    { filename: "WhatsApp Image 2026-12-20 at 4.08.17 AM.jpeg", width: 540, height: 960 },
    { filename: "WhatsApp Image 2026-12-20 at 4.08.03 AM (1).jpeg", width: 546, height: 546 },
    { filename: "WhatsApp Image 2026-12-20 at 4.08.20 AM (1).jpeg", width: 638, height: 1136 },
    { filename: "WhatsApp Image 2026-12-20 at 4.08.03 AM (2).jpeg", width: 720, height: 1280 },
    { filename: "WhatsApp Image 2026-12-20 at 4.08.07 AM.jpeg", width: 540, height: 960 },
    { filename: "WhatsApp Image 2026-12-20 at 4.08.05 AM (1).jpeg", width: 1024, height: 1536 },
    { filename: "WhatsApp Image 2026-12-20 at 4.08.11 AM.jpeg", width: 1024, height: 1536 },
    { filename: "WhatsApp Image 2026-12-20 at 4.08.12 AM.jpeg", width: 1024, height: 1536 },
    { filename: "WhatsApp Image 2026-12-20 at 4.08.15 AM.jpeg", width: 1024, height: 1536 },
    { filename: "WhatsApp Image 2026-12-20 at 4.08.20 AM.jpeg", width: 1024, height: 1536 },
  ].map((photo) => ({ ...photo, src: mediaPath(photo.filename) })),
  videos: [
    "WhatsApp Video 2026-12-20 at 4.19.31 AM.mp4",
    "WhatsApp Video 2026-12-20 at 4.19.31 AM (1).mp4",
    "WhatsApp Video 2026-12-20 at 4.19.31 AM (2).mp4",
    "WhatsApp Video 2026-12-20 at 4.19.31 AM (3).mp4",
    "WhatsApp Video 2026-12-20 at 4.19.31 AM (4).mp4",
  ].map((filename) => ({ source: mediaPath(filename) })),
};
