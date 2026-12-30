import { getAttributes, toSVG } from '@carbon/icon-helpers';

import { query } from './dom';

/** Icon module of `@carbon/icons`. */
type IconDescriptor = Parameters<typeof toSVG>[0];

/** Adds a decorative Carbon icon to a `<cds-button>`. */
export function addIcon(selector: string, icon: IconDescriptor): void {
  // `toSVG` does not write the default attributes (such as `aria-hidden`) correctly by itself.
  const svg = toSVG({ ...icon, attrs: getAttributes(icon.attrs) as IconDescriptor['attrs'] });
  svg.setAttribute('slot', 'icon');
  query(selector).append(svg);
}
