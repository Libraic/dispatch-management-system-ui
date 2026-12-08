type SidebarDividerProps = {
  className?: string;
};

export const SidebarDivider = ({ className = "mt-5" }: SidebarDividerProps) => (
  <div className={`mx-3 border-t border-sidebar-divider ${className}`} />
);
