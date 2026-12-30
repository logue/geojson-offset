// declare module '*.css';
declare module '*.scss';

// `@carbon/icons` has no type definitions.
declare module '@carbon/icons/es/*' {
  const icon: Parameters<typeof import('@carbon/icon-helpers').toSVG>[0];
  export default icon;
}

interface ImportMetaEnv {
  /** package.json version value. */
  readonly APP_VERSION: string;
  /** Last build date */
  readonly BUILD_DATE: string;
  /** Static Site Generation to Markdown */
  readonly SSG_MD: boolean;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}

/*
declare module '*.vue' {
  import type { DefineComponent } from 'vue';
  const component: DefineComponent<
    Record<string, never>,
    Record<string, never>,
    any
  >;
  export default component;
}

// Example when you are using rsbuild-plugin-yaml, comment out below:
declare module '*.yml' {
  const content: Record<string, any>;
  export default content;
}
declare module '*.yaml' {
  const content: Record<string, any>;
  export default content;
}
*/
