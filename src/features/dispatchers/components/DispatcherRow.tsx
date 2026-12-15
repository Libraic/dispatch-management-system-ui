import { type FC } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { DISPATCHERS_VIEW_COLUMNS_LAYOUT } from "#/features/dispatchers/components/dispatchersTable.constants";
import { getAvatarColor, getInitials } from "#/shared/utils/table.utils";
import { TableCell } from "#/shared/ui/Table/public/TableCell";
import { getDispatcherEditorRoute } from "#/shared/routes/routes";
import type { GetDispatcherByCriteriaResponse } from "#/features/dispatchers/api/dispatcher.api.types";
import { formatPhoneNumberInGroups } from "#/shared/ui/InputField/components/public/PhoneNumberInputField/PhoneNumberInputField.utils";
import { PHONE_COUNTRIES } from "#/shared/ui/InputField/components/public/PhoneNumberInputField/PhoneNumberInputField.constants";
import { BLANK_SPACE } from "#/shared/constants/global-constants";

type DispatcherRowProps = {
  dispatcher: GetDispatcherByCriteriaResponse;
};

const formatDispatcherPhoneNumber = ({
  phoneCountryCode,
  phoneNumber,
}: GetDispatcherByCriteriaResponse) => {
  if (!phoneNumber) {
    return undefined;
  }
  const country = PHONE_COUNTRIES.find(
    (phoneCountry) => phoneCountry.isoCode === phoneCountryCode,
  );
  if (!country) {
    return phoneNumber;
  }
  // e.g. "🇺🇸 (+1) 123 456 789 0"
  return [
    country.flag,
    `(${country.dialCode})`,
    formatPhoneNumberInGroups(phoneNumber, country.maxDigits),
  ].join(BLANK_SPACE);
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
        <div
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[0.7rem] font-semibold ${getAvatarColor(dispatcher.name)}`}
        >
          {getInitials(dispatcher.name)}
        </div>
        <TableCell data={dispatcher.name} styles="font-medium" />
      </div>
      <TableCell
        data={formatDispatcherPhoneNumber(dispatcher)}
        styles="tabular-nums"
      />
    </div>
  );
};
