import type { GeoJsonValue } from '@/types/GeoJsonValue';
import type { Position } from 'geojson';

export { Meta } from './types/Meta';

function validateGeoJSON(geojson: unknown): asserts geojson is GeoJsonValue {
  if (geojson === null || geojson === undefined) {
    throw new TypeError('[geojson-offset] GeoJSON object cannot be null or undefined');
  }
  if (typeof geojson !== 'object') {
    throw new TypeError('[geojson-offset] Invalid GeoJSON object');
  }
}

function validateOffsets(xOffset: number, yOffset: number, zOffset?: number): void {
  if (!Number.isFinite(xOffset) || !Number.isFinite(yOffset)) {
    throw new RangeError('[geojson-offset] Offset values must be finite numbers');
  }

  if (zOffset !== undefined && !Number.isFinite(zOffset)) {
    throw new RangeError('[geojson-offset] Z-offset value must be a finite number');
  }
}

function offsetPosition(coordinates: Position, x: number, y: number, z?: number): void {
  coordinates[0] += x;
  coordinates[1] += y;
  if (z !== undefined && coordinates.length > 2) {
    coordinates[2] = (coordinates[2] ?? 0) + z;
  }
}

function offsetPositions(coordinates: Position[], x: number, y: number, z?: number): void {
  for (const position of coordinates) {
    offsetPosition(position, x, y, z);
  }
}

function offsetPositionGroups(coordinates: Position[][], x: number, y: number, z?: number): void {
  for (const group of coordinates) {
    offsetPositions(group, x, y, z);
  }
}

function applyOffset(geojson: unknown, xOffset: number, yOffset: number, zOffset?: number): void {
  validateGeoJSON(geojson);
  applyOffsetToGeoJSON(geojson, xOffset, yOffset, zOffset);
}

function applyOffsetToGeoJSON(
  geojson: GeoJsonValue,
  xOffset: number,
  yOffset: number,
  zOffset?: number
): void {
  const type = geojson.type;
  switch (type) {
    case 'Point':
      offsetPosition(geojson.coordinates, xOffset, yOffset, zOffset);
      break;
    case 'MultiPoint':
    case 'LineString':
      offsetPositions(geojson.coordinates, xOffset, yOffset, zOffset);
      break;
    case 'MultiLineString':
    case 'Polygon':
      offsetPositionGroups(geojson.coordinates, xOffset, yOffset, zOffset);
      break;
    case 'MultiPolygon':
      for (const polygon of geojson.coordinates) {
        offsetPositionGroups(polygon, xOffset, yOffset, zOffset);
      }
      break;
    case 'Feature':
      if (geojson.geometry !== null) {
        applyOffset(geojson.geometry, xOffset, yOffset, zOffset);
      }
      break;
    case 'FeatureCollection':
      for (const feature of geojson.features) {
        applyOffset(feature, xOffset, yOffset, zOffset);
      }
      break;
    case 'GeometryCollection':
      for (const geometry of geojson.geometries) {
        applyOffset(geometry, xOffset, yOffset, zOffset);
      }
      break;
    default:
      throw new TypeError(`[geojson-offset] ${String(type)} is not a supported GeoJSON type`);
  }
}

/**
 * Add offset to GeoJSON coordinates.
 *
 * @param geojson - GeoJSON to change
 * @param xOffset - X-coordinate offset
 * @param yOffset - Y-coordinate offset
 * @param zOffset - Z-coordinate offset
 * @returns The modified GeoJSON object with the same type as input
 */
export const offset = <T extends GeoJsonValue>(
  geojson: T,
  xOffset: number,
  yOffset: number,
  zOffset?: number
): T => {
  validateGeoJSON(geojson);
  validateOffsets(xOffset, yOffset, zOffset);
  applyOffsetToGeoJSON(geojson, xOffset, yOffset, zOffset);
  return geojson;
};

function randomOffsetInRange(range: Position, errorMessage: string): number {
  if (!Array.isArray(range) || range.length < 2) {
    throw new RangeError(errorMessage);
  }

  const min = range[0] ?? 0;
  const max = range[1] ?? 0;
  return min + (max - min) * Math.random();
}

/**
 * Add random offset to GeoJSON coordinates.
 *
 * @param geojson - GeoJSON to change
 * @param xRange - X-coordinate offset range [min, max]
 * @param yRange - Y-coordinate offset range [min, max]
 * @param zRange - Z-coordinate offset range [min, max] (optional)
 * @returns The modified GeoJSON object with the same type as input
 */
export const randomOffset = <T extends GeoJsonValue>(
  geojson: T,
  xRange: Position,
  yRange: Position,
  zRange?: Position
): T => {
  const xOffset = randomOffsetInRange(
    xRange,
    '[geojson-offset] Range arrays must have at least 2 elements'
  );
  const yOffset = randomOffsetInRange(
    yRange,
    '[geojson-offset] Range arrays must have at least 2 elements'
  );
  const zOffset =
    zRange === undefined
      ? undefined
      : randomOffsetInRange(zRange, '[geojson-offset] Z-range array must have at least 2 elements');

  return offset(geojson, xOffset, yOffset, zOffset);
};

export { offset as default };

export { type GeoJsonValue } from '@/types/GeoJsonValue';
