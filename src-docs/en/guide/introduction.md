---
description: What geojson-offset-ts does, which GeoJSON types it supports, and what it leaves to other tools.
---

# Introduction

**geojson-offset-ts** adds an offset to the coordinates of a [GeoJSON](https://datatracker.ietf.org/doc/html/rfc7946) object. Use it to correct data that is shifted by a known amount, or to move data by a random amount.

It is a TypeScript port of [geojson-offset](https://github.com/haoliangyu/geojson-offset) by Haoliang Yu.

## Features

- **[`offset`](../api/offset)** adds fixed X, Y, and optional Z values.
- **[`randomOffset`](../api/random-offset)** picks the values from ranges.
- **Nested data** is handled for you: one call moves every position in a collection.
- **Typed**: the return type is the same as the input type.
- **No runtime dependencies**.

## Supported types

| Type                            | What moves                                                    |
| ------------------------------- | ------------------------------------------------------------- |
| `Point`, `MultiPoint`           | Every position                                                |
| `LineString`, `MultiLineString` | Every position                                                |
| `Polygon`, `MultiPolygon`       | Every position, including holes                               |
| `GeometryCollection`            | Every geometry in `geometries`                                |
| `Feature`                       | Its `geometry`. A feature with `geometry: null` is unchanged. |
| `FeatureCollection`             | Every feature in `features`                                   |

[TopoJSON](https://github.com/topojson/topojson) is not supported. Convert it to GeoJSON first.

## What it does not do

The library only adds numbers to coordinates. It does not convert units or coordinate reference systems, and it does not update `bbox`. See [Working with Coordinates](./coordinates).

## Next steps

- [Getting Started](./getting-started) — install the package and move your first point.
- [Playground](../playground) — try the live demo.
- [API Overview](../api/) — functions and types.
