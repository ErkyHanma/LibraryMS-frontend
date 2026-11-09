import { useMutation, useQueryClient } from "@tanstack/react-query";

import { invalidateUserQueries } from "../admin/queryInvalidation";
import { createBorrowingRequest, EditProfile } from "./api";
import type { EditProfileParams } from "@/types";

export const useEditProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      userId,
      params,
    }: {
      userId: string;
      params: EditProfileParams;
    }) => {
      return await EditProfile(userId, params);
    },
    onSuccess: () => {
      invalidateUserQueries(queryClient);
    },
  });
};

export const useCreateBorrowingRequest = () =>
  useMutation({ mutationFn: createBorrowingRequest });
