import * as React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getTrailerEditorRoute } from "#/shared/routes/routes";
import { TableCell } from "#/shared/ui/Table/public/TableCell";
import { TooltipTableCell } from "#/shared/ui/Table/public/TooltipTableCell";
import { getTrailerTypeInitials } from "#/features/trailers/utils/trailerUtils";
import type { TrailerData } from "#/features/trailers/api/trailer.api.types";
import { TRAILERS_VIEW_COLUMNS_LAYOUT } from "#/features/trailers/constants/trailersTableConstants";
import type { Page } from "#/shared/types/api.types";

export const TrailersTableContent: React.FC<{
  trailers: Page<TrailerData>;
}> = ({ trailers }) => {
  const navigate = useNavigate();
  const { companyUuid } = useParams();
  const openTrailerEditor = (trailerId: string) =>
    navigate(`/${companyUuid!}${getTrailerEditorRoute(trailerId)}`);

  return (
    <>
      {trailers.content.map((trailer) => (
        <div
          key={trailer.uuid}
          role="button"
          tabIndex={0}
          onClick={() => openTrailerEditor(trailer.uuid)}
          className={`
            grid cursor-pointer items-center ${TRAILERS_VIEW_COLUMNS_LAYOUT} h-[2.75rem] relative
            border-b border-gray-100
            text-[0.9rem] text-gray-500
            transition-[background-color,box-shadow] duration-150
            hover:z-[1]
            hover:bg-gray-50
            hover:shadow-[0_2px_8px_rgba(16,24,40,0.08)]
          `}
        >
          <TableCell
            data={trailer.trailerNumber}
            styles="font-medium tabular-nums"
          />
          <TooltipTableCell
            data={getTrailerTypeInitials(trailer.trailerType)}
            tooltip={trailer.trailerType}
          />
          <TableCell data={trailer.trailerYear} styles="tabular-nums" />
          <TableCell data={trailer.vinNumber} styles="tabular-nums" />
          <TableCell data={trailer.trailerMake} />
          <button
            type="button"
            aria-label="Trailer actions"
            onClick={(event) => event.stopPropagation()}
            className="flex h-8 w-8 items-center justify-center rounded-md text-gray-400 hover:cursor-pointer hover:bg-gray-100 hover:text-gray-700"
          >
            •••
          </button>
        </div>
      ))}
    </>
  );
};
