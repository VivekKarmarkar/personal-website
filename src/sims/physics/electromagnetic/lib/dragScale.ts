import { PHONE_QUERY } from '../../../../hooks/usePhone';

// How far a dragged thing moves in the drawing for each pixel the pointer moves.
// On a phone it stays under the finger. On a laptop it keeps its own sensitivity.
export function dragScale(element: SVGGraphicsElement, laptopScale: number): number {
  const matrix = window.matchMedia(PHONE_QUERY).matches ? element.getScreenCTM() : null;
  return matrix ? 1 / matrix.a : laptopScale;
}
