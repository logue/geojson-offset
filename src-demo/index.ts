import type { GeoJSON } from 'geojson';

import { offset } from '@/';

import '@carbon/styles/css/styles.css';
import '@carbon/web-components/es/components/button/index.js';
import '@carbon/web-components/es/components/number-input/index.js';
import '@carbon/web-components/es/components/notification/index.js';
import '@carbon/web-components/es/components/textarea/index.js';
import './styles.css';

interface CarbonNumberInput extends HTMLElement {
  value: string;
}

interface CarbonTextarea extends HTMLElement {
  value: string;
}

interface CarbonButton extends HTMLElement {
  disabled: boolean;
}

interface CarbonInlineNotification extends HTMLElement {
  kind: string;
  open: boolean;
  subtitle: string;
  title: string;
}

const exampleGeoJSON: GeoJSON = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: { name: 'Sample point', category: 'landmark' },
      geometry: {
        type: 'Point',
        coordinates: [-73.9857, 40.7484, 18]
      }
    },
    {
      type: 'Feature',
      properties: { name: 'Sample route', category: 'route' },
      geometry: {
        type: 'LineString',
        coordinates: [
          [-73.9857, 40.7484],
          [-73.9822, 40.7512],
          [-73.9781, 40.749]
        ]
      }
    }
  ]
};

const getElement = (id: string, tagName: string): HTMLElement => {
  const element = document.getElementById(id);
  if (!(element instanceof HTMLElement) || element.localName !== tagName) {
    throw new Error(`Required demo element "#${id}" was not found or has an unexpected type.`);
  }
  return element;
};

const xOffsetInput = getElement('x-offset', 'cds-number-input') as CarbonNumberInput;
const yOffsetInput = getElement('y-offset', 'cds-number-input') as CarbonNumberInput;
const zOffsetInput = getElement('z-offset', 'cds-number-input') as CarbonNumberInput;
const inputJSON = getElement('input-json', 'cds-textarea') as CarbonTextarea;
const outputJSON = getElement('output-json', 'cds-textarea') as CarbonTextarea;
const inputSummary = getElement('input-summary', 'span');
const resultSummary = getElement('result-summary', 'p');
const outputSize = getElement('output-size', 'span');
const statusMessage = getElement(
  'status-message',
  'cds-inline-notification'
) as CarbonInlineNotification;
const downloadButton = getElement('download-button', 'cds-button') as CarbonButton;
const fileInput = getElement('file-input', 'input') as HTMLInputElement;
const exampleText = JSON.stringify(exampleGeoJSON, undefined, 2);

const setStatus = (message: string, isError = false): void => {
  statusMessage.title = isError ? 'Unable to process GeoJSON' : 'GeoJSON Offset';
  statusMessage.subtitle = message;
  statusMessage.kind = isError ? 'error' : 'success';
  statusMessage.open = message.length > 0;
};

const formatBytes = (bytes: number): string =>
  bytes < 1024 ? `${bytes.toString()} B` : `${(bytes / 1024).toFixed(1)} KB`;

const updateInputSummary = (): void => {
  inputSummary.textContent = `${formatBytes(new Blob([inputJSON.value]).size)} · JSON`;
};

const clearResult = (): void => {
  outputJSON.value = '';
  resultSummary.textContent = 'Apply an offset to see the result';
  outputSize.textContent = 'No result yet';
  downloadButton.disabled = true;
};

const applyOffset = (): void => {
  try {
    const parsed: unknown = JSON.parse(inputJSON.value);
    if (typeof parsed !== 'object' || parsed === null || !('type' in parsed)) {
      throw new TypeError('Enter a GeoJSON object with a "type" property.');
    }

    const xOffset = xOffsetInput.value === '' ? NaN : Number(xOffsetInput.value);
    const yOffset = yOffsetInput.value === '' ? NaN : Number(yOffsetInput.value);
    const zOffset = zOffsetInput.value === '' ? undefined : Number(zOffsetInput.value);
    if (!Number.isFinite(xOffset) || !Number.isFinite(yOffset)) {
      throw new RangeError('Enter finite numbers for the X and Y offsets.');
    }
    if (zOffset !== undefined && !Number.isFinite(zOffset)) {
      throw new RangeError('Enter a finite number for the Z offset.');
    }

    const result = offset(parsed as GeoJSON, xOffset, yOffset, zOffset);
    const resultText = JSON.stringify(result, undefined, 2);
    outputJSON.value = resultText;
    resultSummary.textContent = 'Offset applied successfully';
    outputSize.textContent = `${formatBytes(new Blob([resultText]).size)} · JSON`;
    downloadButton.disabled = false;
    setStatus('Your GeoJSON has been updated.');
  } catch (error) {
    clearResult();
    setStatus(error instanceof Error ? error.message : 'Unable to process this GeoJSON.', true);
  }
};

async function loadSelectedFile(): Promise<void> {
  const file = fileInput.files?.[0];
  if (!file) {
    return;
  }

  try {
    inputJSON.value = await file.text();
    updateInputSummary();
    clearResult();
    setStatus(`${file.name} loaded. Apply an offset to see the result.`);
  } catch (error) {
    setStatus(
      error instanceof Error
        ? `Could not read the file: ${error.message}`
        : 'Could not read the file.',
      true
    );
  } finally {
    fileInput.value = '';
  }
}

async function copyResult(): Promise<void> {
  if (!outputJSON.value) {
    setStatus('Apply an offset before copying the result.', true);
    return;
  }

  try {
    await navigator.clipboard.writeText(outputJSON.value);
    setStatus('Result copied to clipboard.');
  } catch (error) {
    setStatus(
      error instanceof Error
        ? `Could not copy the result: ${error.message}`
        : 'Could not copy the result.',
      true
    );
  }
}

const applyButton = getElement('apply-button', 'cds-button') as CarbonButton;
const resetButton = getElement('reset-button', 'cds-button') as CarbonButton;
const uploadButton = getElement('upload-button', 'cds-button') as CarbonButton;
const copyButton = getElement('copy-button', 'cds-button') as CarbonButton;
const loadExampleButton = getElement('load-example-button', 'cds-button') as CarbonButton;

applyButton.addEventListener('click', applyOffset);

inputJSON.addEventListener('input', () => {
  updateInputSummary();
  clearResult();
  setStatus('');
});

for (const input of [xOffsetInput, yOffsetInput, zOffsetInput]) {
  input.addEventListener('cds-number-input', () => {
    clearResult();
    setStatus('');
  });
}

resetButton.addEventListener('click', () => {
  inputJSON.value = exampleText;
  xOffsetInput.value = '0.01';
  yOffsetInput.value = '-0.01';
  zOffsetInput.value = '';
  updateInputSummary();
  applyOffset();
});

loadExampleButton.addEventListener('click', () => {
  inputJSON.value = exampleText;
  updateInputSummary();
  clearResult();
  setStatus('Example GeoJSON loaded.');
});

uploadButton.addEventListener('click', () => {
  fileInput.click();
});
fileInput.addEventListener('change', () => {
  void loadSelectedFile();
});

copyButton.addEventListener('click', () => {
  void copyResult();
});

downloadButton.addEventListener('click', () => {
  if (!outputJSON.value) {
    setStatus('Apply an offset before downloading the result.', true);
    return;
  }

  const file = new Blob([outputJSON.value], { type: 'application/geo+json' });
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'geojson-offset.geojson';
  link.click();
  URL.revokeObjectURL(url);
  setStatus('GeoJSON download started.');
});

inputJSON.value = exampleText;
updateInputSummary();
applyOffset();
