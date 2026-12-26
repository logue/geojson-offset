import type { Feature, GeometryCollection, Point, Polygon } from 'geojson';

import { offset } from 'geojson-offset-ts';

const point: Point = { type: 'Point', coordinates: [2, 2, 10] };

const polygon: Polygon = {
  type: 'Polygon',
  coordinates: [
    // Exterior ring
    [
      [0, 0],
      [6, 0],
      [6, 5],
      [0, 5],
      [0, 0]
    ],
    // Hole
    [
      [3, 1],
      [3, 4],
      [5, 4],
      [5, 1],
      [3, 1]
    ]
  ]
};

/** Every supported GeoJSON type is passed to `offset` in the same way. */
export const samples = {
  Point: point,
  MultiPoint: {
    type: 'MultiPoint',
    coordinates: [
      [0, 0],
      [3, 2],
      [6, 0]
    ]
  },
  LineString: {
    type: 'LineString',
    coordinates: [
      [0, 0],
      [2, 3],
      [6, 1]
    ]
  },
  MultiLineString: {
    type: 'MultiLineString',
    coordinates: [
      [
        [0, 0],
        [6, 1]
      ],
      [
        [0, 3],
        [6, 4]
      ]
    ]
  },
  Polygon: polygon,
  MultiPolygon: {
    type: 'MultiPolygon',
    coordinates: [
      polygon.coordinates,
      [
        [
          [8, 0],
          [10, 0],
          [9, 3],
          [8, 0]
        ]
      ]
    ]
  },
  GeometryCollection: {
    type: 'GeometryCollection',
    geometries: [point, polygon]
  } satisfies GeometryCollection,
  'Feature (geometry: null)': {
    type: 'Feature',
    properties: { name: 'Unlocated' },
    // eslint-disable-next-line unicorn/no-null -- GeoJSON uses `null` for unlocated features.
    geometry: null
  } satisfies Feature<null>
} as const;

/** X and Y always move. Z is added only to positions that already have one. */
export const shiftSample = (name: keyof typeof samples) =>
  offset(structuredClone(samples[name]) as Parameters<typeof offset>[0], 2, 1, 5);
