import * as React from "react";

type ErrorContainerProps = {
  errorMessage: string;
};

export const ErrorContainer: React.FC<ErrorContainerProps> = ({
  errorMessage,
}) => {
  return (
    <div className="flex flex-row items-center gap-x-1 mt-1 ml-2">
      <p className={`font-normal tracking-tight text-error-red text-[0.75rem]`}>
        {errorMessage}
      </p>
    </div>
  );
};
