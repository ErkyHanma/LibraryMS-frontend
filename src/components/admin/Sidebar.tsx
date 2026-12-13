import {
  LogOut,
  LucideLayoutDashboard,
  Users,
  Book,
  FileText,
  UserPlus,
  LibraryBig,
  ScanLine,
  FolderOpen,
  ClipboardList,
} from "lucide-react";
import { Link, useLocation } from "react-router";
import type { SidebarNavLink } from "@/types";
import Logo from "../shared/Logo";
import { useState } from "react";
import SidebarMobile from "./SidebarMobile";
import { useAuth } from "@/contexts/AuthContext";
import UserAvatar from "../shared/UserAvatar";

const Sidebar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { logout, user } = useAuth();
  const isLibrarian = user?.role.toUpperCase() === "LIBRARIAN";

  const { pathname } = useLocation();
  const ADMIN_SIDEBAR_NAVLINKS: SidebarNavLink[] = [
    {
      image: <LucideLayoutDashboard className="h-5 w-5" />,
      route: "/admin",
      label: "Dashboard",
    },
    {
      image: <Users className="h-5 w-5" />,
      route: "/admin/users",
      label: "Users",
    },
    {
      image: <Book className="h-5 w-5" />,
      route: "/admin/books",
      label: "Books",
    },
    {
      image: <FolderOpen className="h-5 w-5" />,
      route: "/admin/categories",
      label: "Categories",
    },
    {
      image: <FileText className="h-5 w-5" />,
      route: "/admin/borrowed-books",
      label: "Borrowed Books",
    },
    {
      image: <ClipboardList className="h-5 w-5" />,
      route: "/admin/borrowing-requests",
      label: "Borrowing Requests",
    },
    {
      image: <Book className="h-5 w-5" />,
      route: "/search",
      label: "Browse Catalog",
    },
    {
      image: <ScanLine className="h-5 w-5" />,
      route: "/admin/checkout",
      label: "Checkout",
    },
    {
      image: <UserPlus className="h-5 w-5" />,
      route: "/admin/account-requests",
      label: "Account Requests",
    },
  ];
  const librarianNavLinks = ADMIN_SIDEBAR_NAVLINKS.filter((link) =>
    [
      "/admin/borrowed-books",
      "/admin/borrowing-requests",
      "/admin/checkout",
      "/search",
    ].includes(link.route),
  );
  const navLinks = isLibrarian ? librarianNavLinks : ADMIN_SIDEBAR_NAVLINKS;
  const adminAuditLink = {
    image: <FileText className="h-5 w-5" />,
    route: "/admin/audit-log",
    label: "Security Audit",
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <SidebarMobile
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen((prev) => !prev)}
      />

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="bg-opacity-50 fixed inset-0 z-30 bg-black/80 lg:hidden"
          onClick={() => setIsSidebarOpen((prev) => !prev)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-40 h-screen w-80 transform border-r-2 bg-white transition-transform duration-300 ease-in-out md:translate-x-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full w-full flex-col justify-between px-6 pt-4 pb-5">
          <div className="flex-1">
            <div className="flex w-full items-center justify-between border-b-2 border-gray-100 pb-4">
              <div className={`overflow-hidden transition-all`}>
                <Logo route={"/admin"} />
              </div>
            </div>

            <nav className="mt-6 flex flex-col gap-2">
              {[...navLinks, ...(!isLibrarian ? [adminAuditLink] : [])].map((link) => {
                const isActive =
                  link.route === "/admin"
                    ? pathname === "/admin"
                    : pathname.startsWith(link.route);
                return (
                  <Link
                    to={link.route}
                    key={link.route}
                    className={`group flex items-center gap-3 rounded-lg px-3 py-3 font-medium transition-all duration-200 md:justify-normal md:px-4 ${
                      isActive
                        ? "bg-primary text-white shadow-md"
                        : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                    }`}
                  >
                    <div className={isActive ? "text-white" : "text-gray-500"}>
                      {link.image}
                    </div>
                    <span className="text-sm">{link.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* User Profile & Logout */}
          <div className="flex flex-col gap-3 border-t-2 border-gray-100 pt-4">
            <div className="flex w-full items-center gap-3 rounded-lg bg-gray-50 p-1 px-2 transition-colors hover:bg-gray-100">
              <UserAvatar
                profileImageUrl={user?.profileImageUrl ?? ""}
                fullname={user?.name + " " + user?.lastName}
              />

              <div className={`overflow-hidden transition-all`}>
                <p className="truncate text-sm font-semibold text-gray-900">
                  {user?.name + " " + user?.lastName}
                </p>
                <p className="truncate text-xs text-gray-500">{user?.email}</p>
              </div>
            </div>

            <Link
              to="/home"
              className="group bg-primary/10 text-primary hover:bg-primary/20 flex cursor-pointer items-center justify-center gap-2 rounded-lg px-3 py-3 text-sm font-medium transition-all duration-200 hover:shadow-md active:scale-[0.98] md:px-4"
            >
              <span className="font-semibold">Library Feed</span>
              <LibraryBig className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
            </Link>

            <button
              onClick={logout}
              className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-red-50 px-3 py-3 text-sm font-medium text-red-600 transition-all duration-200 hover:bg-red-100 hover:shadow-sm active:scale-95 md:px-4`}
            >
              <span className={` `}>Logout</span>
              <LogOut className="h-auto w-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
