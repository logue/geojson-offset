import type { GeoJSON } from 'geojson';

import { randomOffset } from 'geojson-offset-ts';

type Range = [min: number, max: number];

/** Moves the data by a random amount picked from each range. */
export function randomFeatureOffset(
  input: GeoJSON,
  xRange: Range,
  yRange: Range,
  perFeature: boolean
): GeoJSON {
  const output = structuredClone(input);

  if (perFeature && output.type === 'FeatureCollection') {
    // One call per feature: each feature gets its own offset.
    for (const feature of output.features) {
      randomOffset(feature, xRange, yRange);
    }
    return output;
  }

  // One call for the whole object: everything moves together.
  return randomOffset(output, xRange, yRange);
}
