export function trim(canvas: HTMLCanvasElement) {
  const { width, height } = canvas;
  const pixels = canvas
    .getContext("2d")!
    .getImageData(0, 0, width, height).data;
  let left = width,
    top = height,
    right = -1,
    bottom = -1;
  for (let i = 3; i < pixels.length; i += 4) {
    if (pixels[i] === 0) continue;
    const x = (i >> 2) % width,
      y = Math.floor((i >> 2) / width);
    left = Math.min(left, x);
    right = Math.max(right, x);
    top = Math.min(top, y);
    bottom = Math.max(bottom, y);
  }
  if (right < left) return;
  const crop = document.createElement("canvas");
  crop.width = right - left + 9;
  crop.height = bottom - top + 9;
  crop.getContext("2d")!.drawImage(canvas, 4 - left, 4 - top);
  return crop;
}
