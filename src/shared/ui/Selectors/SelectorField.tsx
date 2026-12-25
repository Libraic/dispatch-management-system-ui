import { useState } from "react";
import { BORDER_NORMAL_COLOR } from "#/shared/constants/tailwind/tailwindColors.constants";
import type { TailwindProperties } from "#/shared/types/style";
import { InputFieldLabel } from "#/shared/ui/InputField/components/public/InputFieldLabel";

type SelectFormData<D extends string | number> = {
  initialValue?: D;
  data: D[];
  setElement: (value: string) => void;
  label: string;
  tailwindProperties?: TailwindProperties;
};

export const SelectorField = <D extends string | number>({
  initialValue,
  data,
  setElement,
  label,
  tailwindProperties,
}: SelectFormData<D>) => {
  const [borderColor, setBorderColor] = useState("border-light-grey");
  return (
    <div className={`relative ${borderColor}`}>
      {/* Keeps the label clear of the rounded corner. */}
      <div className="absolute left-1.5 top-0">
        <InputFieldLabel
          label={label}
          isFocused={borderColor === BORDER_NORMAL_COLOR}
          isMandatory={false}
        />
      </div>
      <select
        className={`
          flex items-center py-0.5 px-2
          ${tailwindProperties?.width || "w-fit"} 
          bg-transparent rounded-[0.75rem] 
          border-2 focus:outline-none focus:ring-0 
          text-center font-light text-[0.9rem] 
          hover:cursor-pointer select-none ${borderColor} h-[2.5rem]
        `}
        value={initialValue}
        onFocus={() => setBorderColor(BORDER_NORMAL_COLOR)}
        onBlur={() => setBorderColor("border-light-grey")}
        onChange={(e) => {
          setElement(e.target.value);
        }}
      >
        {data.map((name, index) => (
          <option key={index}>{name}</option>
        ))}
      </select>
    </div>
  );
};
