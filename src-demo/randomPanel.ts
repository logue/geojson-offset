import { randomFeatureOffset } from './demos/randomFeatureOffset';
import {
  type NotificationElement,
  query,
  readNumber,
  setError,
  type ToggleElement,
  type ValueElement
} from './helpers/dom';
import { stringify } from './helpers/geojson';
import { renderPreview } from './helpers/preview';
import { sample } from './helpers/sample';

/** "Random offset" tab: compare one shared offset with one offset per feature. */
export function setupRandomPanel(): void {
  const fields = ['#random-x-min', '#random-x-max', '#random-y-min', '#random-y-max'].map(
    selector => query<ValueElement>(selector)
  );
  const perFeature = query<ToggleElement>('#random-per-feature');
  const output = query<ValueElement>('#random-output');
  const preview = query<SVGSVGElement>('#random-preview');
  const errorMessage = query<NotificationElement>('#random-error');

  const update = (): void => {
    const [xMin = 0, xMax = 0, yMin = 0, yMax = 0] = fields.map(field => readNumber(field));
    try {
      const result = randomFeatureOffset(sample, [xMin, xMax], [yMin, yMax], perFeature.toggled);
      renderPreview(preview, sample, result);
      output.value = stringify(result);
      setError(errorMessage);
    } catch (error) {
      preview.replaceChildren();
      output.value = '';
      setError(errorMessage, error);
    }
  };

  for (const field of fields) {
    field.addEventListener('cds-number-input', update);
  }
  perFeature.addEventListener('cds-toggle-changed', update);
  query('#random-roll').addEventListener('click', update);

  update();
}
