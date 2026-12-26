import type { GeoJSON } from 'geojson';

import { offset } from 'geojson-offset-ts';

/** Moves every position by the same amount. */
export function fixedOffset(input: GeoJSON, x: number, y: number, z?: number): GeoJSON {
  // `offset` changes its argument, so pass a copy to keep the input.
  return offset(structuredClone(input), x, y, z);
}
