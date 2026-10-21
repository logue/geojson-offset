---
title: API examples
description: Simple examples of applying fixed and random offsets to GeoJSON coordinates.
---

# API examples

Install the package with pnpm:

```bash
pnpm add geojson-offset-ts
```

## Apply a fixed offset

`offset` adds the specified values to every coordinate and returns the same GeoJSON object. It modifies the object in place.

```ts
import type { FeatureCollection, Point } from 'geojson';
import { offset } from 'geojson-offset-ts';

const geojson: FeatureCollection<Point> = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [-78, 48] },
      properties: {}
    }
  ]
};

offset(geojson, 1, -2);
console.log(geojson.features[0]?.geometry.coordinates);
// [ -77, 46 ]
```

The optional third offset changes the Z coordinate when a position has one:

```ts
offset(geojson, 1, -2, 0.5);
```

## Apply a random offset

`randomOffset` selects one X and Y offset from the given `[min, max]` ranges and applies them throughout the object. The optional Z range works the same way.

```ts
import { randomOffset } from 'geojson-offset-ts';

randomOffset(geojson, [-1, 1], [-2, 2]);
randomOffset(geojson, [-1, 1], [-2, 2], [-0.5, 0.5]);
```

Offsets are added directly to coordinate values; the library does not convert units or coordinate reference systems. Copy the GeoJSON first if you need to keep the original unchanged.
