---
description: GeoJSON のすべての座標に固定の X・Y と任意の Z の値を加える offset 関数のリファレンスです。
---

# offset

GeoJSON オブジェクトのすべての座標に、同じ値を加えます。デフォルトエクスポートでもあります。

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

## シグネチャ

```ts
offset(geojson, xOffset, yOffset, zOffset?)
```

| 引数      | 型                   | 説明                                                                |
| --------- | -------------------- | ------------------------------------------------------------------- |
| `geojson` | GeoJSON オブジェクト | 移動するデータ。直接書き換えられます。[渡せる値](./#渡せる値)を参照 |
| `xOffset` | `number`             | X(経度)に加える値                                                   |
| `yOffset` | `number`             | Y(緯度)に加える値                                                   |
| `zOffset` | `number`(省略可)     | Z(高度)に加える値。Z 値を持つ座標にだけ加えます                     |

**戻り値**は `geojson` と同じオブジェクトで、型も同じです。

## エラー

| エラー       | 条件                                                                                               |
| ------------ | -------------------------------------------------------------------------------------------------- |
| `TypeError`  | `geojson` が `null`、`undefined`、またはオブジェクト以外である。または未対応の `type` を含んでいる |
| `RangeError` | オフセットが `NaN` または無限大である。この場合、座標は移動しません                                |

エラー後のデータの状態については[エラーの扱い](../guide/usage#エラーの扱い)を参照してください。
