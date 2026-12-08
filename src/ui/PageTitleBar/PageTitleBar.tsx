import { type FC } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

type PageTitleBarProps = {
  title: string;
  backRoute: string;
};

export const PageTitleBar: FC<PageTitleBarProps> = ({ title, backRoute }) => {
  const navigate = useNavigate();

  return (
    <header className="flex items-center gap-x-3 h-[2.75rem] px-6 border-b border-sidebar-divider">
      <button
        type="button"
        aria-label="Go back"
        onClick={() => navigate(backRoute)}
        className="flex items-center justify-center w-8 h-8 rounded-[0.5rem] text-sidebar-item hover:bg-sidebar-item-hover-background hover:text-sidebar-item-hover hover:cursor-pointer transition-colors duration-150"
      >
        <ArrowLeft size={18} strokeWidth={1.75} />
      </button>
      <h1 className="text-[1.15rem] font-semibold tracking-wide text-sidebar-item-hover">
        {title}
      </h1>
    </header>
  );
};
