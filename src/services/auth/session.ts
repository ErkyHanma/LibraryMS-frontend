import axios from "axios";
import type {
  LoginRefreshTokenRequestDto,
  LoginRefreshTokenResponseDto,
} from "@/types";

const API_URL = import.meta.env.VITE_BACKEND_URL;
const ACCESS_TOKEN_KEY = "accessToken";
const REFRESH_TOKEN_KEY = "refreshToken";

let refreshPromise: Promise<string> | null = null;

export function getAccessToken(): string | null {
  return localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function getRefreshToken(): string | null {
  return localStorage.getItem(REFRESH_TOKEN_KEY);
}

export function storeSession(accessToken: string, refreshToken: string) {
  localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
}

export function clearStoredSession() {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}

async function requestNewAccessToken(): Promise<string> {
  const refreshToken = getRefreshToken();

  if (!refreshToken) {
    throw new Error("No refresh token stored");
  }

  const payload: LoginRefreshTokenRequestDto = { refreshToken };
  const res = await axios.post<LoginRefreshTokenResponseDto>(
    `${API_URL}/auth/refresh-token`,
    payload,
  );

  storeSession(res.data.accessToken, res.data.refreshToken);
  return res.data.accessToken;
}

// Concurrent callers share one request because the backend rotates the
// refresh token on every successful call.
export function refreshSession(): Promise<string> {
  if (!refreshPromise) {
    refreshPromise = requestNewAccessToken().finally(() => {
      refreshPromise = null;
    });
  }

  return refreshPromise;
}
