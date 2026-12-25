import { type FC } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { DISPATCHERS_VIEW_COLUMNS_LAYOUT } from "#/features/dispatchers/components/dispatchersTable.constants";
import { Avatar } from "#/shared/ui/Avatar/Avatar";
import { TableCell } from "#/shared/ui/Table/public/TableCell";
import { getDispatcherEditorRoute } from "#/shared/routes/routes";
import type { GetDispatcherByCriteriaResponse } from "#/features/dispatchers/api/dispatcher.api.types";
import { formatPhoneNumberInGroups } from "#/shared/utils/phoneNumber.utils";

type DispatcherRowProps = {
  dispatcher: GetDispatcherByCriteriaResponse;
};

export const DispatcherRow: FC<DispatcherRowProps> = ({ dispatcher }) => {
  const navigate = useNavigate();
  const { companyUuid } = useParams();
  const openDispatcherEditor = () =>
    navigate(`/${companyUuid!}${getDispatcherEditorRoute(dispatcher.id)}`);

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={openDispatcherEditor}
      className={`
        grid cursor-pointer items-center ${DISPATCHERS_VIEW_COLUMNS_LAYOUT} h-[2.75rem] relative
        border-b border-gray-100
        text-[0.9rem] text-gray-500
        transition-[background-color,box-shadow] duration-150
        hover:z-[1]
        hover:bg-gray-50
        hover:shadow-[0_2px_8px_rgba(16,24,40,0.08)]
      `}
    >
      <div className="flex min-w-0 items-center gap-3">
        <Avatar
          name={dispatcher.name}
          imageUrl={dispatcher.avatarUrl}
          styles="h-7 w-7"
          showInitials={false}
        />
        <TableCell data={dispatcher.name} styles="font-medium" />
      </div>
      <TableCell
        data={formatPhoneNumberInGroups(dispatcher.phoneNumber)}
        styles="tabular-nums"
      />
    </div>
  );
};
