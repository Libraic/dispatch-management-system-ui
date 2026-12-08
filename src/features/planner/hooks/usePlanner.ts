import { useContext, useEffect, useState } from "react";
import { EMPTY_ARRAY } from "#/shared/constants/global-constants";
import { DEFAULT_LOCALE } from "#/shared/constants/date-constants";
import { getWeekWithDayAndMonth } from "#/features/planner/utils/planner-utils";
import type { DispatchingRelation } from "#/features/planner/types/planner-types";
import { getCurrentWeekDays } from "#/shared/utils/date-utils";
import { getSchedulableDataByCompanyUuidAndStartAndEndDate } from "#/features/planner/api/planner.api";
import { ToastContext } from "#/shared/ui/Toast/context/ToastContext";
import { fromGetDriverLoadsResponsesToDispatcherLoadDataList } from "#/features/planner/utils/loads.transformer";
import { getSettings } from "#/features/companies/api/companies.api";
import {
  DEFAULT_TIMEZONE_DATA,
  type TimezoneData,
} from "#/features/companies/components/CompanySettings/TimezoneSettings/TimezoneSettings.constants";
import { getTimezoneDataByValue } from "#/shared/utils/timezone.utils";

export function usePlanner(companyId: string) {
  const [activeWeek, setActiveWeek] = useState(getCurrentWeekDays());
  const [dispatchingRelations, setDispatchingRelations] =
    useState<DispatchingRelation[]>(EMPTY_ARRAY);
  const [timezone, setTimezone] = useState<TimezoneData>(DEFAULT_TIMEZONE_DATA);

  const days = getWeekWithDayAndMonth(activeWeek);

  const extractWeekFromCalendar = (dates: Date[]) => {
    const vals = dates.map((date) => date.toLocaleDateString(DEFAULT_LOCALE));
    setActiveWeek(vals);
  };

  const { showToast } = useContext(ToastContext);

  useEffect(() => {
    const fetchData = async () => {
      const response = await getSchedulableDataByCompanyUuidAndStartAndEndDate(
        companyId,
        activeWeek,
      );

      if (!response.ok) {
        showToast(response.error.message);
        return;
      }

      const responses = response.data ?? EMPTY_ARRAY;

      const startDate = activeWeek[0];
      const endDate = activeWeek[activeWeek.length - 1];

      const relations = fromGetDriverLoadsResponsesToDispatcherLoadDataList(
        responses,
        startDate,
        endDate,
      );

      setDispatchingRelations(relations);

      const settings = await getSettings(companyId);
      if (!settings.ok) {
        showToast(settings.error.message);
        return;
      }

      setTimezone(getTimezoneDataByValue(settings.data.timezone));
    };

    fetchData().then(() => {});
  }, [companyId, activeWeek, showToast]);

  return {
    days,
    timezone,
    dispatchingRelations,
    setDispatchingRelations,
    extractWeekFromCalendar,
  };
}
