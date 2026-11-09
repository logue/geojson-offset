import { describe, expect, it } from 'rstack/test';

import type {
  Feature,
  GeometryCollection,
  LineString,
  MultiLineString,
  MultiPoint,
  MultiPolygon,
  Point,
  Polygon
} from 'geojson';

import { offset, randomOffset } from '@/index';

describe('offset()', () => {
  it('#1, should work with Point Geometry.', () => {
    const geometry: Point = { type: 'Point', coordinates: [0, 0] };
    offset(geometry, 1, 1);

    expect(geometry.coordinates).to.deep.equal([1, 1]);
  });

  it('#2, should work with LineString Geometry.', () => {
    const geometry: LineString = {
      type: 'LineString',
      coordinates: [
        [0, 0],
        [1, 1]
      ]
    };
    offset(geometry, 1, 1);

    expect(geometry.coordinates).to.deep.equal([
      [1, 1],
      [2, 2]
    ]);
  });

  it('#3, should work with Polygon Geometry.', () => {
    const geometry: Polygon = {
      type: 'Polygon',
      coordinates: [
        [
          [0, 0],
          [1, 1],
          [0, 1]
        ]
      ]
    };
    offset(geometry, 1, 1);

    expect(geometry.coordinates).to.deep.equal([
      [
        [1, 1],
        [2, 2],
        [1, 2]
      ]
    ]);
  });

  it('#4, hould work with Feature', () => {
    const feature: Feature<Point> = {
      type: 'Feature',
      geometry: {
        type: 'Point',
        coordinates: [0, 0]
      },
      properties: {}
    };

    offset(feature, 1, 1);
    expect(feature.geometry.coordinates).to.deep.equal([1, 1]);
  });

  it('#5, should work with FeatureCollection', () => {
    const featureCollection = {
      type: 'FeatureCollection' as const,
      features: [
        {
          type: 'Feature' as const,
          geometry: {
            type: 'Point' as const,
            coordinates: [0, 0] as [number, number]
          },
          properties: {}
        }
      ]
    };

    offset(featureCollection, 1, 1);
    expect(featureCollection.features[0]?.geometry.coordinates).to.deep.equal([1, 1]);
  });

  it('#6, should work with GeometryCollection', () => {
    const geometryCollection: GeometryCollection = {
      type: 'GeometryCollection',
      geometries: [
        { type: 'Point', coordinates: [0, 0] },
        {
          type: 'LineString',
          coordinates: [
            [0, 0],
            [1, 1]
          ]
        }
      ]
    };

    offset(geometryCollection, 1, 1);

    expect(geometryCollection.geometries[0]).to.deep.equal({
      type: 'Point',
      coordinates: [1, 1]
    });
    expect(geometryCollection.geometries[1]).to.deep.equal({
      type: 'LineString',
      coordinates: [
        [1, 1],
        [2, 2]
      ]
    });
  });

  it('should handle every geometry coordinate nesting and optional Z offsets', () => {
    const geometries: GeometryCollection = {
      type: 'GeometryCollection',
      geometries: [
        { type: 'Point', coordinates: [0, 0, 10] },
        {
          type: 'MultiPoint',
          coordinates: [
            [0, 0],
            [1, 1]
          ]
        } satisfies MultiPoint,
        {
          type: 'MultiLineString',
          coordinates: [
            [
              [0, 0],
              [1, 1]
            ]
          ]
        } satisfies MultiLineString,
        {
          type: 'MultiPolygon',
          coordinates: [
            [
              [
                [0, 0],
                [1, 1],
                [0, 1],
                [0, 0]
              ]
            ]
          ]
        } satisfies MultiPolygon
      ]
    };

    offset(geometries, 1, 2, 3);

    expect(geometries.geometries).to.deep.equal([
      { type: 'Point', coordinates: [1, 2, 13] },
      {
        type: 'MultiPoint',
        coordinates: [
          [1, 2],
          [2, 3]
        ]
      },
      {
        type: 'MultiLineString',
        coordinates: [
          [
            [1, 2],
            [2, 3]
          ]
        ]
      },
      {
        type: 'MultiPolygon',
        coordinates: [
          [
            [
              [1, 2],
              [2, 3],
              [1, 3],
              [1, 2]
            ]
          ]
        ]
      }
    ]);
  });

  it('should leave a feature with null geometry unchanged', () => {
    const feature: Feature<null> = {
      type: 'Feature',
      // GeoJSON permits a null geometry for features without geometry.
      // eslint-disable-next-line unicorn/no-null
      geometry: null,
      properties: {}
    };

    expect(offset(feature, 1, 1)).to.equal(feature);
    // eslint-disable-next-line unicorn/no-null
    expect(feature.geometry).to.equal(null);
  });

  it('should reject non-finite offsets without modifying coordinates', () => {
    const geometry: Point = { type: 'Point', coordinates: [0, 0] };

    expect(() => offset(geometry, Infinity, 1)).to.throw(
      RangeError,
      '[geojson-offset] Offset values must be finite numbers'
    );
    expect(geometry.coordinates).to.deep.equal([0, 0]);
  });
});

describe('randomOffset()', () => {
  it('should add a random offset to Point Geometry', () => {
    const geometry: Point = { type: 'Point', coordinates: [0, 0] };
    randomOffset(geometry, [-1, 1], [-1, 1]);

    expect(geometry.coordinates[0]).to.be.within(-1, 1);
    expect(geometry.coordinates[1]).to.be.within(-1, 1);
  });
});
