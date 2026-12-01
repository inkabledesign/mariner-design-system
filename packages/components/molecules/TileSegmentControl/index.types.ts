import type { IconName } from '../../types/icons.type';

export interface TileSegmentControlOption<T extends string = string> {
  /** Unique option identifier returned from `onChange`. */
  id: T;

  /** Short label under the icon. */
  label: string;

  /** 32px glyph shown above the label. */
  iconName: IconName;
}

export interface TileSegmentControlProps<T extends string = string> {
  /** Equal-width icon tiles separated by vertical dividers. */
  options: TileSegmentControlOption<T>[];

  /** Currently selected option id. */
  selectedId: T;

  /** Called with the tapped option id. */
  onChange: (id: T) => void;

  /** Theme mode for icon colour resolution. @default 'light' */
  themeMode?: 'light' | 'dark';

  /** Additional Tailwind classes for the container. */
  className?: string;
}
