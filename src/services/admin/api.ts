import type {
  AccountRequest,
  AccountRequestStatus,
  PaginatedResult,
  Book,
  BorrowRecord,
  BorrowRecordVerification,
  BorrowingRequestDto,
  BorrowingRequestStatus,
  CategoryParams,
  CreateStaffInvitationParams,
  CheckoutPickupPassDto,
  CreateBookParams,
  EditBookParams,
  PickupPassDto,
  RejectBorrowingRequestDto,
  SecurityAuditEvent,
  StaffInvitation,
  UserStatus,
  WalkInCheckoutDto,
} from "@/types";
import { api } from "../axiosInstance";

type PaginationFilter = {
  order?: string;
  limit?: string;
  page?: string;
};

type FilterWithStatus = PaginationFilter & {
  status?: string;
};

export type BorrowingRequestFilter = {
  status?: BorrowingRequestStatus;
  order?: string;
  page?: number;
  limit?: number;
};

export async function getDashboard() {
  const res = await api.get("/dashboard");
  return res.data;
}

export async function getBooks(
  searchTerm = "",
  filters: PaginationFilter = {},
) {
  const params = new URLSearchParams();
  if (searchTerm) params.set("search", searchTerm);

  Object.entries(filters).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach((v) => params.append(key, v));
    } else if (value) {
      params.append(key, value);
    }
  });

  const queryString = params.toString();
  const url = queryString ? `/books?${queryString}` : `/books`;

  const res = await api.get(url);
  return res.data;
}

export async function getBookById(bookId: number | string): Promise<Book> {
  const res = await api.get(`/books/${bookId}`);
  return res.data;
}

export async function getAccountRequest(
  searchTerm = "",
  filters: FilterWithStatus = {},
) {
  const params = new URLSearchParams();
  if (searchTerm) params.set("search", searchTerm);

  Object.entries(filters).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach((v) => params.append(key, v));
    } else if (value) {
      params.append(key, value);
    }
  });

  const queryString = params.toString();
  const url = queryString
    ? `/accountRequests?${queryString}`
    : `/accountRequests`;

  const res = await api.get(url);
  return res.data;
}

export async function getAccountRequestById(
  accountRequestId: number,
): Promise<AccountRequest> {
  const res = await api.get(`/accountRequests/${accountRequestId}`);
  return res.data;
}

export async function getBorrowedBooks(
  searchTerm = "",
  filters: FilterWithStatus = {},
) {
  const params = new URLSearchParams();
  if (searchTerm) params.set("search", searchTerm);

  Object.entries(filters).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach((v) => params.append(key, v));
    } else if (value) {
      params.append(key, value);
    }
  });

  const queryString = params.toString();
  const url = queryString ? `/borrowRecords?${queryString}` : `/borrowRecords`;

  const res = await api.get(url);
  return res.data;
}

export async function getUsers(
  searchTerm = "",
  filters: PaginationFilter = {},
) {
  const params = new URLSearchParams();
  if (searchTerm) params.set("search", searchTerm);

  Object.entries(filters).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach((v) => params.append(key, v));
    } else if (value) {
      params.append(key, value);
    }
  });

  const queryString = params.toString();
  const url = queryString ? `/users?${queryString}` : `/users`;

  const res = await api.get(url);
  return res.data;
}

export async function getCategories() {
  const res = await api.get("/categories");
  return res.data;
}

export async function getCategoriesWithPagination(
  searchTerm = "",
  filters: PaginationFilter = {},
) {
  const params = new URLSearchParams();
  if (searchTerm) params.set("search", searchTerm);

  Object.entries(filters).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach((v) => params.append(key, v));
    } else if (value) {
      params.append(key, value);
    }
  });

  const queryString = params.toString();
  const url = queryString
    ? `/categories/pagination?${queryString}`
    : `/categories/pagination`;

  const res = await api.get(url);
  return res.data;
}

export async function createBook(book: CreateBookParams) {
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

  const res = await api.post("/books", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
}

export async function editBook(bookId: number, book: EditBookParams) {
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

  const res = await api.put(`/books/${bookId}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
}

export async function deleteBook(bookId: number) {
  await api.delete(`/books/${bookId}`);
  return true;
}

export async function createCategory(category: CategoryParams) {
  const res = await api.post("/categories", category);
  return res.data;
}

export async function editCategory(
  categoryId: number,
  category: CategoryParams,
) {
  const res = await api.put(`/categories/${categoryId}`, category);
  return res.data;
}

export async function deleteCategory(categoryId: number) {
  await api.delete(`/categories/${categoryId}`);
  return true;
}

export async function changeUserStatus(userId: string, status: UserStatus) {
  await api.patch(`/users/${userId}/change-status`, { status });
  return { success: true };
}

export async function changeUserRole(userId: string, role: string) {
  await api.patch(`/users/${userId}/role`, { role });
  return true;
}

export async function getStaffInvitations(): Promise<StaffInvitation[]> {
  const res = await api.get("/staffInvitations");
  return res.data;
}

export async function createStaffInvitation(
  invitation: CreateStaffInvitationParams,
): Promise<StaffInvitation> {
  const res = await api.post("/staffInvitations", invitation);
  return res.data;
}

export async function resendStaffInvitation(invitationId: string) {
  const res = await api.post(`/staffInvitations/${invitationId}/resend`);
  return res.data as StaffInvitation;
}

export async function revokeStaffInvitation(invitationId: string) {
  await api.post(`/staffInvitations/${invitationId}/revoke`);
}

export async function getSecurityAuditEvents(
  page = 1,
  limit = 25,
): Promise<PaginatedResult<SecurityAuditEvent>> {
  const res = await api.get(`/securityAudit?page=${page}&limit=${limit}`);
  return res.data;
}

export async function ChangeAccountRequestStatus(
  accountRequestId: number,
  status: AccountRequestStatus,
  rejectionReason?: string,
) {
  await api.patch(`/accountRequests/${accountRequestId}/change-status`, {
    status,
    rejectionReason,
  });
  return { success: true };
}

export async function returnBorrowedBook(borrowedBookId: number) {
  const res = await api.patch(`/borrowRecords/${borrowedBookId}/return`);
  return res.data;
}

export async function getBorrowRecordByReceiptId(
  receiptId: string,
): Promise<BorrowRecordVerification> {
  const res = await api.get(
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

  const res = await api.get(url);
  return res.data;
}

export async function getBorrowingRequestById(
  borrowingRequestId: number,
): Promise<BorrowingRequestDto> {
  const res = await api.get(`/borrowingRequests/${borrowingRequestId}`);
  return res.data;
}

export async function approveBorrowingRequest(
  borrowingRequestId: number,
): Promise<BorrowingRequestDto> {
  const res = await api.patch(
    `/borrowingRequests/${borrowingRequestId}/approve`,
  );
  return res.data;
}

export async function rejectBorrowingRequest(
  borrowingRequestId: number,
  dto: RejectBorrowingRequestDto,
): Promise<BorrowingRequestDto> {
  const res = await api.patch(
    `/borrowingRequests/${borrowingRequestId}/reject`,
    dto,
  );
  return res.data;
}

export async function getBorrowingRequestPickupPass(
  borrowingRequestId: number,
): Promise<PickupPassDto> {
  const res = await api.get(
    `/borrowingRequests/${borrowingRequestId}/pickup-pass`,
  );
  return res.data;
}

export async function checkoutBorrowingRequest(
  dto: CheckoutPickupPassDto,
): Promise<BorrowRecord> {
  const res = await api.post("/borrowingRequests/checkout", dto);
  return res.data;
}

export async function checkoutWalkIn(
  dto: WalkInCheckoutDto,
): Promise<BorrowRecord> {
  const res = await api.post("/borrowRecords", dto);
  return res.data;
}
