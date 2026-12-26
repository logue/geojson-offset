---
description: 範囲から選んだ X・Y と任意の Z の値で GeoJSON を移動する randomOffset 関数のリファレンスです。
---

# randomOffset

各範囲からランダムに値を 1 つずつ選び、GeoJSON オブジェクトのすべての座標に加えます。

```ts
import { randomOffset } from 'geojson-offset-ts';

import type { Point } from 'geojson';

const point: Point = { type: 'Point', coordinates: [139.7, 35.6, 10] };

// X と Y を、それぞれ正負どちらかの方向に最大 0.01 移動する
randomOffset(point, [-0.01, 0.01], [-0.01, 0.01]);

// さらに Z を 0〜5 移動する
randomOffset(point, [-0.01, 0.01], [-0.01, 0.01], [0, 5]);
```

値を選ぶのは呼び出しごとに 1 回なので、オブジェクト内の座標はすべて同じだけ移動します。Feature を別々に移動する方法は [Feature ごとにランダムに移動する](../guide/usage#feature-ごとにランダムに移動する)を参照してください。

## シグネチャ

```ts
randomOffset(geojson, xRange, yRange, zRange?)
```

| 引数      | 型                   | 説明                                                                |
| --------- | -------------------- | ------------------------------------------------------------------- |
| `geojson` | GeoJSON オブジェクト | 移動するデータ。直接書き換えられます。[渡せる値](./#渡せる値)を参照 |
| `xRange`  | `number[]`           | X(経度)に加える値の範囲 `[min, max]`                                |
| `yRange`  | `number[]`           | Y(緯度)に加える値の範囲 `[min, max]`                                |
| `zRange`  | `number[]`(省略可)   | Z に加える値の範囲 `[min, max]`。Z 値を持つ座標にだけ加えます       |

**戻り値**は `geojson` と同じオブジェクトで、型も同じです。

- 値は `min` 以上 `max` 未満で均等に分布します。
- `min` と `max` が等しい場合は、その値がそのまま使われます。
- 値の生成には `Math.random()` を使っています。シードは指定できません。また、セキュリティ目的には適していません。

## エラー

| エラー       | 条件                                                                                               |
| ------------ | -------------------------------------------------------------------------------------------------- |
| `TypeError`  | `geojson` が `null`、`undefined`、またはオブジェクト以外である。または未対応の `type` を含んでいる |
| `RangeError` | 範囲の要素が 2 つ未満である。または `NaN` や無限大を含んでいる                                     |
