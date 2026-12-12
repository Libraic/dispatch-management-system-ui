import * as React from "react";

type PagesCounterProps = {
  records: number;
};

export const ItemsCounter: React.FC<PagesCounterProps> = ({ records }) => {
  return (
    <div
      className={`flex items-center h-[1.9rem] border rounded-[0.6rem] border-sidebar-divider bg-white px-2.5 font-medium text-[0.8rem] text-sidebar-item`}
    >
      {records} {records === 1 ? "Record" : "Records"}
    </div>
  );
};
