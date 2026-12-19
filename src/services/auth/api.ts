import type {
  AcceptStaffInvitationDto,
  SignUpDto,
  SignUpResponseDto,
} from "@/types";
import { api } from "../axiosInstance";

export type SignUpCredentials = SignUpDto & {
  confirmPassword: string;
};

export async function signUp(
  credentials: SignUpCredentials,
): Promise<SignUpResponseDto> {
  const res = await api.post<SignUpResponseDto>("/auth/sign-up", credentials);
  return res.data;
}

export async function acceptStaffInvitation(
  credentials: AcceptStaffInvitationDto,
): Promise<void> {
  await api.post("/auth/accept-staff-invitation", credentials);
}
