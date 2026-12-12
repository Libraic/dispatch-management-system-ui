import * as React from "react";
import type { PageHeaderData } from "#/shared/types/page-types";

type TableNameProps = {
  headerData: PageHeaderData;
};

export const TableName: React.FC<TableNameProps> = ({ headerData }) => {
  return (
    <div className="flex flex-row items-center gap-x-[0.25rem]">
      <div className="flex flex-col">
        <h1 className="text-[1.35rem] font-semibold leading-tight tracking-tight text-sidebar-item-active">
          {headerData.header}
        </h1>
        <p className="mt-0.5 text-[0.82rem] font-light text-sidebar-item">
          {headerData.subheader}
        </p>
      </div>
    </div>
  );
};
