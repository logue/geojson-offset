import { samples, shiftSample } from './demos/geometryTypes';
import { query, type ValueElement } from './helpers/dom';
import { createEditor } from './helpers/editor';
import { stringify } from './helpers/geojson';
import { createPreview } from './helpers/preview';

import type { GeoJSON } from 'geojson';

type SampleName = keyof typeof samples;

const isSampleName = (value: string): value is SampleName => Object.hasOwn(samples, value);

/** "GeoJSON types" tab: the same call for every supported type. */
export function setupTypesPanel(): void {
  const select = query<ValueElement>('#types-select');
  const input = createEditor('#types-input', 'GeoJSON before the offset');
  const output = createEditor('#types-output', 'GeoJSON after the offset');
  const preview = createPreview(query('#types-preview'));

  const update = (name: string): void => {
    if (!isSampleName(name)) return;
    const before = structuredClone(samples[name]) as GeoJSON;
    const after = shiftSample(name) as GeoJSON;
    preview.render(before, after);
    input.value = stringify(before);
    output.value = stringify(after);
  };

  select.append(
    ...Object.keys(samples).map(name => {
      const item = document.createElement('cds-select-item');
      item.setAttribute('value', name);
      item.setAttribute('label', name);
      item.textContent = name;
      return item;
    })
  );
  select.addEventListener('cds-select-selected', event => {
    update((event as CustomEvent<{ value: string }>).detail.value);
  });

  select.value = 'Polygon';
  update('Polygon');
}
