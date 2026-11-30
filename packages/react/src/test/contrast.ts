/** A CSS color as the sRGB channels a canvas paints it with. */
export const pixel = (() => {
  const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;

  return (color: string) => {
    context.clearRect(0, 0, 1, 1);
    context.fillStyle = color;
    context.fillRect(0, 0, 1, 1);

    return [...context.getImageData(0, 0, 1, 1).data].slice(0, 3);
  };
})();

/** The WCAG contrast ratio of two CSS colors. */
export function contrast(a: string, b: string) {
  const luminance = (color: string) => {
    const [r, g, b] = pixel(color).map((value) => {
      const channel = value / 255;
      return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    }) as [number, number, number];

    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];

  return (light + 0.05) / (dark + 0.05);
}
