export type FeatureIconName =
  | 'heart'
  | 'chip'
  | 'team'
  | 'clock';

export interface Feature {
  id: string;
  icon: FeatureIconName;
  title: string;
  description: string;
  highlight?: string;
}
