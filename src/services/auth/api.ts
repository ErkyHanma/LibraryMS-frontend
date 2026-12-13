import { api } from "../axiosInstance";

export type SignUpCredentials = {
  name: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  universityId: string;
};

export async function signUp(credentials: SignUpCredentials) {
  const res = await api.post("/auth/sign-up", credentials);
  return res.data;
}

export async function acceptStaffInvitation(credentials: {
  token: string;
  password: string;
  confirmPassword: string;
}) {
  await api.post("/auth/accept-staff-invitation", credentials);
}
