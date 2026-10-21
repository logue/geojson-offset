---
title: API の使用例
description: GeoJSON の座標に固定またはランダムなオフセットを適用する簡単な例です。
---

# API の使用例

pnpm でパッケージをインストールします。

```bash
pnpm add geojson-offset-ts
```

## 固定オフセットを適用する

`offset` は指定した値をすべての座標に加算し、同じ GeoJSON オブジェクトを返します。入力オブジェクトはその場で変更されます。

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

省略可能な3番目のオフセットを指定すると、座標に Z 値がある場合に Z 座標も変更します。

```ts
offset(geojson, 1, -2, 0.5);
```

## ランダムオフセットを適用する

`randomOffset` は指定した `[min, max]` の範囲から X と Y の値をそれぞれ1つ選び、オブジェクト全体に適用します。Z の範囲も指定できます。

```ts
import { randomOffset } from 'geojson-offset-ts';

randomOffset(geojson, [-1, 1], [-2, 2]);
randomOffset(geojson, [-1, 1], [-2, 2], [-0.5, 0.5]);
```

オフセットは座標値に直接加算されます。単位や座標参照系の変換は行いません。元の GeoJSON を保持するには、呼び出す前にコピーを作成してください。
