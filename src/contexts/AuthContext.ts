import type { AuthUser, LoginDto, LoginResponseDto } from "@/types";
import { createContext, useContext } from "react";

export type AuthContextType = {
  user: AuthUser | null;
  token: string | null;
  login: (credentials: LoginDto) => Promise<LoginResponseDto | null>;
  logout: () => Promise<void>;
  isLoading: boolean;
  isLoggingIn: boolean;
  isAuthenticated: boolean;
  isDemo: boolean;
  demoEmail: string;
  demoPassword: string;
};

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("AuthContext must be used within a AuthContextProvider");
  }
  return context;
};
