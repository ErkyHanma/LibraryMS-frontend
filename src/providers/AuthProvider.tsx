import { AuthContext, type AuthContextType } from "@/contexts/AuthContext";
import { ApiError } from "@/services/apiError";
import {
  clearStoredSession,
  getAccessToken,
  getRefreshToken,
  refreshSession,
  storeSession,
} from "@/services/auth/session";
import { api } from "@/services/axiosInstance";
import type {
  AuthUser,
  AuthUserDto,
  LoginDto,
  LoginResponseDto,
} from "@/types";
import { useState, useEffect, type ReactNode } from "react";
import { toast } from "sonner";

const DEMO_EMAIL = "demo@example.com";
const DEMO_PASSWORD = "DemoPa$$word123";

const fetchCurrentUser = async (): Promise<AuthUserDto | null> => {
  try {
    const res = await api.get<AuthUserDto>("/auth/me");
    return res.data;
  } catch (error) {
    console.error("Failed to get user:", error);

    // A 401 means the access token expired; the interceptor refreshes it.
    if (error instanceof ApiError && error.status !== 401) {
      toast.error(error.getUserMessage());
    }

    return null;
  }
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isDemo, setIsDemo] = useState(false);

  useEffect(() => {
    const initAuth = async () => {
      const clearSession = () => {
        clearStoredSession();
        setUser(null);
        setToken(null);
        setIsDemo(false);
      };

      try {
        if (!getAccessToken() && !getRefreshToken()) return;

        if (!getAccessToken()) {
          await refreshSession();
        }

        const userData = await fetchCurrentUser();

        if (!userData) {
          clearSession();
          window.location.href = "/auth/login";
          return;
        }

        setToken(getAccessToken());
        setUser(userData);
        setIsDemo(userData.role.toUpperCase() === "DEMO");
      } catch {
        clearSession();
        window.location.href = "/auth/login";
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (
    credentials: LoginDto,
  ): Promise<LoginResponseDto | null> => {
    setIsLoggingIn(true);
    try {
      const res = await api.post<LoginResponseDto>(
        "/auth/login",
        credentials,
      );

      if (res.data.user?.role.toUpperCase() === "DEMO") setIsDemo(true);

      setToken(res.data.accessToken);
      setUser(res.data.user);

      if (res.data.accessToken && res.data.refreshToken) {
        storeSession(res.data.accessToken, res.data.refreshToken);
      }

      toast.success("Logged in successfully");
      return res.data;
    } catch (error) {
      if (error instanceof ApiError) {
        toast.error(error.getUserMessage());
      } else if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("An unexpected error occurred");
      }

      console.error("Login failed:", error);
      return null;
    } finally {
      setIsLoggingIn(false);
    }
  };

  const logout = async () => {
    try {
      await api.post("/auth/revoke");
    } catch (error) {
      // Log but don't block logout — always clear local state
      console.error("Revoke request failed:", error);
    } finally {
      clearStoredSession();
      setUser(null);
      setToken(null);
      setIsDemo(false);
      toast.success("Logged out successfully");
    }
  };

  const value: AuthContextType = {
    user,
    token,
    login,
    logout,
    isLoading,
    isLoggingIn,
    isAuthenticated: Boolean(user && token),
    isDemo,
    demoEmail: DEMO_EMAIL,
    demoPassword: DEMO_PASSWORD,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
