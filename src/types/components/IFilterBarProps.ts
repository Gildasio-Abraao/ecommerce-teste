export interface IFilterBarProps {
  categories: string[];
  current?: string | null;
  onSelect: (category: string) => void;
}
