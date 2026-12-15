import { ErrorType } from "#/shared/types/api.types";
import { TextualInputField } from "#/shared/ui/InputField/components/public/TextualInputField";
import { useContext, useState } from "react";
import type {
  LoginData,
  LoginError,
} from "#/features/authentication/components/Login/Login.types";
import { BLANK_STRING } from "#/shared/constants/globalConstants";
import { PasswordInputField } from "#/shared/ui/InputField/components/public/PasswordInputField";
import { SubmitButton } from "#/shared/ui/Buttons/SubmitButton";
import {
  BACKGROUND_NORMAL_COLOR,
  BORDER_NORMAL_COLOR,
  HOVER_BACKGROUND_SOLID_COLOR,
  HOVER_BORDER_SOLID_COLOR,
} from "#/shared/constants/tailwind/tailwindColors.constants";
import { ErrorContainer } from "#/shared/ui/ErrorContainer/ErrorContainer";
import { authenticate } from "#/features/authentication/api/login.api";
import { ToastContext } from "#/shared/ui/Toast/context/ToastContext";
import { handleApiError } from "#/shared/api/utils/api.utils";
import { useNavigate } from "react-router-dom";
import { DASHBOARD } from "#/shared/routes/routes";
import { validateLoginData } from "#/features/authentication/components/Login/Login.validation";
import { jwtDecode } from "jwt-decode";
import type { JwtPayload } from "#/features/authentication/api/api.types";
import type { ApiError } from "#/shared/types/api.types";

export const Login = () => {
  const [loginData, setLoginData] = useState<LoginData>({});
  const [loginErrors, setLoginErrors] = useState<LoginError>({});
  const { showToast } = useContext(ToastContext);
  const navigate = useNavigate();

  const authenticationFailedToast = () => {
    const error = {
      message: "Authentication failed.",
      type: ErrorType.General,
    } as ApiError;
    handleApiError({
      error: error,
      setFieldErrors: setLoginErrors,
      showToast,
    });
  };

  const login = async () => {
    const errors = validateLoginData(loginData);
    setLoginErrors(errors);
    if (Object.keys(errors).length !== 0) {
      return;
    }

    const response = await authenticate(loginData);
    if (!response.ok) {
      const error = response.error;
      handleApiError({
        error: error,
        setFieldErrors: setLoginErrors,
        showToast,
      });
      return;
    }

    if (!response.data.token) {
      authenticationFailedToast();
      return;
    }

    const token = response.data.token;
    const jwtPayload = jwtDecode<JwtPayload>(token);
    if (!jwtPayload.authorityId) {
      authenticationFailedToast();
      return;
    }

    localStorage.setItem("token", token);
    navigate(`/${encodeURIComponent(jwtPayload.authorityId)}${DASHBOARD}`);
  };

  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center">
      <div className="font-black mb-[3rem] text-[1.35rem]">
        <p>Log into your account</p>
      </div>
      <div className="flex flex-col w-[15rem] gap-y-[2rem]">
        <TextualInputField
          label="Email"
          placeholder="username@domain.com"
          inputFieldValue={loginData.username || BLANK_STRING}
          saveInputData={(username: string) =>
            setLoginData((prev) => ({ ...prev, username }))
          }
          tailwindProperties={{
            minHeight: BLANK_STRING,
          }}
        />
        <PasswordInputField
          label="Password"
          inputFieldValue={loginData.password || BLANK_STRING}
          saveInputData={(password: string) =>
            setLoginData((prev) => ({ ...prev, password }))
          }
          tailwindProperties={{
            minHeight: BLANK_STRING,
          }}
        />
      </div>
      <div className="flex flex-col w-[15rem]">
        <ErrorContainer
          errorMessage={loginErrors.credentials || BLANK_STRING}
        />
      </div>
      <div className="flex flex-col w-[15rem] my-5">
        <SubmitButton
          actionText="Login"
          action={login}
          tailwindProperties={{
            borderColor: BORDER_NORMAL_COLOR,
            backgroundColor: BACKGROUND_NORMAL_COLOR,
            textColor: "text-white",
            hoverBackgroundColor: HOVER_BACKGROUND_SOLID_COLOR,
            hoverBorderColor: HOVER_BORDER_SOLID_COLOR,
          }}
        />
      </div>
    </div>
  );
};
