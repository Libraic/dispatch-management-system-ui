import type { ApiResponse } from "#/shared/types/api.types";
import type { LoginData } from "#/features/authentication/components/Login/Login.types";
import type {
  AuthenticationRequest,
  AuthenticationResponse,
} from "#/features/authentication/api/api.types";
import { BASE_URL } from "#/shared/api/constants/apiPaths.constants";
import api from "#/shared/api/client/apiClient";

const AUTHENTICATION_URL = BASE_URL + "/auth/authenticate";

export const authenticate = async (
  loginData: LoginData,
): ApiResponse<AuthenticationResponse> => {
  const request: AuthenticationRequest = {
    email: loginData.username,
    password: loginData.password,
  };
  return api.post<AuthenticationResponse>(AUTHENTICATION_URL, request);
};
