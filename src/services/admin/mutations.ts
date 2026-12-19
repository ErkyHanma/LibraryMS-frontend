import type {
  AccountRequestStatus,
  CategoryParams,
  CreateBookParams,
  EditBookParams,
  UserRole,
  UserStatus,
  WalkInCheckoutDto,
  CreateStaffInvitationParams,
} from "@/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/lib/queryKeys";
import {
  ChangeAccountRequestStatus,
  approveBorrowingRequest,
  changeUserRole,
  changeUserStatus,
  checkoutBorrowingRequest,
  checkoutWalkIn,
  createBook,
  deleteBook,
  getBorrowingRequestPickupPass,
  rejectBorrowingRequest,
  returnBorrowedBook,
  editBook,
  deleteCategory,
  createCategory,
  editCategory,
  createStaffInvitation,
  resendStaffInvitation,
  revokeStaffInvitation,
} from "./api";
import {
  invalidateAccountRequestQueries,
  invalidateBooksQueries,
  invalidateBorrowedBooksQueries,
  invalidateBorrowingRequestQueries,
  invalidateCategoriesQueries,
  invalidateCheckoutQueries,
  invalidateUserQueries,
} from "./queryInvalidation";

export const useCreateBook = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: CreateBookParams) => {
      return await createBook(params);
    },
    onSuccess: () => {
      // Invalidate all related books queries
      invalidateBooksQueries(queryClient);
    },
  });
};

export const useEditBook = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      bookId,
      params,
    }: {
      bookId: number;
      params: EditBookParams;
    }) => {
      return await editBook(bookId, params);
    },
    onSuccess: () => {
      invalidateBooksQueries(queryClient);
    },
  });
};

export const useDeleteBook = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (bookId: number) => {
      return await deleteBook(bookId);
    },
    onSuccess: () => {
      invalidateBooksQueries(queryClient);
    },
  });
};

export const useCreateCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: CategoryParams) => {
      return await createCategory(params);
    },
    onSuccess: () => {
      invalidateCategoriesQueries(queryClient);
      invalidateBooksQueries(queryClient);
    },
  });
};

export const useEditCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      categoryId,
      params,
    }: {
      categoryId: number;
      params: CategoryParams;
    }) => {
      return await editCategory(categoryId, params);
    },
    onSuccess: () => {
      invalidateCategoriesQueries(queryClient);
      invalidateBooksQueries(queryClient);
    },
  });
};

export const useDeleteCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (categoryId: number) => {
      return await deleteCategory(categoryId);
    },
    onSuccess: () => {
      invalidateCategoriesQueries(queryClient);
      invalidateBooksQueries(queryClient);
    },
  });
};

export const useChangeUserRole = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, role }: { userId: string; role: UserRole }) => {
      return await changeUserRole(userId, role);
    },
    onSuccess: () => {
      invalidateUserQueries(queryClient);
    },
  });
};

export const useChangeUserStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      userId,
      status,
    }: {
      userId: string;
      status: UserStatus;
    }) => {
      return await changeUserStatus(userId, status);
    },
    onSuccess: () => {
      invalidateUserQueries(queryClient);
    },
  });
};

export const useChangeAccountRequestStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      accountRequestId,
      status,
      rejectionReason,
    }: {
      accountRequestId: number;
      status: AccountRequestStatus;
      rejectionReason?: string;
    }) => {
      return await ChangeAccountRequestStatus(
        accountRequestId,
        status,
        rejectionReason,
      );
    },
    onSuccess: () => {
      invalidateUserQueries(queryClient);
      invalidateAccountRequestQueries(queryClient);
    },
  });
};

export const useReturnBorrowedBookAction = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (borrowedBookId: number) => {
      return await returnBorrowedBook(borrowedBookId);
    },
    onSuccess: () => {
      invalidateUserQueries(queryClient);
      invalidateBooksQueries(queryClient);
      invalidateBorrowedBooksQueries(queryClient);
    },
  });
};

export const useApproveBorrowingRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (borrowingRequestId: number) => {
      return await approveBorrowingRequest(borrowingRequestId);
    },
    onSuccess: () => {
      invalidateBorrowingRequestQueries(queryClient);
      invalidateBorrowedBooksQueries(queryClient);
    },
  });
};

export const useRejectBorrowingRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      borrowingRequestId,
      rejectionReason,
    }: {
      borrowingRequestId: number;
      rejectionReason?: string;
    }) => {
      return await rejectBorrowingRequest(borrowingRequestId, {
        rejectionReason,
      });
    },
    onSuccess: () => {
      invalidateBorrowingRequestQueries(queryClient);
      invalidateBorrowedBooksQueries(queryClient);
    },
  });
};

export const useLoadBorrowingRequestPickupPass = () => {
  return useMutation({
    mutationFn: async (borrowingRequestId: number) => {
      return await getBorrowingRequestPickupPass(borrowingRequestId);
    },
  });
};

export const useCheckoutBorrowingRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (token: string) => {
      return await checkoutBorrowingRequest({ token });
    },
    onSuccess: () => {
      invalidateCheckoutQueries(queryClient);
    },
  });
};

export const useCheckoutWalkIn = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (dto: WalkInCheckoutDto) => {
      return await checkoutWalkIn(dto);
    },
    onSuccess: () => {
      invalidateCheckoutQueries(queryClient);
    },
  });
};

export const useCreateStaffInvitation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (invitation: CreateStaffInvitationParams) =>
      createStaffInvitation(invitation),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_STAFF_INVITATIONS] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_SECURITY_AUDIT] });
      invalidateUserQueries(queryClient);
    },
  });
};

export const useResendStaffInvitation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (invitationId: string) => resendStaffInvitation(invitationId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_STAFF_INVITATIONS] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_SECURITY_AUDIT] });
    },
  });
};

export const useRevokeStaffInvitation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (invitationId: string) => revokeStaffInvitation(invitationId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_STAFF_INVITATIONS] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_SECURITY_AUDIT] });
    },
  });
};
