import {
  ArrowLeftRight,
  Book,
  BookOpen,
  ClipboardList,
  FileText,
  FolderOpen,
  LayoutDashboard,
  LibraryBig,
  LogOut,
  ScanLine,
  UserCog,
  UserPlus,
  Users,
} from "lucide-react";
import { Link, useLocation } from "react-router";
import type { SidebarNavLink } from "@/types";
import type { ReactNode } from "react";
import Logo from "../shared/Logo";
import { useState } from "react";
import SidebarMobile from "./SidebarMobile";
import { useAuth } from "@/contexts/AuthContext";
import UserAvatar from "../shared/UserAvatar";
import { cn } from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type SidebarNavGroup = {
  id: string;
  label: string;
  icon: ReactNode;
  links: SidebarNavLink[];
};

const LIBRARIAN_ROUTES = [
  "/admin/borrowed-books",
  "/admin/borrowing-requests",
  "/admin/checkout",
  "/search",
];

const DASHBOARD_LINK: SidebarNavLink = {
  image: <LayoutDashboard className="h-5 w-5" />,
  route: "/admin",
  label: "Dashboard",
};

const SECURITY_AUDIT_LINK: SidebarNavLink = {
  image: <FileText className="h-5 w-5" />,
  route: "/admin/audit-log",
  label: "Security Audit",
};

const ADMIN_SIDEBAR_NAV_GROUPS: SidebarNavGroup[] = [
  {
    id: "catalog",
    label: "Catalog",
    icon: <BookOpen className="h-5 w-5" />,
    links: [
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
        image: <LibraryBig className="h-5 w-5" />,
        route: "/search",
        label: "Browse Catalog",
      },
    ],
  },
  {
    id: "circulation",
    label: "Circulation",
    icon: <ArrowLeftRight className="h-5 w-5" />,
    links: [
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
        image: <ScanLine className="h-5 w-5" />,
        route: "/admin/checkout",
        label: "Checkout",
      },
    ],
  },
  {
    id: "users",
    label: "Members",
    icon: <UserCog className="h-5 w-5" />,
    links: [
      {
        image: <Users className="h-5 w-5" />,
        route: "/admin/users",
        label: "Users",
      },
      {
        image: <UserPlus className="h-5 w-5" />,
        route: "/admin/account-requests",
        label: "Account Requests",
      },
    ],
  },
];

const Sidebar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { logout, user } = useAuth();
  const isLibrarian = user?.role?.toUpperCase() === "LIBRARIAN";

  const { pathname } = useLocation();

  const navGroups = isLibrarian
    ? ADMIN_SIDEBAR_NAV_GROUPS.map((group) => ({
        ...group,
        links: group.links.filter((link) =>
          LIBRARIAN_ROUTES.includes(link.route),
        ),
      })).filter((group) => group.links.length > 0)
    : ADMIN_SIDEBAR_NAV_GROUPS;

  const isLinkActive = (route: string) => pathname.startsWith(route);

  const isDashboardActive = pathname === DASHBOARD_LINK.route;

  const isSecurityAuditActive = isLinkActive(SECURITY_AUDIT_LINK.route);

  const activeGroupId = navGroups.find((group) =>
    group.links.some((link) => isLinkActive(link.route)),
  )?.id;

  const [openGroup, setOpenGroup] = useState(activeGroupId ?? "");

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
              <div className="overflow-hidden transition-all">
                <Logo route={"/admin"} />
              </div>
            </div>

            <Link
              to={DASHBOARD_LINK.route}
              aria-current={isDashboardActive ? "page" : undefined}
              className={cn(
                "group mt-6 flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors duration-200 md:px-4",
                isDashboardActive
                  ? "bg-primary text-white shadow-md"
                  : "hover:text-primary text-gray-700 hover:bg-transparent",
              )}
            >
              <span
                className={
                  isDashboardActive
                    ? "text-white"
                    : "group-hover:text-primary text-gray-500 transition-colors"
                }
              >
                {DASHBOARD_LINK.image}
              </span>
              <span>{DASHBOARD_LINK.label}</span>
            </Link>

            <Accordion
              type="single"
              collapsible
              value={openGroup}
              onValueChange={setOpenGroup}
              className="mt-2 flex flex-col gap-1"
            >
              {navGroups.map((group) => {
                const groupActive = group.id === activeGroupId;
                const groupOpen = group.id === openGroup;
                const triggerHighlighted = groupOpen || groupActive;

                return (
                  <AccordionItem
                    key={group.id}
                    value={group.id}
                    className="border-b-0"
                  >
                    <AccordionTrigger
                      className={cn(
                        "group/trigger flex cursor-pointer items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium hover:no-underline md:px-4 [&>svg]:translate-y-0",
                        triggerHighlighted
                          ? "bg-primary text-white shadow-md hover:text-white [&>svg]:text-white"
                          : "hover:text-primary text-gray-700 hover:bg-transparent [&>svg]:text-current",
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={
                            triggerHighlighted
                              ? "text-white"
                              : "group-hover/trigger:text-primary text-gray-500 transition-colors"
                          }
                        >
                          {group.icon}
                        </span>
                        <span>{group.label}</span>
                      </span>
                    </AccordionTrigger>

                    <AccordionContent className="flex flex-col gap-1 pt-1 pb-1">
                      <nav
                        aria-label={group.label}
                        className="ml-4 flex flex-col gap-1"
                      >
                        {group.links.map((link) => {
                          const isActive = isLinkActive(link.route);

                          return (
                            <Link
                              to={link.route}
                              key={link.route}
                              aria-current={isActive ? "page" : undefined}
                              className={cn(
                                "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-200 md:px-4",
                                isActive
                                  ? "text-primary"
                                  : "hover:text-primary text-gray-700 hover:bg-transparent",
                              )}
                            >
                              <span
                                className={cn(
                                  "transition-colors",
                                  isActive
                                    ? "text-primary"
                                    : "group-hover:text-primary text-gray-500",
                                )}
                              >
                                {link.image}
                              </span>
                              <span>{link.label}</span>
                            </Link>
                          );
                        })}
                      </nav>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>

            {!isLibrarian && (
              <Link
                to={SECURITY_AUDIT_LINK.route}
                aria-current={isSecurityAuditActive ? "page" : undefined}
                className={cn(
                  "group mt-1 flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors duration-200 md:px-4",
                  isSecurityAuditActive
                    ? "bg-primary text-white shadow-md"
                    : "hover:text-primary text-gray-700 hover:bg-transparent",
                )}
              >
                <span
                  className={
                    isSecurityAuditActive
                      ? "text-white"
                      : "group-hover:text-primary text-gray-500 transition-colors"
                  }
                >
                  {SECURITY_AUDIT_LINK.image}
                </span>
                <span>{SECURITY_AUDIT_LINK.label}</span>
              </Link>
            )}
          </div>

          {/* User Profile & Logout */}
          <div className="flex flex-col gap-3 border-t-2 border-gray-100 pt-4">
            <div className="flex w-full items-center gap-3 rounded-lg bg-gray-50 p-1 px-2 transition-colors hover:bg-gray-100">
              <UserAvatar
                profileImageUrl={user?.profileImageUrl ?? ""}
                fullname={user?.name + " " + user?.lastName}
              />

              <div className="overflow-hidden transition-all">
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
              className="flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-red-50 px-3 py-3 text-sm font-medium text-red-600 transition-all duration-200 hover:bg-red-100 hover:shadow-sm active:scale-95 md:px-4"
            >
              <span>Logout</span>
              <LogOut className="h-auto w-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
