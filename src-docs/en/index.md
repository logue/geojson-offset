---
description: Apply fixed or random coordinate offsets to GeoJSON with a lightweight TypeScript library.
pageType: home

hero:
  name: geojson-offset-ts
  text: Offset GeoJSON coordinates
  tagline: A lightweight TypeScript library for applying fixed or random offsets to GeoJSON coordinates in place.
  actions:
    - theme: brand
      text: Install from npm
      link: https://www.npmjs.com/package/geojson-offset-ts
    - theme: alt
      text: GitHub
      link: https://github.com/logue/geojson-offset

features:
  - title: Fixed offsets
    details: Shift every coordinate in a GeoJSON object by the same X, Y, and optional Z values.
    icon: ➡️
  - title: Random offsets
    details: Apply one randomly selected X, Y, and optional Z displacement to the entire GeoJSON object.
    icon: 🎲
  - title: GeoJSON support
    details: Works with standard geometries, Features, FeatureCollections, and GeometryCollections.
    icon: 🌐
  - title: TypeScript
    details: Written in TypeScript and includes type declarations for typed GeoJSON workflows.
    icon: 📘
---

## Quick start

Install the package:

```bash
pnpm add geojson-offset-ts
```

Apply an offset to a GeoJSON object:

```ts
import { offset } from 'geojson-offset-ts';

const point = { type: 'Point' as const, coordinates: [-78, 48] };
offset(point, 1, -2);
console.log(point.coordinates); // [-77, 46]
```

The input object is modified in place and returned. Offsets are added directly to coordinate values; no unit or coordinate reference system conversion is performed. See the [API examples](/api/) for random offsets and Z-coordinate behavior.
