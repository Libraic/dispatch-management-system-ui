import type { FC } from "react";
import { TableCell } from "#/shared/ui/Table/public/TableCell";
import { useTooltip } from "#/shared/ui/Tooltip/useTooltip";

type TooltipTableCellProps = {
  /** The text rendered in the cell. */
  data?: string | number;
  /** The text shown when hovering over the cell. */
  tooltip?: string;
  styles?: string;
};

/**
 * A table cell showing a short text, whose details are revealed on hover.
 */
export const TooltipTableCell: FC<TooltipTableCellProps> = ({
  data,
  tooltip: tooltipText,
  styles,
}) => {
  const { hoverProps, tooltip } = useTooltip(tooltipText);

  return (
    <div className="min-w-0" {...hoverProps}>
      <TableCell data={data} styles={styles} />
      {tooltip}
    </div>
  );
};
