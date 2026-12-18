import type {
  AccountRequest,
  AccountRequestStatus,
  Book,
  BorrowRecord,
  BorrowRecordVerification,
  BorrowingRequestDto,
  BorrowingRequestStatus,
  Category,
  CategoryParams,
  CheckoutPickupPassDto,
  CreateBookParams,
  CreateStaffInvitationParams,
  DashboardStatsDto,
  EditBookParams,
  PaginatedResult,
  PickupPassDto,
  RejectBorrowingRequestDto,
  SecurityAuditEvent,
  StaffInvitation,
  TableUser,
  UserRole,
  UserStatus,
  WalkInCheckoutDto,
} from "@/types";
import { api } from "../axiosInstance";

export type PaginationFilter = {
  order?: string;
  limit?: number;
  page?: number;
  status?: string;
};

export type FilterWithStatus = PaginationFilter & {
  status?: string;
};

export type AdminBookFilter = PaginationFilter & {
  category?: string[];
  isAvailable?: boolean;
};

export type BorrowingRequestFilter = {
  status?: BorrowingRequestStatus;
  order?: string;
  page?: number;
  limit?: number;
};

export async function getDashboard(): Promise<DashboardStatsDto> {
  const res = await api.get<DashboardStatsDto>("/dashboard");
  return res.data;
}

export async function getBooks(
  searchTerm = "",
  filters: AdminBookFilter = {},
): Promise<PaginatedResult<Book>> {
  const params = new URLSearchParams();
  if (searchTerm) params.set("search", searchTerm);

  Object.entries(filters).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach((v) => params.append(key, v));
    } else if (value) {
      params.append(key, value.toString());
    }
  });

  const queryString = params.toString();
  const url = queryString ? `/books?${queryString}` : `/books`;

  const res = await api.get<PaginatedResult<Book>>(url);
  return res.data;
}

export async function getBookById(bookId: number | string): Promise<Book> {
  const res = await api.get<Book>(`/books/${bookId}`);
  return res.data;
}

export async function getAccountRequest(
  searchTerm = "",
  filters: FilterWithStatus = {},
): Promise<PaginatedResult<AccountRequest>> {
  const params = new URLSearchParams();
  if (searchTerm) params.set("search", searchTerm);

  Object.entries(filters).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach((v) => params.append(key, v));
    } else if (value) {
      params.append(key, value.toString());
    }
  });

  const queryString = params.toString();
  const url = queryString
    ? `/accountRequests?${queryString}`
    : `/accountRequests`;

  const res = await api.get<PaginatedResult<AccountRequest>>(url);
  return res.data;
}

export async function getAccountRequestById(
  accountRequestId: number,
): Promise<AccountRequest> {
  const res = await api.get<AccountRequest>(`/accountRequests/${accountRequestId}`);
  return res.data;
}

export async function getBorrowedBooks(
  searchTerm = "",
  filters: FilterWithStatus = {},
): Promise<PaginatedResult<BorrowRecord>> {
  const params = new URLSearchParams();
  if (searchTerm) params.set("search", searchTerm);

  Object.entries(filters).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach((v) => params.append(key, v));
    } else if (value) {
      params.append(key, value.toString());
    }
  });

  const queryString = params.toString();
  const url = queryString ? `/borrowRecords?${queryString}` : `/borrowRecords`;

  const res = await api.get<PaginatedResult<BorrowRecord>>(url);
  return res.data;
}

export async function getUsers(
  searchTerm = "",
  filters: FilterWithStatus = {},
): Promise<PaginatedResult<TableUser>> {
  const params = new URLSearchParams();
  if (searchTerm) params.set("search", searchTerm);

  Object.entries(filters).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach((v) => params.append(key, v));
    } else if (value) {
      params.append(key, value.toString());
    }
  });

  const queryString = params.toString();
  const url = queryString ? `/users?${queryString}` : `/users`;

  const res = await api.get<PaginatedResult<TableUser>>(url);
  return res.data;
}

export async function getCategories(): Promise<Category[]> {
  const res = await api.get<Category[]>("/categories");
  return res.data;
}

export async function getCategoriesWithPagination(
  searchTerm = "",
  filters: PaginationFilter = {},
): Promise<PaginatedResult<Category>> {
  const params = new URLSearchParams();
  if (searchTerm) params.set("search", searchTerm);

  Object.entries(filters).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach((v) => params.append(key, v));
    } else if (value) {
      params.append(key, value.toString());
    }
  });

  const queryString = params.toString();
  const url = queryString
    ? `/categories/pagination?${queryString}`
    : `/categories/pagination`;

  const res = await api.get<PaginatedResult<Category>>(url);
  return res.data;
}

export async function createBook(book: CreateBookParams): Promise<Book> {
  const formData = new FormData();
  formData.append("title", book.title);
  formData.append("author", book.author);
  formData.append("description", book.description);
  formData.append("summary", book.summary);
  formData.append("publishDate", book.publishDate);
  formData.append("coverFile", book.coverFile);
  formData.append("totalCopies", book.totalCopies.toString());
  formData.append("availableCopies", book.availableCopies.toString());
  if (book.pages) formData.append("pages", book.pages.toString());
  book.categories.forEach((categoryId) => {
    if (!categoryId) return;
    formData.append("categoryIds", categoryId.toString());
  });

  const res = await api.post<Book>("/books", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
}

export async function editBook(
  bookId: number,
  book: EditBookParams,
): Promise<Book> {
  const formData = new FormData();
  formData.append("title", book.title);
  formData.append("author", book.author);
  formData.append("description", book.description);
  formData.append("summary", book.summary);
  formData.append("publishDate", book.publishDate);
  formData.append("totalCopies", book.totalCopies.toString());
  formData.append("availableCopies", book.availableCopies.toString());
  formData.append("pages", book.pages.toString());
  if (book.coverFile) formData.append("coverFile", book.coverFile);
  book.categories.forEach((categoryId) => {
    if (!categoryId) return;
    formData.append("categoryIds", categoryId.toString());
  });

  const res = await api.put<Book>(`/books/${bookId}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
}

export async function deleteBook(bookId: number): Promise<boolean> {
  await api.delete(`/books/${bookId}`);
  return true;
}

export async function createCategory(
  category: CategoryParams,
): Promise<Category> {
  const res = await api.post<Category>("/categories", category);
  return res.data;
}

export async function editCategory(
  categoryId: number,
  category: CategoryParams,
): Promise<Category> {
  const res = await api.put<Category>(`/categories/${categoryId}`, category);
  return res.data;
}

export async function deleteCategory(categoryId: number): Promise<boolean> {
  await api.delete(`/categories/${categoryId}`);
  return true;
}

export async function changeUserStatus(
  userId: string,
  status: UserStatus,
): Promise<{ success: true }> {
  await api.patch(`/users/${userId}/change-status`, { status });
  return { success: true };
}

export async function changeUserRole(
  userId: string,
  role: UserRole,
): Promise<boolean> {
  await api.patch(`/users/${userId}/role`, { role });
  return true;
}

export async function getStaffInvitations(): Promise<StaffInvitation[]> {
  const res = await api.get<StaffInvitation[]>("/staffInvitations");
  return res.data;
}

export async function createStaffInvitation(
  invitation: CreateStaffInvitationParams,
): Promise<StaffInvitation> {
  const res = await api.post<StaffInvitation>("/staffInvitations", invitation);
  return res.data;
}

export async function resendStaffInvitation(
  invitationId: string,
): Promise<StaffInvitation> {
  const res = await api.post<StaffInvitation>(
    `/staffInvitations/${invitationId}/resend`,
  );
  return res.data;
}

export async function revokeStaffInvitation(
  invitationId: string,
): Promise<void> {
  await api.post(`/staffInvitations/${invitationId}/revoke`);
}

export async function getSecurityAuditEvents(
  page = 1,
  limit = 25,
): Promise<PaginatedResult<SecurityAuditEvent>> {
  const res = await api.get<PaginatedResult<SecurityAuditEvent>>(
    `/securityAudit?page=${page}&limit=${limit}`,
  );
  return res.data;
}

export async function ChangeAccountRequestStatus(
  accountRequestId: number,
  status: AccountRequestStatus,
  rejectionReason?: string,
): Promise<{ success: true }> {
  await api.patch(`/accountRequests/${accountRequestId}/change-status`, {
    status,
    rejectionReason,
  });
  return { success: true };
}

export async function returnBorrowedBook(
  borrowedBookId: number,
): Promise<BorrowRecord> {
  const res = await api.patch<BorrowRecord>(
    `/borrowRecords/${borrowedBookId}/return`,
  );
  return res.data;
}

export async function getBorrowRecordByReceiptId(
  receiptId: string,
): Promise<BorrowRecordVerification> {
  const res = await api.get<BorrowRecordVerification>(
    `/borrowRecords/receipt/${encodeURIComponent(receiptId)}`,
  );
  return res.data;
}

// Borrowing Request

export async function getBorrowingRequests(
  searchTerm = "",
  filters: BorrowingRequestFilter = {},
): Promise<PaginatedResult<BorrowingRequestDto>> {
  const params = new URLSearchParams();
  if (searchTerm) params.set("search", searchTerm);

  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.append(key, value.toString());
  });

  const queryString = params.toString();
  const url = queryString
    ? `/borrowingRequests?${queryString}`
    : `/borrowingRequests`;

  const res = await api.get<PaginatedResult<BorrowingRequestDto>>(url);
  return res.data;
}

export async function getBorrowingRequestById(
  borrowingRequestId: number,
): Promise<BorrowingRequestDto> {
  const res = await api.get<BorrowingRequestDto>(
    `/borrowingRequests/${borrowingRequestId}`,
  );
  return res.data;
}

export async function approveBorrowingRequest(
  borrowingRequestId: number,
): Promise<BorrowingRequestDto> {
  const res = await api.patch<BorrowingRequestDto>(
    `/borrowingRequests/${borrowingRequestId}/approve`,
  );
  return res.data;
}

export async function rejectBorrowingRequest(
  borrowingRequestId: number,
  dto: RejectBorrowingRequestDto,
): Promise<BorrowingRequestDto> {
  const res = await api.patch<BorrowingRequestDto>(
    `/borrowingRequests/${borrowingRequestId}/reject`,
    dto,
  );
  return res.data;
}

export async function getBorrowingRequestPickupPass(
  borrowingRequestId: number,
): Promise<PickupPassDto> {
  const res = await api.get<PickupPassDto>(
    `/borrowingRequests/${borrowingRequestId}/pickup-pass`,
  );
  return res.data;
}

export async function checkoutBorrowingRequest(
  dto: CheckoutPickupPassDto,
): Promise<BorrowRecord> {
  const res = await api.post<BorrowRecord>(
    "/borrowingRequests/checkout",
    dto,
  );
  return res.data;
}

export async function checkoutWalkIn(
  dto: WalkInCheckoutDto,
): Promise<BorrowRecord> {
  const res = await api.post<BorrowRecord>("/borrowRecords", dto);
  return res.data;
}
