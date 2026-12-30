import { carbonDark, carbonLight } from '@c60/codemirror-theme';
import { javascript } from '@codemirror/lang-javascript';
import { json } from '@codemirror/lang-json';
import { EditorView } from '@codemirror/view';
// Registers `<code-mirror>`.
import 'vue-codemirror6/wc-auto';

import { query } from './dom';
import { isDark, onThemeChange } from './theme';

type CodeMirrorElement = HTMLElementTagNameMap['code-mirror'];

/** Page styles do not reach the shadow DOM, but CSS variables do. */
const layout = EditorView.theme({
  '&': { height: 'var(--editor-height)', maxHeight: 'var(--editor-max-height, none)' },
  // The page draws the focus ring around the element.
  '&.cm-focused': { outline: 'none' }
});

/** Sets up a `<code-mirror>` element in `index.html`. */
export function createEditor(
  selector: string,
  label: string,
  language: 'json' | 'typescript' = 'json'
): CodeMirrorElement {
  const editor = query<CodeMirrorElement>(selector);
  const attributes = EditorView.contentAttributes.of({ 'aria-label': label });

  const applyTheme = (): void => {
    editor.extensions = [isDark() ? carbonDark : carbonLight, layout, attributes];
  };
  applyTheme();
  onThemeChange(applyTheme);

  editor.language = language === 'json' ? json() : javascript({ typescript: true });
  return editor;
}
