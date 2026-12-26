---
description: Reference for randomOffset, which moves a GeoJSON object by X, Y, and optional Z values picked from ranges.
---

# randomOffset

Picks one random value from each range and adds the values to every position in a GeoJSON object.

```ts
import { randomOffset } from 'geojson-offset-ts';

import type { Point } from 'geojson';

const point: Point = { type: 'Point', coordinates: [139.7, 35.6, 10] };

// X and Y move by up to 0.01 in either direction.
randomOffset(point, [-0.01, 0.01], [-0.01, 0.01]);

// Z moves by 0 to 5 as well.
randomOffset(point, [-0.01, 0.01], [-0.01, 0.01], [0, 5]);
```

The values are picked once per call, so all positions in the object move together. To move features separately, see [Random offset for each feature](../guide/usage#random-offset-for-each-feature).

## Signature

```ts
randomOffset(geojson, xRange, yRange, zRange?)
```

| Parameter | Type                | Description                                                                          |
| --------- | ------------------- | ------------------------------------------------------------------------------------ |
| `geojson` | GeoJSON object      | The data to move. It is changed in place. See [Accepted values](./#accepted-values). |
| `xRange`  | `number[]`          | `[min, max]` of the value added to X (longitude).                                    |
| `yRange`  | `number[]`          | `[min, max]` of the value added to Y (latitude).                                     |
| `zRange`  | `number[]` optional | `[min, max]` of the value added to Z, only for positions that have a Z value.        |

**Returns** the same object as `geojson`, with the same type.

- Values are evenly distributed from `min` up to, but not including, `max`.
- If `min` and `max` are equal, that exact value is used.
- The values come from `Math.random()`. They cannot be seeded and are not suitable for security purposes.

## Errors

| Error        | Condition                                                                              |
| ------------ | -------------------------------------------------------------------------------------- |
| `TypeError`  | `geojson` is `null`, `undefined`, or not an object, or contains an unsupported `type`. |
| `RangeError` | A range has fewer than two elements, or contains `NaN` or an infinite value.           |
