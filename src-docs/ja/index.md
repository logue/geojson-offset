---
description: geojson-offset-ts は、GeoJSON の座標に固定またはランダムなオフセットを加える TypeScript ライブラリです。
pageType: home

hero:
  name: geojson-offset-ts
  text: GeoJSON の座標にオフセットを加える
  tagline: GeoJSON に含まれるすべての座標を、固定またはランダムな値だけ移動する小さな TypeScript ライブラリ
  actions:
    - theme: brand
      text: はじめる
      link: /ja/guide/getting-started
    - theme: alt
      text: Playground
      link: /ja/playground
    - theme: alt
      text: GitHub
      link: https://github.com/logue/geojson-offset
features:
  - title: 固定オフセット
    details: すべての座標に、同じ X・Y の値と任意の Z の値を加えます。
    icon: ➡️
    link: /ja/api/offset
  - title: ランダムオフセット
    details: 指定した範囲から値を 1 つずつ選び、オブジェクト全体を移動します。
    icon: 🎲
    link: /ja/api/random-offset
  - title: すべての GeoJSON 型に対応
    details: 各種ジオメトリ、Feature、FeatureCollection、GeometryCollection を渡せます。
    icon: 🌐
    link: /ja/guide/introduction
  - title: 高度の扱い
    details: Z のオフセットは Z 値を持つ座標にだけ加えます。2 次元の座標は 2 次元のままです。
    icon: ⛰️
    link: /ja/guide/usage
  - title: 型付き
    details: TypeScript 製です。戻り値の型は、渡した値の型と同じになります。
    icon: 📘
    link: /ja/api/
  - title: 実行時の依存なし
    details: Node.js やバンドラーで使えるほか、CDN から ES モジュールとして直接読み込めます。
    icon: 📦
    link: /ja/guide/getting-started
---
