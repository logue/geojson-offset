---
description: Reference for offset, which adds fixed X, Y, and optional Z values to every position in a GeoJSON object.
---

# offset

Adds the same values to every position in a GeoJSON object. It is also the default export.

```ts
import { offset } from 'geojson-offset-ts';

import type { Feature, LineString } from 'geojson';

const route: Feature<LineString> = {
  type: 'Feature',
  properties: {},
  geometry: {
    type: 'LineString',
    coordinates: [
      [10, 20],
      [11, 21]
    ]
  }
};

offset(route, 1, -2);

console.log(route.geometry.coordinates); // [[11, 18], [12, 19]]
```

## Signature

```ts
offset(geojson, xOffset, yOffset, zOffset?)
```

| Parameter | Type              | Description                                                                          |
| --------- | ----------------- | ------------------------------------------------------------------------------------ |
| `geojson` | GeoJSON object    | The data to move. It is changed in place. See [Accepted values](./#accepted-values). |
| `xOffset` | `number`          | Value added to X (longitude).                                                        |
| `yOffset` | `number`          | Value added to Y (latitude).                                                         |
| `zOffset` | `number` optional | Value added to Z (altitude), only for positions that have a Z value.                 |

**Returns** the same object as `geojson`, with the same type.

## Errors

| Error        | Condition                                                                              |
| ------------ | -------------------------------------------------------------------------------------- |
| `TypeError`  | `geojson` is `null`, `undefined`, or not an object, or contains an unsupported `type`. |
| `RangeError` | An offset is `NaN` or infinite. Nothing is moved in this case.                         |

See [Handling errors](../guide/usage#handling-errors) for the state of the data after an error.
