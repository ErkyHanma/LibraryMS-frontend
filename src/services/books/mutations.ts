import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  invalidateBooksQueries,
  invalidateBorrowingRequestQueries,
  invalidateUserQueries,
} from "../admin/queryInvalidation";
import {
  cancelBorrowingRequest,
  createBorrowingRequest,
  EditProfile,
} from "./api";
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

export const useCancelBorrowingRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cancelBorrowingRequest,
    onSuccess: () => {
      invalidateBorrowingRequestQueries(queryClient);
      invalidateUserQueries(queryClient);
      invalidateBooksQueries(queryClient);
    },
  });
};
