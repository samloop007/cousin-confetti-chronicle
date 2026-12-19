type AssetPointer = { url: string };

const pointers = import.meta.glob<AssetPointer>("../assets/*.asset.json", {
  eager: true,
  import: "default",
});

function assetUrl(name: string): string {
  const pointer = pointers[`../assets/${name}.asset.json`];

  if (!pointer) {
    throw new Error(`Birthday keepsake asset is missing: ${name}`);
  }

  return pointer.url;
}

function numberedAsset(prefix: string, index: number, extension: string): string {
  return assetUrl(`${prefix}-${String(index).padStart(2, "0")}.${extension}`);
}

export const birthdayAssets = {
  hero: assetUrl("birthday-hero.jpeg"),
  photos: Array.from({ length: 18 }, (_, index) =>
    numberedAsset("birthday-memory", index + 1, "jpeg"),
  ),
  videos: Array.from({ length: 5 }, (_, index) => ({
    source: numberedAsset("birthday-video", index + 1, "mp4"),
    poster: numberedAsset("birthday-video-poster", index + 1, "jpg"),
  })),
};