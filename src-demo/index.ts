/** Demo Code */
// Carbon Web Components used by the demo.
import '@carbon/web-components/es/components/button/index.js';
import '@carbon/web-components/es/components/link/index.js';
import '@carbon/web-components/es/components/notification/index.js';
import '@carbon/web-components/es/components/number-input/index.js';
import '@carbon/web-components/es/components/select/index.js';
import '@carbon/web-components/es/components/tabs/index.js';
import '@carbon/web-components/es/components/toggle/index.js';
import '@carbon/web-components/es/components/ui-shell/index.js';

import copyIcon from '@carbon/icons/es/copy/16.js';
import downloadIcon from '@carbon/icons/es/download/16.js';
import folderOpenIcon from '@carbon/icons/es/folder--open/16.js';
import renewIcon from '@carbon/icons/es/renew/16.js';
import resetIcon from '@carbon/icons/es/reset/16.js';

import fixedSource from './demos/fixedOffset.ts?raw';
import typesSource from './demos/geometryTypes.ts?raw';
import randomSource from './demos/randomFeatureOffset.ts?raw';
import { setupFixedPanel } from './fixedPanel';
import { query, type ToggleElement, type ValueElement } from './helpers/dom';
import { createEditor } from './helpers/editor';
import { setupEmbed } from './helpers/embed';
import { addIcon } from './helpers/icon';
import { setupRandomPanel } from './randomPanel';
import { setupTypesPanel } from './typesPanel';

import 'ol/ol.css';
import './styles.scss';

// Theme
const themeToggle = query<ToggleElement>('#theme-toggle');

const setDark = (dark: boolean): void => {
  document.documentElement.dataset.carbonTheme = dark ? 'g100' : 'white';
  themeToggle.toggled = dark;
};

themeToggle.addEventListener('cds-toggle-changed', event => {
  setDark((event as CustomEvent<{ checked: boolean }>).detail.checked);
});
setDark(globalThis.matchMedia('(prefers-color-scheme: dark)').matches);
setupEmbed(setDark);

// Tabs (`?tab=<id>` selects the initial tab)
const tabs = query<ValueElement>('#demo-tabs');
const panels = [...document.querySelectorAll<HTMLElement>('.demo-panel')];

const showPanel = (id: string): void => {
  for (const panel of panels) {
    panel.hidden = panel.id !== `panel-${id}`;
  }
};

tabs.addEventListener('cds-tabs-selected', event => {
  showPanel((event as CustomEvent<{ item: ValueElement }>).detail.item.value);
});

const requestedTab = new URLSearchParams(globalThis.location.search).get('tab');
if (requestedTab && panels.some(panel => panel.id === `panel-${requestedTab}`)) {
  tabs.value = requestedTab;
  showPanel(requestedTab);
}

addIcon('#fixed-open', folderOpenIcon);
addIcon('#fixed-reset', resetIcon);
addIcon('#fixed-download', downloadIcon);
addIcon('#fixed-copy', copyIcon);
addIcon('#random-roll', renewIcon);

// The source shown in each tab is the module that the tab runs.
createEditor('#fixed-source', 'Source code', 'typescript').value = fixedSource.trim();
createEditor('#random-source', 'Source code', 'typescript').value = randomSource.trim();
createEditor('#types-source', 'Source code', 'typescript').value = typesSource.trim();

setupFixedPanel();
setupRandomPanel();
setupTypesPanel();
