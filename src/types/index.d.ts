import type { ReactNode } from "react";

// Enums

export type UserRole = "USER" | "LIBRARIAN" | "ADMIN" | "DEMO";

export type UserStatus = "PENDING" | "APPROVED" | "BLOCKED";

export type AccountRequestStatus = "PENDING" | "APPROVED" | "REJECTED";

export type BorrowingRequestStatus =
  | "Pending"
  | "Approved"
  | "Rejected"
  | "Cancelled"
  | "Expired"
  | "Fulfilled";

export type PaginatedResult<T> = {
  data: T[];
  meta: Pagination;
};

export type Pagination = {
  limit: number;
  page: number;
  total: number;
  totalPage: number;
};

export interface User {
  id: string;
  name: string;
  lastName: string;
  email: string;
  universityId: string;
  role: UserRole;
  status: UserStatus;
  profileImageUrl?: string;
  joinedAt?: string;
  createdAt: string;
  updatedAt?: string;
}

export type EditProfileParams = {
  name: string;
  lastName: string;
  ProfileImageFile?: File;
};

export type AuthUser = {
  id: string;
  name: string;
  lastName: string;
  email: string;
  universityId: string;
  role: UserRole;
  profileImageUrl?: string;
  status: UserStatus;
};

export type CirculationMember = Pick<User, "id" | "name" | "lastName" | "universityId">;

export type MemberSearchResult = User | CirculationMember;

export type StaffInvitationStatus = "Pending" | "Expired" | "Accepted" | "Revoked";

export type StaffInvitation = {
  id: string;
  name: string;
  lastName: string;
  email: string;
  universityId: string;
  createdAtUtc: string;
  expiresAtUtc: string;
  acceptedAtUtc: string | null;
  revokedAtUtc: string | null;
  status: StaffInvitationStatus;
};

export type CreateStaffInvitationParams = {
  name: string;
  lastName: string;
  email: string;
  universityId: string;
};

export type SecurityAuditEvent = {
  id: string;
  actorUserId: string;
  actorName: string;
  targetUserId: string;
  targetName: string;
  action: string;
  outcome: string;
  occurredAtUtc: string;
};

export interface AccountRequest {
  accountRequestId: number;
  status: AccountRequestStatus;
  rejectionReason?: string;
  reviewedAt?: string;
  reviewedBy?: User;
  createdAt?: string;
  updateAt?: string;
  user: User;
}

export type Category = {
  categoryId: number;
  name: string;
  createdAt: string;
  booksCount: number; // Count of book with this category
};

export type CategoryParams = {
  name: string;
};

export interface Book {
  bookId: number;
  title: string;
  author: string;
  categories: Category[];
  description: string;
  summary: string;
  pages: number;
  publishDate: string;
  coverUrl: string;
  totalCopies: number;
  availableCopies: number;
  createdAt: string | null;
  updatedAt?: string | null;
}

export interface CreateBookParams {
  title: string;
  author: string;
  categories: number[] | string[];
  description: string;
  publishDate: string;
  coverFile: File;
  totalCopies: number | string;
  availableCopies: number | string;
  pages?: number | string;
  summary: string;
}

export interface EditBookParams {
  title: string;
  author: string;
  categories: number[] | string[];
  description: string;
  publishDate: string;
  coverFile?: File;
  totalCopies: number | string;
  availableCopies: number | string;
  pages: number | string;
  summary: string;
}

export type BorrowStatus = "BORROWED" | "RETURNED" | "OVERDUE" | "LATE RETURN";

export type BorrowRecord = {
  borrowRecordId: number;
  receiptId: string;
  borrowingRequestId?: number | null;
  processedByUserId?: string | null;
  returnedByUserId?: string | null;
  borrowDate: string;
  dueDate: string;
  returnDate?: string;
  createdAt: string;
  updateAt?: string;
  book: Book;
  user: CirculationMember;
};

export type WalkInCheckoutDto = {
  userId: string;
  bookId: number;
};

export type BorrowRecordVerification = {
  borrowRecordId: number;
  receiptId: string;
  universityId: string;
  userFullName: string;
  bookTitle: string;
  bookAuthor: string;
  borrowDate: string;
  dueDate: string;
  returnDate: string | null;
  isOverdue: boolean;
};

export interface TableUser extends User {
  borrowedBooksCount: number;
}

export type NavLink = {
  label: string;
  route: string;
};

export type SidebarNavLink = NavLink & {
  image: ReactNode;
};

// BorrowingRequest

export type BorrowingRequest = {
  borrowingRequestId: number;
  userId: string;
  bookId: number;
  status: BorrowingRequestStatus;
  requestedAt: string;
  reviewedByUserId: string | null;
  reviewedAt: string | null;
  pickupExpiresAt: string | null;
  rejectionReason: string | null;
  cancelledAt: string | null;
  createdAt: string;
  updatedAt: string | null;
};

export type BorrowingRequestDto = {
  borrowingRequestId: number;
  bookId: number;
  book: Book | null;
  user: CirculationMember | null;
  status: BorrowingRequestStatus;
  requestedAt: string;
  reviewedBy: CirculationMember | null;
  reviewedAt: string | null;
  pickupExpiresAt: string | null;
  rejectionReason: string | null;
  cancelledAt: string | null;
  createdAt: string;
  updatedAt: string | null;
  pickupPass: PickupPassDto | null;
};

export type CreateBorrowingRequestDto = {
  bookId: number;
};

export type RejectBorrowingRequestDto = {
  rejectionReason?: string | null;
};

export type CheckoutPickupPassDto = {
  token: string;
};

// PickupPass

/**
 * tokenHash and encryptedToken are server-only and intentionally omitted.
 */
export type PickupPass = {
  pickupPassId: number;
  borrowingRequestId: number;
  createdAt: string;
  usedAt: string | null;
  revokedAt: string | null;
};

export type PickupPassDto = {
  pickupPassId: number;
  borrowingRequestId: number;
  token: string | null;
  createdAt: string;
  usedAt: string | null;
  revokedAt: string | null;
  expiresAt: string | null;
};
