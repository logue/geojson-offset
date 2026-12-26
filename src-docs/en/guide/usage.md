---
description: Everyday usage of geojson-offset-ts — keeping the original, altitude, moving selected features, random offsets, files, and errors.
---

# Usage

## Keeping the original

Both functions change the object you pass in. To keep the original, pass a copy:

```ts
import { offset } from 'geojson-offset-ts';

const moved = offset(structuredClone(geojson), 0.01, -0.01);
```

:::tip
A spread copy (`{ ...geojson }`) is not enough: the nested `coordinates` arrays are still shared with the original.
:::

## Moving altitude

The third offset is added to Z. It applies only to positions that already have a Z value, so 2D positions stay 2D:

```ts
import { offset } from 'geojson-offset-ts';

import type { MultiPoint } from 'geojson';

const points: MultiPoint = {
  type: 'MultiPoint',
  coordinates: [
    [139.7, 35.6, 10],
    [139.8, 35.7]
  ]
};

offset(points, 0, 0, 5);

console.log(points.coordinates); // [[139.7, 35.6, 15], [139.8, 35.7]]
```

## Moving only some features

Call `offset` on the features you want to move:

```ts
import { offset } from 'geojson-offset-ts';

import type { FeatureCollection } from 'geojson';

function moveRoutes(collection: FeatureCollection): void {
  for (const feature of collection.features) {
    if (feature.properties?.category === 'route') {
      offset(feature, 0.01, -0.01);
    }
  }
}
```

## Random offset for each feature

`randomOffset` picks its values once per call, so the shape and the distances between features are kept. To move each feature separately, call it once per feature:

```ts
import { randomOffset } from 'geojson-offset-ts';

import type { FeatureCollection } from 'geojson';

function scatter(collection: FeatureCollection): void {
  for (const feature of collection.features) {
    randomOffset(feature, [-0.01, 0.01], [-0.01, 0.01]);
  }
}
```

:::warning Not an anonymization tool
A single random offset for a whole dataset can be undone by anyone who knows the true location of one feature. Do not rely on it to protect personal locations.
:::

## Converting a file

In Node.js, read the file, move the data, and write it back:

```ts
import { readFile, writeFile } from 'node:fs/promises';

import { offset } from 'geojson-offset-ts';

import type { FeatureCollection } from 'geojson';

const geojson = JSON.parse(await readFile('input.geojson', 'utf8')) as FeatureCollection;

await writeFile('output.geojson', JSON.stringify(offset(geojson, 0.01, -0.01)));
```

## Handling errors

| Error        | Cause                                                                      |
| ------------ | -------------------------------------------------------------------------- |
| `TypeError`  | The value is not an object, or its `type` is not a supported GeoJSON type. |
| `RangeError` | An offset is not a finite number, or a range has fewer than two elements.  |

Offsets are checked before anything is moved. An unsupported `type` inside a collection is found only when it is reached, so the items before it have already been moved. Pass a copy if you need to recover from this error.

The library does not validate the whole GeoJSON structure. Validate untrusted data before passing it in.
