---
description: geojson-offset-ts is a TypeScript library that adds fixed or random offsets to the coordinates of GeoJSON objects.
pageType: home

hero:
  name: geojson-offset-ts
  text: Add offsets to GeoJSON coordinates
  tagline: A small TypeScript library that moves every position in a GeoJSON object by a fixed or random amount.
  actions:
    - theme: brand
      text: Get Started
      link: /guide/getting-started
    - theme: alt
      text: Playground
      link: /playground
    - theme: alt
      text: GitHub
      link: https://github.com/logue/geojson-offset
features:
  - title: Fixed offset
    details: Adds the same X, Y, and optional Z values to every position.
    icon: ➡️
    link: /api/offset
  - title: Random offset
    details: Picks one value from each range and moves the whole object by it.
    icon: 🎲
    link: /api/random-offset
  - title: All GeoJSON types
    details: Accepts every geometry type, Feature, FeatureCollection, and GeometryCollection.
    icon: 🌐
    link: /guide/introduction
  - title: Altitude aware
    details: The Z offset is added only to positions that have a Z value. 2D positions stay 2D.
    icon: ⛰️
    link: /guide/usage
  - title: Typed
    details: Written in TypeScript. The return type is the same as the type you pass in.
    icon: 📘
    link: /api/
  - title: No runtime dependencies
    details: Works in Node.js, with bundlers, and directly from a CDN as an ES module.
    icon: 📦
    link: /guide/getting-started
---
