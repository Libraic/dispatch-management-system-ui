export interface ContextMenuActionItem {
  action: () => void;
  label: string;
  icon: string;
  level?: number;
}
