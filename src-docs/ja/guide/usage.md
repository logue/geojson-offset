---
description: 元のデータの残し方、高度、一部の Feature だけの移動、ランダムオフセット、ファイルの変換、エラーなど、geojson-offset-ts の基本的な使い方です。
---

# 使い方

## 元のデータを残す

どちらの関数も、渡したオブジェクトを書き換えます。元のデータを残すには、コピーを渡します。

```ts
import { offset } from 'geojson-offset-ts';

const moved = offset(structuredClone(geojson), 0.01, -0.01);
```

:::tip
スプレッド構文によるコピー(`{ ...geojson }`)では不十分です。入れ子になった `coordinates` の配列が、元のデータと共有されたままになります。
:::

## 高度を変更する

3 つ目のオフセットは Z に加えられます。対象は Z 値を持つ座標だけなので、2 次元の座標は 2 次元のままです。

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

## 一部の Feature だけを移動する

移動したい Feature に対して `offset` を呼び出します。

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

## Feature ごとにランダムに移動する

`randomOffset` が値を選ぶのは、呼び出しごとに 1 回です。そのため、形や Feature 同士の位置関係は保たれます。Feature を別々に移動するには、Feature ごとに呼び出します。

```ts
import { randomOffset } from 'geojson-offset-ts';

import type { FeatureCollection } from 'geojson';

function scatter(collection: FeatureCollection): void {
  for (const feature of collection.features) {
    randomOffset(feature, [-0.01, 0.01], [-0.01, 0.01]);
  }
}
```

:::warning 匿名化には使えません
データ全体を同じ値だけ動かした場合、1 つの Feature の本当の位置がわかれば、すべて元に戻せます。個人の位置情報を保護する目的では使わないでください。
:::

## ファイルを変換する

Node.js では、ファイルを読み込んで座標を移動し、書き出します。

```ts
import { readFile, writeFile } from 'node:fs/promises';

import { offset } from 'geojson-offset-ts';

import type { FeatureCollection } from 'geojson';

const geojson = JSON.parse(await readFile('input.geojson', 'utf8')) as FeatureCollection;

await writeFile('output.geojson', JSON.stringify(offset(geojson, 0.01, -0.01)));
```

## エラーの扱い

| エラー       | 原因                                                                  |
| ------------ | --------------------------------------------------------------------- |
| `TypeError`  | 値がオブジェクトではない、または `type` が対応する GeoJSON 型ではない |
| `RangeError` | オフセットが有限の数値ではない、または範囲の要素が 2 つ未満           |

オフセットの値は、座標を移動する前に確認されます。一方、コレクション内の未対応の `type` は、その要素に達した時点で見つかるため、それより前の要素はすでに移動しています。このエラーから復帰する必要がある場合は、コピーを渡してください。

GeoJSON 全体の構造は検証しません。信頼できないデータは、渡す前に検証してください。
