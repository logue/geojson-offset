# geojson-offset-ts

English | [日本語](README.ja.md)

[![npm version](https://img.shields.io/npm/v/geojson-offset-ts.svg)](https://www.npmjs.com/package/geojson-offset-ts)
[![NPM Downloads](https://img.shields.io/npm/dm/geojson-offset-ts.svg?style=flat)](https://www.npmjs.com/package/geojson-offset-ts)
[![jsdelivr CDN](https://data.jsdelivr.com/v1/package/npm/geojson-offset-ts/badge)](https://www.jsdelivr.com/package/npm/geojson-offset-ts)
[![Open in unpkg](https://img.shields.io/badge/Open%20in-unpkg-blue)](https://uiwjs.github.io/npm-unpkg/#/pkg/geojson-offset-ts/file/README.md)
[![Open in Gitpod](https://shields.io/badge/Open%20in-Gitpod-green?logo=Gitpod)](https://gitpod.io/#https://github.com/logue/geojson-offset)
[![X Follow](https://img.shields.io/twitter/follow/logue256?style=plastic)](https://x.com/logue256)
[![GitHub Sponsors](https://img.shields.io/github/sponsors/logue?label=Sponsor&logo=github&color=ea4aaa)](https://github.com/sponsors/logue)

A small TypeScript library that adds fixed or random offsets to the coordinates of [GeoJSON](https://datatracker.ietf.org/doc/html/rfc7946) objects. It supports every GeoJSON type and has no runtime dependencies.

**📖 Documentation: <https://logue.dev/geojson-offset/>** ([English](https://logue.dev/geojson-offset/) | [日本語](https://logue.dev/geojson-offset/ja/))

## Installation

```sh
pnpm add geojson-offset-ts
```

If you use TypeScript, install `@types/geojson` as well:

```sh
pnpm add -D @types/geojson
```

## Quick Start

```ts
import { offset, randomOffset } from 'geojson-offset-ts';

import type { Point } from 'geojson';

const point: Point = { type: 'Point', coordinates: [-78, 48] };

offset(point, 1, -2);
console.log(point.coordinates); // [-77, 46]

// Picks one value from each [min, max] range.
randomOffset(point, [-1, 1], [-2, 2]);
```

> [!IMPORTANT]
> Both functions change the object you pass in and return that same object. Pass a copy, such as `structuredClone(geojson)`, to keep the original.

See the [documentation](https://logue.dev/geojson-offset/guide/getting-started) for altitude, moving features separately, use from a CDN, and the API reference.

## Links

- [Documentation](https://logue.dev/geojson-offset/)
- [Playground](https://logue.dev/geojson-offset/playground)
- [API reference](https://logue.dev/geojson-offset/api/)
- [Changelog](CHANGELOG.md)

## License

©2022-2026 by Logue.
Licensed under the [MIT License](LICENSE).

This is a TypeScript port of [geojson-offset](https://github.com/haoliangyu/geojson-offset) by Haoliang Yu.
