---
description: geojson-offset-ts の概要、対応する GeoJSON の型、このライブラリでは扱わないことについて説明します。
---

# はじめに

**geojson-offset-ts** は、[GeoJSON](https://datatracker.ietf.org/doc/html/rfc7946) の座標にオフセットを加えるライブラリです。一定量ずれているデータの補正や、データをランダムに移動したいときに使えます。

Haoliang Yu 氏の [geojson-offset](https://github.com/haoliangyu/geojson-offset) を TypeScript に移植したものです。

## 機能

- **[`offset`](../api/offset)**:固定の X・Y の値と、任意の Z の値を加えます
- **[`randomOffset`](../api/random-offset)**:加える値を範囲から選びます
- **入れ子のデータに対応**:1 回の呼び出しで、コレクション内のすべての座標を移動します
- **型付き**:戻り値の型は、渡した値の型と同じです
- **実行時の依存パッケージなし**

## 対応する型

| 型                              | 移動の対象                                        |
| ------------------------------- | ------------------------------------------------- |
| `Point`、`MultiPoint`           | すべての座標                                      |
| `LineString`、`MultiLineString` | すべての座標                                      |
| `Polygon`、`MultiPolygon`       | 穴を含むすべての座標                              |
| `GeometryCollection`            | `geometries` のすべてのジオメトリ                 |
| `Feature`                       | `geometry`。`geometry: null` の場合は変更しません |
| `FeatureCollection`             | `features` のすべての Feature                     |

[TopoJSON](https://github.com/topojson/topojson) には対応していません。先に GeoJSON へ変換してください。

## このライブラリが行わないこと

行うのは座標への加算だけです。単位や座標参照系の変換、`bbox` の更新は行いません。詳しくは[座標の扱い](./coordinates)を参照してください。

## 次のステップ

- [はじめかた](./getting-started) — パッケージをインストールして最初の点を動かします。
- [Playground](../playground) — ブラウザで動作を試せます。
- [API の概要](../api/) — 関数と型の一覧です。
