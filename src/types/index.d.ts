import type { ReactNode } from "react";

// ============================================================
// Shared
// ============================================================

export type Pagination = {
  limit: number;
  page: number;
  total: number;
  totalPage: number;
};

export type PageMetadata = {
  page: number;
  limit: number;
  total: number;
  totalPage: number;
};

export type PaginatedResult<T> = {
  data: T[];
  meta: Pagination;
};

export type BaseResponseDto = {
  hasError: boolean;
  errors: string[];
};

export type ApiProblemDetails = {
  title: string;
  status: number;
  detail: string;
  instance: string;
};

export type NavLink = {
  label: string;
  route: string;
};

export type SidebarNavLink = NavLink & {
  image: ReactNode;
};

// ============================================================
// Auth
// ============================================================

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

export type AuthUserDto = {
  id: string;
  name: string;
  lastName: string;
  email: string;
  universityId: string;
  profileImageUrl: string;
  role: Roles;
  status: UserStatus;
};

export type LoginDto = {
  email: string;
  password: string;
};

export type LoginResponseDto = {
  user: AuthUserDto;
  accessToken: string | null;
  refreshToken: string | null;
};

export type SignUpDto = {
  name: string;
  lastName: string;
  email: string;
  password: string;
  universityId: string;
};

export type SignUpResponseDto = {
  id: string;
  name: string;
  lastName: string;
  email: string;
  universityId: string;
  roles: Roles[] | null;
};

export type ForgotPasswordRequestDto = {
  email: string;
};

export type ForgotPasswordResponseDto = BaseResponseDto;

export type ResetPasswordRequestDto = {
  id: string;
  password: string;
  confirmPassword?: string | null;
  token: string;
};

export type ConfirmRequestDto = {
  userId: string;
  token: string;
};

export type LoginRefreshTokenRequestDto = {
  refreshToken: string;
};

export type LoginRefreshTokenResponseDto = {
  accessToken: string;
  refreshToken: string;
};

/**
 * Serialized by Newtonsoft.Json in the JWT challenge handler,
 * so these property names are PascalCase.
 */
export type JwtResponseDto = {
  HasError: boolean;
  Error: string | null;
};

// ============================================================
// User
// ============================================================

export type Roles = "USER" | "LIBRARIAN" | "ADMIN" | "DEMO";

export type UserRole = Roles;

export type UserStatus = "PENDING" | "APPROVED" | "BLOCKED";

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

export type UserDto = {
  id: string;
  name: string;
  lastName: string;
  email: string;
  status: UserStatus;
  universityId: string;
  profileImageUrl: string;
  role: Roles;
  createdAt: string;
  updatedAt: string | null;
  joinedAt: string | null;
};

export type UserListDto = {
  id: string;
  name: string;
  lastName: string;
  email: string;
  status: UserStatus;
  universityId: string;
  profileImageUrl: string;
  role: Roles;
  borrowedBooksCount: number;
  createdAt: string;
  updatedAt: string | null;
  joinedAt: string | null;
};

export type UserProfileDto = {
  id: string;
  name: string;
  lastName: string;
  email: string;
  profileImageUrl: string;
  role: Roles;
  universityId: string;
  status: UserStatus;
  joinedAt: string | null;
  totalBorrowed: number;
  currentlyActive: number;
  overdueBooks: number;
  maxAllowedBooks: number;
};

export interface TableUser extends User {
  borrowedBooksCount: number;
}

export type EditProfileParams = {
  name: string;
  lastName: string;
  profileImageFile?: File;
};

export type EditUserDto = {
  name: string;
  lastName: string;
  profileImageFile?: File | null;
};

export type ChangeRoleDto = {
  role: Roles;
};

export type ChangeStatusDto = {
  status: UserStatus;
};

export type CirculationMember = Pick<
  User,
  "id" | "name" | "lastName" | "universityId"
>;

export type CirculationMemberDto = {
  id: string;
  name: string;
  lastName: string;
  universityId: string;
};

export type MemberSearchResult = User | CirculationMember;

// ============================================================
// AccountRequest
// ============================================================

export type AccountRequestStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface AccountRequest {
  accountRequestId: number;
  status: AccountRequestStatus;
  rejectionReason?: string;
  reviewedAt?: string;
  reviewedBy?: User;
  createdAt?: string;
  updatedAt?: string;
  user: User;
}

export type AccountRequestDto = {
  accountRequestId: number;
  user: UserDto;
  status: AccountRequestStatus;
  rejectionReason: string | null;
  reviewedBy: UserDto | null;
  reviewedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type ChangeAccountRequestStatusDto = {
  status: AccountRequestStatus;
  rejectionReason?: string | null;
};

// ============================================================
// Category
// ============================================================

export type Category = {
  categoryId: number;
  name: string;
  createdAt: string;
  booksCount: number; // Count of book with this category
};

export type CategoryDto = {
  categoryId: number;
  name: string;
  booksCount: number;
  createdAt: string;
};

export type CategoryParams = {
  name: string;
};

export type AddCategoryDto = {
  name: string;
};

export type EditCategoryDto = {
  name: string;
};

// ============================================================
// Book
// ============================================================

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

export type BookDto = {
  bookId: number;
  title: string;
  author: string;
  categories: CategoryDto[];
  description: string;
  summary: string;
  pages: number;
  publishDate: string;
  coverUrl: string;
  totalCopies: number;
  availableCopies: number;
  createdAt: string;
  updatedAt: string | null;
};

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

export type AddBookDto = {
  title: string;
  author: string;
  categoryIds: number[];
  description: string;
  summary: string;
  pages: number;
  publishDate: string;
  coverFile: File;
  totalCopies: number;
};

export type EditBookDto = {
  title: string;
  author: string;
  categoryIds: number[];
  description: string;
  summary: string;
  pages: number;
  publishDate: string;
  coverFile?: File | null;
  totalCopies: number;
};

// ============================================================
// BorrowRecord
// ============================================================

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
  updatedAt?: string;
  book: Book;
  user: CirculationMember;
};

export type BorrowRecordDto = {
  borrowRecordId: number;
  user: CirculationMemberDto;
  book: BookDto;
  receiptId: string;
  borrowingRequestId: number | null;
  processedByUserId: string | null;
  returnedByUserId: string | null;
  borrowDate: string;
  dueDate: string;
  returnDate: string | null;
  createdAt: string;
  updatedAt: string | null;
};

export type WalkInCheckoutDto = {
  userId: string;
  bookId: number;
};

export type AddBorrowRecordDto = {
  userId: string;
  bookId: number;
  borrowDate?: string;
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

export type BorrowRecordVerificationDto = {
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

// ============================================================
// BorrowingRequest
// ============================================================

export type BorrowingRequestStatus =
  | "Pending"
  | "Approved"
  | "Rejected"
  | "Cancelled"
  | "Expired"
  | "Fulfilled";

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

// ============================================================
// PickupPass
// ============================================================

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

// ============================================================
// StaffInvitation
// ============================================================

export type StaffInvitationStatus =
  | "Pending"
  | "Expired"
  | "Accepted"
  | "Revoked";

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

export type StaffInvitationDto = {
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

export type CreateStaffInvitationDto = {
  name: string;
  lastName: string;
  email: string;
  universityId: string;
};

export type AcceptStaffInvitationDto = {
  token: string;
  password: string;
  confirmPassword: string;
};

// ============================================================
// SecurityAudit
// ============================================================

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

export type SecurityAuditEventDto = {
  id: string;
  actorUserId: string;
  actorName: string;
  targetUserId: string;
  targetName: string;
  action: string;
  outcome: string;
  occurredAtUtc: string;
};

// ============================================================
// Dashboard
// ============================================================

export type DashboardStatsDto = {
  totalBooks: number;
  totalBorrowedRecords: number;
  totalUsers: number;
  totalOverdueBooks: number;
};
