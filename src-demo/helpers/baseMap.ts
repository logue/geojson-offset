import MVT from 'ol/format/MVT';
import VectorTileLayer from 'ol/layer/VectorTile';
import VectorTileSource from 'ol/source/VectorTile';
import Fill from 'ol/style/Fill';
import Stroke from 'ol/style/Stroke';
import Style, { type StyleFunction } from 'ol/style/Style';

import { themeColor } from './theme';

/**
 * Vector tiles of OpenStreetMap (Shortbread schema).
 * @see {@link https://operations.osmfoundation.org/policies/vector/ | Vector Tile Usage Policy}
 */
const TILE_URL = 'https://vector.openstreetmap.org/shortbread_v1/{z}/{x}/{y}.mvt';
const TILE_MAX_ZOOM = 14;
// Opens in a new tab: openstreetmap.org cannot be shown inside the documentation site's iframe.
const ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors';

const MAJOR_ROADS = new Set(['motorway', 'trunk', 'primary', 'secondary']);
const MINOR_ROADS = new Set([
  'tertiary',
  'unclassified',
  'residential',
  'living_street',
  'pedestrian'
]);

/** Blank map style: water, boundaries and roads only, in the colors of the current theme. */
function createStyle(): StyleFunction {
  const water = themeColor('layer-accent-01');
  const line = themeColor('border-subtle-01');
  const waterArea = new Style({ fill: new Fill({ color: water }) });
  const waterLine = new Style({ stroke: new Stroke({ color: water, width: 1.5 }) });
  const boundary = new Style({ stroke: new Stroke({ color: themeColor('border-strong-01') }) });
  const majorRoad = new Style({ stroke: new Stroke({ color: line, width: 2.5 }), zIndex: 1 });
  const minorRoad = new Style({ stroke: new Stroke({ color: line, width: 1 }) });

  return feature => {
    const kind = String(feature.get('kind'));
    switch (feature.get('layer')) {
      case 'ocean':
        return waterArea;
      case 'water_polygons':
        return kind === 'glacier' ? undefined : waterArea;
      case 'water_lines':
        return feature.get('tunnel') ? undefined : waterLine;
      case 'boundaries':
        return feature.get('maritime') ? undefined : boundary;
      case 'streets':
        if (MAJOR_ROADS.has(kind)) return majorRoad;
        return MINOR_ROADS.has(kind) ? minorRoad : undefined;
    }
  };
}

// Shared by all maps, so tiles are requested once.
const source = new VectorTileSource({
  attributions: ATTRIBUTION,
  attributionsCollapsible: false,
  // Layers left out (labels, buildings, land use, ...) are not parsed.
  format: new MVT({ layers: ['ocean', 'water_polygons', 'water_lines', 'boundaries', 'streets'] }),
  maxZoom: TILE_MAX_ZOOM,
  url: TILE_URL
});

/** Creates the blank map drawn under the data. */
export const createBaseMap = (): VectorTileLayer => new VectorTileLayer({ source });

/** Applies the colors of the current theme. */
export function styleBaseMap(layer: VectorTileLayer): void {
  layer.setBackground(themeColor('background'));
  layer.setStyle(createStyle());
}
