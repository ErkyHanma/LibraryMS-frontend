"use client";

import type {
  AccountRequest,
  AccountRequestStatus,
  Book,
  BorrowingRequestDto,
  BorrowRecord,
  Category,
  TableUser,
  UserStatus,
} from "@/types";
import { capitalize, formatDate, getBorrowStatus } from "@/lib/utils";
import type { ColumnDef } from "@tanstack/react-table";
import UserAvatar from "../shared/UserAvatar";

import BookActionsCell from "./BookActionCell";
import {
  ACCOUNT_REQUEST_STATUS_STYLES,
  BORROWED_BOOK_STATUS_STYLES,
  BORROWING_REQUEST_STATUS_STYLES,
} from "@/constants";
import UserActionCell from "./UserActionCell";
import AccountRequestActionCell from "./AccountRequestActionCell";
import BorrowedBooksActionCell from "./BorrowedBooksActionCell";
import BorrowingRequestActionCell from "./BorrowingRequestActionCell";
import CategoryActionCell from "./CategoryActionCell";
import RoleCell from "./RoleCell";

export const usersColumns: ColumnDef<TableUser>[] = [
  {
    header: "Name",
    cell: ({ row }) => {
      const name = row.original.name;
      const lastName = row.original.lastName;
      const email = row.original.email;
      const profileImageUrl = row.original.profileImageUrl;

      return (
        <div className="flex flex-row items-center gap-2">
          <UserAvatar
            fullname={name + " " + lastName}
            profileImageUrl={profileImageUrl}
          />
          <div className="flex flex-col">
            <h5 className="font-semibold">{name + " " + lastName}</h5>
            <p className="text-sm text-muted-foreground">{email}</p>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "joinedAt",
    header: "Date Joined",
    cell: ({ row }) => {
      const date = new Date(row.getValue("joinedAt"));
      const formattedDate = formatDate(date);

      return <div>{formattedDate}</div>;
    },
  },
  {
    accessorKey: "role",
    header: "Role",
    cell: ({ row }) => (
      <RoleCell
        userId={row.original.id}
        userRole={row.original.role}
        userStatus={row.original.status}
      />
    ),
  },
  {
    accessorKey: "borrowedBooksCount",
    header: "Books Borrowed",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.original.status.toUpperCase() as UserStatus;

      const statusConfig: Record<
        UserStatus,
        { bg: string; text: string; label: string }
      > = {
        APPROVED: {
          bg: "bg-status-returned/10",
          text: "text-status-returned",
          label: "Approved",
        },
        BLOCKED: {
          bg: "bg-destructive/10",
          text: "text-destructive",
          label: "Blocked",
        },
        PENDING: {
          bg: "bg-marigold/20",
          text: "text-ink",
          label: "Pending",
        },
      };

      const config = statusConfig[status] ?? {
        bg: "bg-muted",
        text: "text-ink",
        label: status,
      };

      return (
        <span
          className={`inline-flex rounded-2xl px-2.5 py-0.5 text-sm font-medium ${config.bg} ${config.text}`}
        >
          {config.label}
        </span>
      );
    },
  },
  {
    header: "Action",
    cell: ({ row }) => {
      const userId = row.original.id;
      const status = row.original.status;
      return <UserActionCell userId={userId} status={status} />;
    },
  },
];

export const booksColumns: ColumnDef<Book>[] = [
  {
    header: "Book Title",
    cell: ({ row }) => {
      const title = row.original.title;
      const coverUrl = row.original.coverUrl;

      return (
        <div className="flex min-w-52 items-center gap-2">
          <img
            className="h-auto max-h-20 min-h-16 w-auto max-w-16 rounded-xs object-cover"
            src={coverUrl}
            alt={`${title} cover`}
          />
          <h5 className="truncate font-semibold">{title}</h5>
        </div>
      );
    },
  },
  {
    accessorKey: "author",
    header: "Author",
  },
  {
    accessorKey: "categories",
    header: "Categories",
    cell: ({ row }) => {
      const categories: Category[] = row.getValue("categories");

      return (
        <>
          {categories.map((category: Category, i: number) => (
            <span key={category.categoryId}>
              {category.name}
              {i < categories.length - 1 && ", "}
            </span>
          ))}
        </>
      );
    },
  },
  {
    accessorKey: "availableCopies",
    header: "Available Copies",
  },
  {
    header: "View",
    cell: ({ row }) => {
      const bookId = row.original.bookId;

      return (
        <a
          href={`/admin/books/${bookId}`}
          className="flex cursor-pointer gap-4 rounded-md bg-muted px-3 py-1 transition duration-100 hover:bg-border"
        >
          View
        </a>
      );
    },
  },
  {
    header: "Action",
    cell: ({ row }) => {
      const book = row.original;
      return <BookActionsCell book={book} />;
    },
  },
];

export const borrowedBooksColumns: ColumnDef<BorrowRecord>[] = [
  {
    header: "Book",
    cell: ({ row }) => {
      const title = row.original.book.title;
      const coverUrl = row.original.book.coverUrl;
      return (
        <div className="flex items-center gap-2">
          <img
            className="h-auto min-h-12 w-10 rounded-xs object-cover"
            src={coverUrl}
            alt={`${title} cover`}
          />
          <h5 className="truncate font-semibold">{title}</h5>
        </div>
      );
    },
  },
  {
    header: "User",
    cell: ({ row }) => {
      const name = row.original.user.name;
      const lastName = row.original.user.lastName;
      const universityId = row.original.user.universityId;

      return (
        <div className="flex flex-row items-center gap-2">
          <UserAvatar
            fullname={name + " " + lastName}
          />
          <div className="flex flex-col">
            <h5 className="font-semibold">{name + " " + lastName}</h5>
            <p className="text-sm text-muted-foreground">{universityId}</p>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const record = row.original;
      const status = getBorrowStatus(record);

      const currentStyle = BORROWED_BOOK_STATUS_STYLES[status];

      return (
        <div>
          <span
            className={`${
              currentStyle.bg
            } ${currentStyle.text} rounded-2xl px-2.5 py-0.5 text-sm font-medium`}
          >
            {capitalize(status)}
          </span>
        </div>
      );
    },
  },
  {
    accessorKey: "borrowDate",
    header: "Borrowed Date",
    cell: ({ row }) => {
      const formattedDate = formatDate(row.getValue("borrowDate"));
      return <div>{formattedDate}</div>;
    },
  },
  {
    accessorKey: "returnDate",
    header: "Return Date",
    cell: ({ row }) => {
      const formattedDate = formatDate(row.getValue("returnDate"));

      return <div>{formattedDate}</div>;
    },
  },
  {
    accessorKey: "dueDate",
    header: "Due Date",
    cell: ({ row }) => {
      const formattedDate = formatDate(row.getValue("dueDate"));
      return <div>{formattedDate}</div>;
    },
  },
  {
    header: "Action",
    cell: ({ row }) => {
      const record = row.original;
      const id = row.original.borrowRecordId;
      const status = getBorrowStatus(record);

      return <BorrowedBooksActionCell borrowedBookId={id} status={status} />;
    },
  },
];

export const borrowingRequestsColumns: ColumnDef<BorrowingRequestDto>[] = [
  {
    header: "Book",
    cell: ({ row }) => {
      const book = row.original.book;

      return (
        <h5 className={book ? "truncate font-semibold" : "text-muted-foreground"}>
          {book?.title ?? "Unknown book"}
        </h5>
      );
    },
  },
  {
    header: "User",
    cell: ({ row }) => {
      const user = row.original.user;

      if (!user) {
        return <span className="text-muted-foreground">Unknown user</span>;
      }

      return (
        <div className="flex flex-row items-center gap-2">
          <UserAvatar
            fullname={`${user.name} ${user.lastName}`}
          />
          <div className="flex flex-col">
            <h5 className="font-semibold">{`${user.name} ${user.lastName}`}</h5>
            <p className="text-sm text-muted-foreground">{user.universityId}</p>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const style = BORROWING_REQUEST_STATUS_STYLES[row.original.status];

      return (
        <span
          className={`${style.bg} ${style.text} rounded-2xl px-2.5 py-0.5 text-sm font-medium`}
        >
          {row.original.status}
        </span>
      );
    },
  },
  {
    accessorKey: "requestedAt",
    header: "Request Date",
    cell: ({ row }) => <div>{formatDate(row.getValue("requestedAt"))}</div>,
  },
  {
    accessorKey: "reviewedAt",
    header: "Review Date",
    cell: ({ row }) => <div>{formatDate(row.getValue("reviewedAt"))}</div>,
  },
  {
    accessorKey: "pickupExpiresAt",
    header: "Pickup Deadline",
    cell: ({ row }) => <div>{formatDate(row.getValue("pickupExpiresAt"))}</div>,
  },
  {
    header: "Action",
    cell: ({ row }) => (
      <BorrowingRequestActionCell
        borrowingRequestId={row.original.borrowingRequestId}
      />
    ),
  },
];

export const accountRequestsColumns: ColumnDef<AccountRequest>[] = [
  {
    accessorKey: "userInfo",
    header: "User Requested",
    cell: ({ row }) => {
      if (!row.original.user) return;

      const name = row.original.user.name ?? "";
      const lastName = row.original.user.lastName ?? "";
      const email = row.original.user.email ?? "";
      const profileImageUrl = row.original.user.profileImageUrl;

      return (
        <div className="flex flex-row items-center gap-2">
          <UserAvatar
            fullname={name + " " + lastName}
            profileImageUrl={profileImageUrl}
          />
          <div className="flex flex-col">
            <h5 className="font-semibold">{name + " " + lastName}</h5>
            <p className="text-sm text-muted-foreground">{email}</p>
          </div>
        </div>
      );
    },
  },
  {
    header: "University ID",
    cell: ({ row }) => {
      if (!row.original.user) return;
      const universityId = row.original.user.universityId;

      return <div>{universityId}</div>;
    },
  },
  {
    accessorKey: "createdAt",
    header: "Request Date",
    cell: ({ row }) => {
      const formattedDate = formatDate(row.getValue("createdAt"));
      return <div>{formattedDate}</div>;
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.original.status.toUpperCase() as AccountRequestStatus;
      const currentStyle = ACCOUNT_REQUEST_STATUS_STYLES[status];

      return (
        <div>
          <span
            className={`${
              currentStyle.bg
            } ${currentStyle.text} rounded-2xl px-2.5 py-0.5 text-sm font-medium`}
          >
            {capitalize(status)}
          </span>
        </div>
      );
    },
  },
  {
    header: "Action",
    cell: ({ row }) => {
      const id = row.original.accountRequestId;
      const status = row.original.status;
      return <AccountRequestActionCell accountRequestId={id} status={status} />;
    },
  },
];

export const categoriesColumns: ColumnDef<Category>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "createdAt",
    header: "Creation Date",
    cell: ({ row }) => {
      const date = new Date(row.getValue("createdAt"));
      const formattedDate = formatDate(date);

      return <div>{formattedDate}</div>;
    },
  },
  {
    accessorKey: "booksCount",
    header: "Books",
  },
  {
    header: "Action",
    cell: ({ row }) => {
      const category = row.original;
      return <CategoryActionCell category={category} />;
    },
  },
];
