import { IconButton } from "#/shared/ui/Buttons/IconButton";
import { useContext } from "react";
import { GoogleIcon } from "#/shared/ui/GoogleIcon/GoogleIcon";
import { LoadContext } from "#/features/planner/context/LoadContext";
import { getBlankLocation } from "#/features/planner/utils/location.utils";

export const LoadLocationCreator = () => {
  const loadContext = useContext(LoadContext)!!;
  return (
    <div className="flex flex-row items-center gap-x-[1rem]">
      <IconButton
        icon={<GoogleIcon code="add_circle" />}
        action={() => {
          loadContext.setLoadData((prevData) => ({
            ...prevData,
            locations: [
              ...prevData.locations,
              getBlankLocation(
                prevData.locations[prevData.locations.length - 1].date,
                prevData.locations.length,
              ),
            ],
          }));
        }}
      />
      <p className={`font-light text-[0.9rem] tracking-wide`}>Add Location</p>
    </div>
  );
};
