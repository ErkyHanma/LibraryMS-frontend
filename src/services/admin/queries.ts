import { useAuth } from "@/contexts/AuthContext";
import { useQuery } from "@tanstack/react-query";
import {
  getAccountRequest,
  getBorrowedBooks,
  getBorrowingRequestById,
  getBorrowingRequests,
  getDashboard,
  getBooks,
  getUsers,
  getCategories,
  getBookById,
  getAccountRequestById,
  getCategoriesWithPagination,
  getStaffInvitations,
  getSecurityAuditEvents,
} from "./api";
import type {
  AdminBookFilter,
  BorrowingRequestFilter,
  FilterWithStatus,
  PaginationFilter,
} from "./api";
import { QUERY_KEYS } from "@/lib/queryKeys";

export function useGetDashboard(enabled = true) {
  const { isAuthenticated } = useAuth();

  return useQuery({
    queryKey: [QUERY_KEYS.GET_DASHBOARD],
    queryFn: getDashboard,
    enabled: enabled && isAuthenticated,
    staleTime: Infinity,
    gcTime: 5 * 60 * 1000,
    retry: 1,
    refetchOnMount: true,
  });
}

export function useGetBooks(
  searchTerm = "",
  filters: AdminBookFilter = {},
  enabled = true,
) {
  const { isAuthenticated } = useAuth();

  return useQuery({
    queryKey: [QUERY_KEYS.GET_ADMIN_BOOKS, searchTerm, filters],
    queryFn: async () => {
      return getBooks(searchTerm, filters);
    },
    enabled: enabled && isAuthenticated,
    staleTime: Infinity,
    gcTime: 5 * 60 * 1000,
    retry: 1,
    refetchOnMount: true,
  });
}

export function useGetBookById(bookId: number | string, enabled = true) {
  const { isAuthenticated } = useAuth();

  return useQuery({
    queryKey: [QUERY_KEYS.GET_ADMIN_BOOK_BY_ID, bookId],
    queryFn: async () => getBookById(bookId),
    enabled: enabled && isAuthenticated,
    staleTime: Infinity,
    gcTime: 5 * 60 * 1000,
    retry: 1,
    refetchOnMount: true,
  });
}

export function useGetAccountRequest(
  searchTerm = "",
  filters: FilterWithStatus = {},
  enabled = true,
) {
  const { isAuthenticated } = useAuth();

  return useQuery({
    queryKey: [QUERY_KEYS.GET_ACCOUNT_REQUESTS, searchTerm, filters],
    queryFn: async () => getAccountRequest(searchTerm, filters),
    enabled: enabled && isAuthenticated,
    staleTime: Infinity,
    gcTime: 5 * 60 * 1000,
    retry: 1,
    refetchOnMount: true,
  });
}

export function useGetBorrowedBooks(
  searchTerm = "",
  filters: FilterWithStatus = {},
  enabled = true,
) {
  const { isAuthenticated } = useAuth();

  return useQuery({
    queryKey: [QUERY_KEYS.GET_BORROWED_BOOKS, searchTerm, filters],
    queryFn: async () => {
      return getBorrowedBooks(searchTerm, filters);
    },
    enabled: enabled && isAuthenticated,
    staleTime: Infinity,
    gcTime: 5 * 60 * 1000,
    retry: 1,
    refetchOnMount: true,
  });
}

export function useGetUsers(
  searchTerm = "",
  filters: FilterWithStatus = {},
  enabled = true,
) {
  const { isAuthenticated } = useAuth();

  return useQuery({
    queryKey: [QUERY_KEYS.GET_USERS, searchTerm, filters],
    queryFn: async () => {
      return getUsers(searchTerm, filters);
    },
    enabled: enabled && isAuthenticated,
    staleTime: Infinity,
    gcTime: 5 * 60 * 1000,
    retry: 1,
    refetchOnMount: true,
  });
}

export function useGetCategories(enabled = true) {
  const { isAuthenticated } = useAuth();

  return useQuery({
    queryKey: [QUERY_KEYS.GET_CATEGORIES],
    queryFn: async () => getCategories(),
    enabled: enabled && isAuthenticated,
    staleTime: Infinity,
    gcTime: 5 * 60 * 1000,
    retry: 1,
    refetchOnMount: true,
  });
}

export function useGetCategoriesWithPagination(
  searchTerm = "",
  filters: PaginationFilter = {},
  enabled = true,
) {
  const { isAuthenticated } = useAuth();

  return useQuery({
    queryKey: [QUERY_KEYS.GET_CATEGORIES_WITH_PAGINATION, searchTerm, filters],
    queryFn: async () => {
      return getCategoriesWithPagination(searchTerm, filters);
    },
    enabled: enabled && isAuthenticated,
    staleTime: Infinity,
    gcTime: 5 * 60 * 1000,
    retry: 1,
    refetchOnMount: true,
  });
}

export function useGetAccountRequestById(
  accountRequestId: number,
  enabled = true,
) {
  const { isAuthenticated } = useAuth();

  return useQuery({
    queryKey: [QUERY_KEYS.GET_ACCOUNT_REQUEST_BY_ID, accountRequestId],
    queryFn: async () => getAccountRequestById(accountRequestId),
    enabled: enabled && isAuthenticated,
    staleTime: Infinity,
    gcTime: 5 * 60 * 1000,
    retry: 1,
    refetchOnMount: true,
  });
}

export function useGetBorrowingRequests(
  searchTerm = "",
  filters: BorrowingRequestFilter = {},
  enabled = true,
) {
  const { isAuthenticated } = useAuth();

  return useQuery({
    queryKey: [QUERY_KEYS.GET_BORROWING_REQUESTS, searchTerm, filters],
    queryFn: async () => getBorrowingRequests(searchTerm, filters),
    enabled: enabled && isAuthenticated,
    staleTime: Infinity,
    gcTime: 5 * 60 * 1000,
    retry: 1,
    refetchOnMount: true,
  });
}

export function useGetBorrowingRequestById(
  borrowingRequestId: number,
  enabled = true,
) {
  const { isAuthenticated } = useAuth();

  return useQuery({
    queryKey: [QUERY_KEYS.GET_BORROWING_REQUEST_BY_ID, borrowingRequestId],
    queryFn: async () => getBorrowingRequestById(borrowingRequestId),
    enabled: enabled && isAuthenticated,
    staleTime: Infinity,
    gcTime: 5 * 60 * 1000,
    retry: 1,
    refetchOnMount: true,
  });
}

export function useGetStaffInvitations(enabled = true) {
  const { isAuthenticated } = useAuth();

  return useQuery({
    queryKey: [QUERY_KEYS.GET_STAFF_INVITATIONS],
    queryFn: getStaffInvitations,
    enabled: enabled && isAuthenticated,
  });
}

export function useGetSecurityAuditEvents(page = 1, limit = 25, enabled = true) {
  const { isAuthenticated } = useAuth();

  return useQuery({
    queryKey: [QUERY_KEYS.GET_SECURITY_AUDIT, page, limit],
    queryFn: () => getSecurityAuditEvents(page, limit),
    enabled: enabled && isAuthenticated,
  });
}
