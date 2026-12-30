import { fixedOffset } from './demos/fixedOffset';
import {
  type DisableableElement,
  type NotificationElement,
  query,
  readNumber,
  setError,
  type ValueElement
} from './helpers/dom';
import { createEditor } from './helpers/editor';
import { parse, stringify } from './helpers/geojson';
import { createPreview } from './helpers/preview';
import { sample } from './helpers/sample';

/** "Fixed offset" tab: edit or open GeoJSON, then copy or download the result. */
export function setupFixedPanel(): void {
  const xInput = query<ValueElement>('#fixed-x');
  const yInput = query<ValueElement>('#fixed-y');
  const zInput = query<ValueElement>('#fixed-z');
  const input = createEditor('#fixed-input', 'Input GeoJSON');
  const output = createEditor('#fixed-output', 'Offset GeoJSON');
  const preview = createPreview(query('#fixed-preview'));
  const errorMessage = query<NotificationElement>('#fixed-error');
  const fileInput = query<HTMLInputElement>('#fixed-file');
  const copyButton = query<DisableableElement>('#fixed-copy');
  const downloadButton = query<DisableableElement>('#fixed-download');
  const status = query('#fixed-status');

  const update = (): void => {
    status.textContent = '';
    try {
      const source = parse(input.value);
      const z = zInput.value.trim() === '' ? undefined : readNumber(zInput);
      const result = fixedOffset(source, readNumber(xInput), readNumber(yInput), z);
      preview.render(source, result);
      output.value = stringify(result);
      setError(errorMessage);
    } catch (error) {
      preview.clear();
      output.value = '';
      setError(errorMessage, error);
    }
    copyButton.disabled = output.value === '';
    downloadButton.disabled = output.value === '';
  };

  const openFile = async (): Promise<void> => {
    const file = fileInput.files?.[0];
    if (!file) return;
    try {
      input.value = await file.text();
    } catch (error) {
      setError(errorMessage, error);
    } finally {
      // Allow the same file to be selected again.
      fileInput.value = '';
    }
  };

  const copy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(output.value);
      status.textContent = 'Copied.';
    } catch (error) {
      setError(errorMessage, error);
    }
  };

  const download = (): void => {
    const url = URL.createObjectURL(new Blob([output.value], { type: 'application/geo+json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'offset.geojson';
    link.click();
    URL.revokeObjectURL(url);
  };

  input.value = stringify(sample);

  for (const field of [xInput, yInput, zInput]) {
    field.addEventListener('cds-number-input', update);
  }
  // Also sent when `value` is set from code.
  input.addEventListener('change', update);
  fileInput.addEventListener('change', () => void openFile());
  copyButton.addEventListener('click', () => void copy());
  downloadButton.addEventListener('click', download);
  query('#fixed-open').addEventListener('click', () => {
    fileInput.click();
  });
  query('#fixed-reset').addEventListener('click', () => {
    input.value = stringify(sample);
  });

  update();
}
