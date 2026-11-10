# geojson-offset-ts

English | [日本語](README.ja.md)

[![npm version](https://img.shields.io/npm/v/geojson-offset-ts.svg)](https://www.npmjs.com/package/geojson-offset-ts)
[![NPM Downloads](https://img.shields.io/npm/dm/geojson-offset-ts.svg?style=flat)](https://www.npmjs.com/package/geojson-offset-ts)
[![jsdelivr CDN](https://data.jsdelivr.com/v1/package/npm/geojson-offset-ts/badge)](https://www.jsdelivr.com/package/npm/geojson-offset-ts)
[![Open in unpkg](https://img.shields.io/badge/Open%20in-unpkg-blue)](https://uiwjs.github.io/npm-unpkg/#/pkg/geojson-offset-ts/file/README.md)
[![Open in Gitpod](https://shields.io/badge/Open%20in-Gitpod-green?logo=Gitpod)](https://gitpod.io/#https://github.com/logue/geojson-offset-ts)
[![X Follow](https://img.shields.io/twitter/follow/logue256?style=plastic)](https://twitter.com/logue256)
[![GitHub Sponsors](https://img.shields.io/github/sponsors/logue?label=Sponsor&logo=github&color=ea4aaa)](https://github.com/sponsors/logue)

Add offsets to GeoJSON coordinates in place.
This TypeScript library provides helpers for both deterministic and random coordinate offsets.

## Installation

```bash
pnpm add geojson-offset-ts
```

## Supported types

The library supports the following GeoJSON types:

- Point
- MultiPoint
- LineString
- MultiLineString
- Polygon
- MultiPolygon
- Feature
- FeatureCollection
- GeometryCollection

Features with `geometry: null` are left unchanged. [TopoJSON](https://github.com/topojson/topojson) is not supported; convert it to GeoJSON before using this package.

## Usage

> Both functions mutate the input object in place and return that same object. Copy the GeoJSON first if you need to preserve the original.

```ts
import { offset, randomOffset } from 'geojson-offset-ts';

const geojson = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      geometry: {
        type: 'Point',
        coordinates: [-78, 48]
      },
      properties: {}
    }
  ]
};

offset(geojson, -1, 1);
offset(geojson, 0, 0, 0.5);

randomOffset(geojson, [0, 10], [-10, 10]);
randomOffset(geojson, [0, 10], [-10, 10], [-5, 5]);
```

## API

### offset(geojson, xOffset, yOffset, zOffset?)

Adds the same fixed offset to the coordinates in the supplied GeoJSON value and returns the mutated value.

- `xOffset`: finite offset for the X coordinate
- `yOffset`: finite offset for the Y coordinate
- `zOffset`: optional finite offset for the Z coordinate. It is added only to positions that already have a Z coordinate; 2D positions remain 2D.

### randomOffset(geojson, xRange, yRange, zRange?)

Selects one random offset from each range and applies those same X, Y, and optional Z offsets to the entire GeoJSON value.

- `xRange`: `[min, max]` for the X coordinate
- `yRange`: `[min, max]` for the Y coordinate
- `zRange`: optional `[min, max]` for the Z coordinate

Each range must contain at least two finite numbers. Offsets are added directly to coordinate values; the library does not convert units or coordinate reference systems.

## Development

### Testing

This project uses [Rstest](https://rstest.dev/) for unit testing.

```bash
# Run the test suite
pnpm test

# Run tests in watch mode
pnpm test:watch
```

The test suite covers the core geometry types as well as feature and geometry collection handling.

## LICENSE

©2022-2026 by Logue.
Licensed under the [MIT License](LICENSE).
