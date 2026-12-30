/** Reads a Carbon color token of the current theme. Canvas drawing cannot use CSS variables. */
export const themeColor = (token: string): string =>
  getComputedStyle(document.documentElement).getPropertyValue(`--cds-${token}`).trim();

/** Whether the dark theme is in use. */
export const isDark = (): boolean => document.documentElement.dataset.carbonTheme === 'g100';

/** Calls the listener each time the theme changes. */
export function onThemeChange(listener: () => void): void {
  new MutationObserver(listener).observe(document.documentElement, {
    attributeFilter: ['data-carbon-theme']
  });
}
