import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  invalidateBorrowingRequestQueries,
  invalidateUserQueries,
} from "../admin/queryInvalidation";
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

export const useCreateBorrowingRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createBorrowingRequest,
    onSuccess: () => {
      invalidateBorrowingRequestQueries(queryClient);
    },
  });
};
