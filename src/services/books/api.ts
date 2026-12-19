import type {
  Book,
  BorrowingRequestDto,
  BorrowRecord,
  Category,
  CreateBorrowingRequestDto,
  EditProfileParams,
  PaginatedResult,
  UserProfileDto,
} from "@/types";
import { api } from "../axiosInstance";

export type BookFilters = {
  category?: string[];
  author?: string[];
  isAvailable?: boolean;
  order?: string;
  page?: number;
  limit?: number;
};

export type BorrowRecordFilter = {
  order?: string;
  status?: string;
  page?: number;
  limit?: number;
};

export type BorrowingRequestFilter = {
  status?: string;
  order?: string;
  page?: number;
  limit?: number;
};

export async function getBooks(
  searchTerm = "",
  filters: BookFilters = {},
): Promise<PaginatedResult<Book>> {
  const params = new URLSearchParams();
  if (searchTerm) params.append("search", searchTerm);

  Object.entries(filters).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach((v) => params.append(key, v));
    } else if (value) {
      params.append(key, value.toString());
    }
  });

  const res = await api.get<PaginatedResult<Book>>("/books", { params });
  return res.data;
}

export async function getBookById(bookId: number | string): Promise<Book> {
  const res = await api.get<Book>(`/books/${bookId}`);
  return res.data;
}

export async function getPopularCategories(
  limit?: number,
): Promise<Category[]> {
  const params = new URLSearchParams();
  if (limit) params.append("limit", limit.toString());

  const res = await api.get<Category[]>("/categories/popular", { params });
  return res.data;
}

export async function getBooksByCategoryId(
  categoryId: number,
  page?: number,
  limit?: number,
): Promise<PaginatedResult<Book>> {
  const params = new URLSearchParams();
  if (page) params.append("page", page.toString());
  if (limit) params.append("limit", limit.toString());

  const res = await api.get<PaginatedResult<Book>>(
    `/books/category/${categoryId}`,
    { params },
  );
  return res.data;
}

export async function getUserProfile(userId: string): Promise<UserProfileDto> {
  const res = await api.get<UserProfileDto>(`/users/${userId}/profile`);
  return res.data;
}

export async function getBorrowedBookByUserId(
  userId: string,
  searchTerm = "",
  filters: BorrowRecordFilter = {},
): Promise<PaginatedResult<BorrowRecord>> {
  const params = new URLSearchParams();
  if (searchTerm) params.append("search", searchTerm);

  Object.entries(filters).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach((v) => params.append(key, v));
    } else if (value) {
      params.append(key, value.toString());
    }
  });

  const queryString = params.toString();
  const url = queryString
    ? `/borrowRecords/user/${userId}?${queryString}`
    : `/borrowRecords/user/${userId}`;

  const res = await api.get<PaginatedResult<BorrowRecord>>(url);
  return res.data;
}

// Borrowing Requests

export async function getMyBorrowingRequests(
  searchTerm = "",
  filters: BorrowingRequestFilter = {},
): Promise<PaginatedResult<BorrowingRequestDto>> {
  const params = new URLSearchParams();
  if (searchTerm) params.append("search", searchTerm);

  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.append(key, value.toString());
  });

  const res = await api.get<PaginatedResult<BorrowingRequestDto>>(
    "/borrowingRequests/my",
    { params },
  );
  return res.data;
}

export async function createBorrowingRequest({
  bookId,
}: CreateBorrowingRequestDto): Promise<BorrowingRequestDto> {
  const res = await api.post<BorrowingRequestDto>("/borrowingRequests", {
    bookId,
  });
  return res.data;
}

export async function cancelBorrowingRequest(
  borrowingRequestId: number,
): Promise<BorrowingRequestDto> {
  const res = await api.patch<BorrowingRequestDto>(
    `/borrowingRequests/${borrowingRequestId}/cancel`,
  );
  return res.data;
}

export async function EditProfile(
  userId: string,
  params: EditProfileParams,
): Promise<UserProfileDto> {
  const formData = new FormData();
  formData.append("name", params.name);
  formData.append("lastName", params.lastName);
  if (params.profileImageFile) {
    formData.append("profileImageFile", params.profileImageFile);
  }

  const res = await api.put<UserProfileDto>(
    `/users/${userId}/profile`,
    formData,
    {
      headers: { "Content-Type": "multipart/form-data" },
    },
  );
  return res.data;
}
