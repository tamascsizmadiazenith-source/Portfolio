export type CropSettings = {
  fit: "cover" | "contain";
  x: number;
  y: number;
  rotation: number;
};

function percent(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) ? Math.round(Math.max(0, Math.min(100, value))) : 50;
}

// The input comes from the browser, so every field is normalised before use.
export function describeCrop(crop: Partial<CropSettings> | undefined) {
  const rotation = typeof crop?.rotation === "number" && Number.isFinite(crop.rotation) ? Math.round(crop.rotation) : 0;
  const degrees = ((rotation % 360) + 360) % 360;
  const fit =
    crop?.fit === "contain"
      ? "Whole image, no cropping"
      : `Cropped to fill, focus ${percent(crop?.x)}% from left and ${percent(crop?.y)}% from top`;

  return degrees ? `${fit}, rotated ${degrees}° clockwise` : fit;
}
