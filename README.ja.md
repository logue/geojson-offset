# geojson-offset-ts

[English](README.md) | 日本語

[![npm version](https://img.shields.io/npm/v/geojson-offset-ts.svg)](https://www.npmjs.com/package/geojson-offset-ts)
[![NPM Downloads](https://img.shields.io/npm/dm/geojson-offset-ts.svg?style=flat)](https://www.npmjs.com/package/geojson-offset-ts)
[![jsdelivr CDN](https://data.jsdelivr.com/v1/package/npm/geojson-offset-ts/badge)](https://www.jsdelivr.com/package/npm/geojson-offset-ts)
[![Open in unpkg](https://img.shields.io/badge/Open%20in-unpkg-blue)](https://uiwjs.github.io/npm-unpkg/#/pkg/geojson-offset-ts/file/README.md)
[![Open in Gitpod](https://shields.io/badge/Open%20in-Gitpod-green?logo=Gitpod)](https://gitpod.io/#https://github.com/logue/geojson-offset)
[![X Follow](https://img.shields.io/twitter/follow/logue256?style=plastic)](https://x.com/logue256)
[![GitHub Sponsors](https://img.shields.io/github/sponsors/logue?label=Sponsor&logo=github&color=ea4aaa)](https://github.com/sponsors/logue)

[GeoJSON](https://datatracker.ietf.org/doc/html/rfc7946) の座標に、固定またはランダムなオフセットを加える小さな TypeScript ライブラリです。すべての GeoJSON 型に対応し、実行時の依存パッケージはありません。

**📖 ドキュメント: <https://logue.dev/geojson-offset/ja/>** ([English](https://logue.dev/geojson-offset/) | [日本語](https://logue.dev/geojson-offset/ja/))

## インストール

```sh
pnpm add geojson-offset-ts
```

TypeScript で使う場合は、`@types/geojson` もインストールしてください。

```sh
pnpm add -D @types/geojson
```

## クイックスタート

```ts
import { offset, randomOffset } from 'geojson-offset-ts';

import type { Point } from 'geojson';

const point: Point = { type: 'Point', coordinates: [-78, 48] };

offset(point, 1, -2);
console.log(point.coordinates); // [-77, 46]

// [min, max] の各範囲から値を 1 つずつ選んで加える
randomOffset(point, [-1, 1], [-2, 2]);
```

> [!IMPORTANT]
> どちらの関数も、渡したオブジェクトを書き換えて、同じオブジェクトを返します。元のデータを残すには、`structuredClone(geojson)` などでコピーを渡してください。

高度の変更、Feature ごとの移動、CDN からの利用、API リファレンスについては、[ドキュメント](https://logue.dev/geojson-offset/ja/guide/getting-started)を参照してください。

## リンク

- [ドキュメント](https://logue.dev/geojson-offset/ja/)
- [Playground](https://logue.dev/geojson-offset/ja/playground)
- [API リファレンス](https://logue.dev/geojson-offset/ja/api/)
- [変更履歴](CHANGELOG.md)

## ライセンス

©2022-2026 by Logue.
[MIT License](LICENSE) で公開しています。

Haoliang Yu 氏の [geojson-offset](https://github.com/haoliangyu/geojson-offset) を TypeScript に移植したものです。
