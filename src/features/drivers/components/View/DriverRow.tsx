import { Avatar } from "#/shared/ui/Avatar/Avatar";
import { TableCell } from "#/shared/ui/Table/public/TableCell";
import { TooltipTableCell } from "#/shared/ui/Table/public/TooltipTableCell";
import { getTrailerTypeInitials } from "#/features/trailers/utils/trailerUtils";
import { type FC, Fragment, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getDriverEditorRoute } from "#/shared/routes/routes";
import { ContextMenu } from "#/shared/ui/ContextMenu/public/ContextMenu";
import { getDeleteOption } from "#/shared/utils/contextMenuUtils";
import type { ContextMenuActionItem } from "#/shared/types/contextMenuTypes";
import { useContextMenu } from "#/shared/hooks/useContextMenu";
import { deleteDriverById } from "#/features/drivers/api/drivers.api";
import { ToastContext } from "#/shared/ui/Toast/context/ToastContext";
import { DriversTableContext } from "#/features/drivers/context/DriversTableContext";
import type { GetDriverByCriteriaResponse } from "#/features/drivers/api/api.types";
import { BLANK_STRING } from "#/shared/constants/globalConstants";
import { formatPhoneNumberInGroups } from "#/shared/utils/phoneNumber.utils";
import { DRIVERS_VIEW_COLUMNS_LAYOUT } from "#/features/drivers/components/View/DriversTable.constants";

type DriverRowProps = {
  driver: GetDriverByCriteriaResponse;
  currentPage: number;
  items: number;
};

export const DriverRow: FC<DriverRowProps> = ({
  driver,
  currentPage,
  items,
}) => {
  const { showToast } = useContext(ToastContext);
  const context = useContext(DriversTableContext)!!;

  const deleteDriver = async () => {
    const result = await deleteDriverById(driver.id);
    if (!result.ok) {
      showToast(result.error.message);
      return;
    }

    const pageToFetch =
      items === 1 && currentPage !== 0 ? currentPage - 1 : currentPage;
    context.fetchFn(pageToFetch);
  };

  const navigate = useNavigate();
  const { companyUuid } = useParams();
  const openDriverEditor = () =>
    navigate(`/${companyUuid!}${getDriverEditorRoute(driver.id)}`);

  const contextMenu = useContextMenu();
  const actionItems: ContextMenuActionItem[] = [getDeleteOption(deleteDriver)];

  return (
    <Fragment>
      <div
        role="button"
        tabIndex={0}
        onClick={openDriverEditor}
        className={`
          grid cursor-pointer items-center ${DRIVERS_VIEW_COLUMNS_LAYOUT} h-[2.75rem] relative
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
            name={driver.fullName ?? BLANK_STRING}
            imageUrl={driver.avatarUrl}
            styles="h-7 w-7"
            showInitials={false}
          />
          <TableCell data={driver.fullName} styles="font-medium" />
        </div>
        <TableCell data={formatPhoneNumberInGroups(driver.phoneNumber)} />
        <TableCell data={driver.truckNumber} styles="tabular-nums" />
        <TableCell data={driver.trailerNumber} styles="tabular-nums" />
        <TooltipTableCell
          data={getTrailerTypeInitials(driver.trailerType)}
          tooltip={driver.trailerType}
        />
        <button
          type="button"
          aria-label="Driver actions"
          className="flex h-8 w-8 items-center justify-center rounded-md text-gray-400 hover:cursor-pointer hover:bg-gray-100 hover:text-gray-700"
          onClick={(event) => {
            event.stopPropagation();
            contextMenu.open(event);
          }}
        >
          •••
        </button>
      </div>
      {contextMenu.isActive() && (
        <ContextMenu
          x={contextMenu.getX()}
          y={contextMenu.getY()}
          deactivateContextMenuFn={contextMenu.close}
          actions={actionItems}
        />
      )}
    </Fragment>
  );
};
