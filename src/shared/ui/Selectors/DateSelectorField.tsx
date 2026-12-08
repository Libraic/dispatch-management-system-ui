import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { TextField } from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import * as React from "react";
import dayjs, { Dayjs } from "dayjs";
import { ErrorContainer } from "#/shared/ui/ErrorContainer/ErrorContainer";

type DateSelectorFieldProps = {
  label: string;
  date: string;
  setDate: (date: string) => void;
  errorMessage?: string;
};

export const DateSelectorField: React.FC<DateSelectorFieldProps> = ({
  label,
  date,
  setDate,
  errorMessage,
}) => {
  const [value, setValue] = React.useState<Dayjs | null>(
    date ? dayjs(date) : null,
  );

  const handleChange = (newValue: Dayjs | null) => {
    setValue(newValue);
    if (newValue) {
      setDate(newValue.format("YYYY-MM-DD"));
    }
  };

  return (
    <div className="flex flex-col min-h-[6.6rem]">
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DatePicker
          label={label}
          value={value}
          onChange={handleChange}
          enableAccessibleFieldDOMStructure={false}
          slots={{ textField: TextField }}
          slotProps={{
            textField: {
              variant: "outlined",
              sx: {
                width: 280,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "18px",
                  "& fieldset": {
                    borderColor: "var(--color-light-grey)",
                    borderWidth: "2px",
                  },
                  "&:hover fieldset": {
                    borderColor: "var(--color-light-grey)",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "var(--color-solid-blue)",
                  },
                  "& .MuiOutlinedInput-input": {
                    padding: "1.15rem 1.2rem",
                    fontFamily: "'Inter Tight', sans-serif",
                    fontSize: "0.85rem",
                  },
                },
                "& .MuiInputLabel-root": {
                  fontFamily: "'Inter Tight', sans-serif",
                  fontSize: "0.95rem",
                  fontWeight: 300,
                  color: "black",
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "var(--color-solid-blue)",
                  fontWeight: 400,
                },
              },
            },
            day: {
              sx: {
                // Selected day
                "&.Mui-selected": {
                  backgroundColor: "var(--color-solid-blue)",
                  color: "white",
                },
              },
            },
          }}
        />
      </LocalizationProvider>
      {errorMessage && <ErrorContainer errorMessage={errorMessage} />}
    </div>
  );
};
