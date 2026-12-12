export const galleryPhotos = [
  "/Gallery/Photography/imgi_440_2f7c22177718225.658c4f9026390.webp",
  "/Gallery/Photography/imgi_489_f2245c177718225.666eade4ca4bf.webp",
  "/Gallery/Photography/imgi_498_b94f29177718225.666eade4c8cca.webp",
  "/Gallery/Photography/imgi_516_e1f17b177718225.666eade4c87cd.webp",
  "/Gallery/Photography/imgi_588_313050177718225.666eade7d4dd0.webp",
  "/Gallery/Photography/imgi_624_c56c26177718225.666eadea3d400.webp",
  "/Gallery/Photography/imgi_651_5c8cc4177718225.67e0fca615e09.webp",
  "/Gallery/Photography/imgi_691_b98968177718225.67e0fca617465.webp",
  "/Gallery/Photography/imgi_983_ff56d9177718225.658c4f8f3f7ae.webp",
  "/Gallery/Photography/DSC06308.webp",
  "/Gallery/Photography/DSC06329.webp",
];

export function shufflePhotos<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
