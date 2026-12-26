import type { FeatureCollection } from 'geojson';

/** Sample data: a point with altitude, a route, and an area. */
export const sample: FeatureCollection = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: { name: 'Landmark' },
      geometry: { type: 'Point', coordinates: [-73.9857, 40.7484, 18] }
    },
    {
      type: 'Feature',
      properties: { name: 'Route' },
      geometry: {
        type: 'LineString',
        coordinates: [
          [-73.9857, 40.7484],
          [-73.9822, 40.7532],
          [-73.9772, 40.7527]
        ]
      }
    },
    {
      type: 'Feature',
      properties: { name: 'Area' },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [-73.984, 40.7425],
            [-73.977, 40.7425],
            [-73.977, 40.7465],
            [-73.984, 40.7465],
            [-73.984, 40.7425]
          ]
        ]
      }
    }
  ]
};
