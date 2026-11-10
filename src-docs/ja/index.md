---
description: 軽量な TypeScript ライブラリで、GeoJSON の座標に固定またはランダムなオフセットを適用します。
pageType: home

hero:
  name: geojson-offset-ts
  text: GeoJSON の座標にオフセットを適用
  tagline: GeoJSON の座標をその場で変更し、固定またはランダムなオフセットを適用する軽量な TypeScript ライブラリです。
  actions:
    - theme: brand
      text: npm からインストール
      link: https://www.npmjs.com/package/geojson-offset-ts
    - theme: alt
      text: GitHub
      link: https://github.com/logue/geojson-offset

features:
  - title: 固定オフセット
    details: GeoJSON オブジェクト内のすべての座標に、同じ X・Y と任意の Z の値を加算します。
    icon: ➡️
  - title: ランダムオフセット
    details: 指定した範囲から選ばれたひとつの X・Y と任意の Z の変位を、GeoJSON オブジェクト全体に適用します。
    icon: 🎲
  - title: GeoJSON に対応
    details: 標準ジオメトリ、Feature、FeatureCollection、GeometryCollection を扱えます。
    icon: 🌐
  - title: TypeScript 製
    details: TypeScript で実装され、型付きの GeoJSON を扱うための型定義を含みます。
    icon: 📘
---

## クイックスタート

パッケージをインストールします。

```bash
pnpm add geojson-offset-ts
```

GeoJSON オブジェクトにオフセットを適用します。

```ts
import { offset } from 'geojson-offset-ts';

const point = { type: 'Point' as const, coordinates: [-78, 48] };
offset(point, 1, -2);
console.log(point.coordinates); // [-77, 46]
```

入力オブジェクトはその場で変更され、関数から同じオブジェクトが返されます。オフセットは座標値に直接加算され、単位や座標参照系の変換は行われません。ランダムオフセットや Z 座標の扱いは[API の使用例](/api/)を参照してください。
