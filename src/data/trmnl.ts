import generated from './trmnl.gen.json';

export type TrmnlPlugin = {
  id: number;
  name: string;
  description: string;
  /** The plugin's page in TRMNL's recipe list. */
  url: string;
  /** Path of the 800 by 480 screenshot under `public/`. */
  screenshot: string;
};

/** Every plugin published on TRMNL, the most installed first. */
export const trmnlPlugins: TrmnlPlugin[] = generated;
