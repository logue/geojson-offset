import OlMap from 'ol/Map';
import View from 'ol/View';
import { asArray } from 'ol/color';
import { createEmpty, extend } from 'ol/extent';
import GeoJSONFormat from 'ol/format/GeoJSON';
import { defaults as defaultInteractions } from 'ol/interaction/defaults';
import VectorLayer from 'ol/layer/Vector';
import { get as getProjection } from 'ol/proj';
import VectorSource from 'ol/source/Vector';
import CircleStyle from 'ol/style/Circle';
import Fill from 'ol/style/Fill';
import Stroke from 'ol/style/Stroke';
import Style from 'ol/style/Style';

import { createBaseMap, styleBaseMap } from './baseMap';
import { onThemeChange, themeColor } from './theme';

import type { GeoJSON } from 'geojson';

const PADDING = [32, 32, 32, 32];
/** Keeps a single point from being zoomed in all the way. */
const MAX_FIT_ZOOM = 16;

const format = new GeoJSONFormat({
  dataProjection: 'EPSG:4326',
  featureProjection: 'EPSG:3857'
});

/** Map that shows the data before and after the offset. */
export interface Preview {
  render: (before: GeoJSON, after: GeoJSON) => void;
  clear: () => void;
}

function createDataStyle(color: string, lineDash?: number[]): Style {
  const [red = 0, green = 0, blue = 0] = asArray(color);
  return new Style({
    fill: new Fill({ color: [red, green, blue, 0.15] }),
    image: new CircleStyle({ fill: new Fill({ color }), radius: 5 }),
    stroke: new Stroke({ color, lineDash, width: 2 })
  });
}

/** Creates a map in the element. */
export function createPreview(target: HTMLElement): Preview {
  const baseMap = createBaseMap();
  const beforeSource = new VectorSource();
  const afterSource = new VectorSource();
  const beforeLayer = new VectorLayer({ source: beforeSource });
  const afterLayer = new VectorLayer({ source: afterSource });

  const applyTheme = (): void => {
    styleBaseMap(baseMap);
    // Dashes tell the two states apart without relying on color.
    beforeLayer.setStyle(createDataStyle(themeColor('icon-secondary'), [5, 5]));
    afterLayer.setStyle(createDataStyle(themeColor('link-primary')));
  };
  applyTheme();
  onThemeChange(applyTheme);

  const view = new View({ center: [0, 0], zoom: 0 });
  const map = new OlMap({
    // The map moves only while it has focus, so it does not block scrolling the page.
    interactions: defaultInteractions({ onFocusOnly: true }),
    layers: [baseMap, beforeLayer, afterLayer],
    target,
    view
  });

  let needsFit = false;
  /** Fits the view to the data. A map in a hidden tab has no size, so it waits until shown. */
  const fit = (): void => {
    const size = map.getSize();
    if (!needsFit || !size || size.includes(0)) return;
    needsFit = false;

    const extent = createEmpty();
    for (const source of [beforeSource, afterSource]) {
      const sourceExtent = source.getExtent();
      if (sourceExtent) extend(extent, sourceExtent);
    }
    // Data without a location: show the whole world.
    const world = getProjection('EPSG:3857')?.getExtent();
    const fitted = Number.isFinite(extent[0]) ? extent : world;
    if (fitted) view.fit(fitted, { maxZoom: MAX_FIT_ZOOM, padding: PADDING, size });
  };
  map.on('change:size', fit);

  const clear = (): void => {
    beforeSource.clear();
    afterSource.clear();
  };

  return {
    clear,
    render: (before, after) => {
      const beforeFeatures = format.readFeatures(before);
      const afterFeatures = format.readFeatures(after);
      clear();
      beforeSource.addFeatures(beforeFeatures);
      afterSource.addFeatures(afterFeatures);
      needsFit = true;
      fit();
    }
  };
}
