---
description: How offsets relate to units, map projections, the antimeridian, floating-point precision, bbox, and shared coordinate arrays.
---

# Working with Coordinates

The library adds the offsets to the coordinate values and changes nothing else. Keep the following in mind when choosing offsets and using the result.

## Units

An offset uses the same unit as the coordinates. Standard GeoJSON uses WGS 84 longitude and latitude, so the unit is degrees, and Z is in meters.

The length of a degree of longitude depends on the latitude:

| Latitude | 0.01° of longitude | 0.01° of latitude |
| -------- | ------------------ | ----------------- |
| 0°       | about 1.11 km      | about 1.11 km     |
| 35°      | about 0.91 km      | about 1.11 km     |
| 60°      | about 0.56 km      | about 1.11 km     |

:::info
To move data by a distance in meters, use projected coordinates, or a geodesic tool such as [`@turf/transform-translate`](https://turfjs.org/docs/api/transformTranslate).
:::

## Longitude and latitude limits

Results are not wrapped or clamped. Adding `1` to the longitude `179.5` gives `180.5`, not `-179.5`. If your data is near the antimeridian or the poles, check the result.

## Floating-point precision

Coordinates are JavaScript numbers, so a result can contain a rounding error:

```ts
import { offset } from 'geojson-offset-ts';

import type { Point } from 'geojson';

const point: Point = { type: 'Point', coordinates: [-73.9857, 40.7484] };

offset(point, 0.01, -0.01);

console.log(point.coordinates); // [-73.97569999999999, 40.7384]
```

The error is far smaller than a millimeter. Round the values when writing them out if you want shorter files.

## `bbox` and other members

`bbox`, `properties`, and `id` are not changed. If your data has a `bbox`, update or remove it after moving the coordinates.

## Shared coordinate arrays

Every position is moved where it appears. If the same array object is used in two places, it is moved twice:

```ts
const start = [0, 0];

// Wrong: the first and last positions are the same array.
const ring = [start, [1, 0], [1, 1], start];

// Correct: the last position is a separate array.
const closedRing = [start, [1, 0], [1, 1], [...start]];
```

Data from `JSON.parse` never shares arrays. `structuredClone` keeps the sharing, so it does not solve this problem.
