import colors from '../colors';

const MIN_TEXT_CONTRAST = 4.5;
const MIN_NON_TEXT_CONTRAST = 3;

/** WCAG 2.x relative luminance. */
function luminance(hex: string): number {
  const channel = (start: number) => {
    const value = parseInt(hex.slice(start, start + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
}

function contrast(a: string, b: string): number {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

describe('color tokens', () => {
  it('computes contrast like WCAG does', () => {
    expect(contrast('#000000', '#FFFFFF')).toBeCloseTo(21, 5);
    expect(contrast('#777777', '#FFFFFF')).toBeCloseTo(4.48, 2);
  });

  it('keeps the primary button label readable', () => {
    expect(contrast(colors.primary.contrast, colors.primary.DEFAULT)).toBeGreaterThanOrEqual(
      MIN_TEXT_CONTRAST,
    );
  });

  it.each([
    ['content', 'surface'],
    ['content', 'card'],
    ['content', 'secondary'],
    ['muted', 'surface'],
    ['muted', 'card'],
    ['danger', 'surface'],
    ['danger', 'card'],
    ['tint', 'surface'],
  ] as const)('keeps %s readable on %s in both schemes', (text, background) => {
    for (const scheme of ['DEFAULT', 'dark'] as const) {
      expect(contrast(colors[text][scheme], colors[background][scheme])).toBeGreaterThanOrEqual(
        MIN_TEXT_CONTRAST,
      );
    }
  });

  it('keeps input borders visible in both schemes', () => {
    for (const scheme of ['DEFAULT', 'dark'] as const) {
      expect(contrast(colors.border[scheme], colors.surface[scheme])).toBeGreaterThanOrEqual(
        MIN_NON_TEXT_CONTRAST,
      );
    }
  });
});
