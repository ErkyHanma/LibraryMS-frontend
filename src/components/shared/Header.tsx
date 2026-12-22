import { useEffect, useRef, useState } from "react";
import { HEADER_NAV_LINKS } from "@/constants";
import { Link, useLocation } from "react-router";
import { Menu, ShieldCheck, X } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";
import Logo from "./Logo";
import UserAvatar from "./UserAvatar";

const MOBILE_BREAKPOINT = "(min-width: 768px)";

type MobileMenuProps = {
  pathname: string;
  isAdmin: boolean;
  isStaff: boolean;
  logout: () => void;
};

const MobileMenu = ({
  pathname,
  isAdmin,
  isStaff,
  logout,
}: MobileMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const desktopQuery = window.matchMedia(MOBILE_BREAKPOINT);
    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsOpen(false);
      }
    };

    desktopQuery.addEventListener("change", handleBreakpointChange);
    return () =>
      desktopQuery.removeEventListener("change", handleBreakpointChange);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;

      const isInsideMenu = mobileMenuRef.current?.contains(target);
      const isMenuButton = menuButtonRef.current?.contains(target);

      if (!isInsideMenu && !isMenuButton) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <button
        ref={menuButtonRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className="hover:bg-muted focus-visible:ring-ring inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-md transition-colors focus-visible:ring-2 focus-visible:outline-none md:hidden"
      >
        {isOpen ? (
          <X className="size-6" aria-hidden="true" />
        ) : (
          <Menu className="size-6" aria-hidden="true" />
        )}
      </button>

      {isOpen && (
        <div
          ref={mobileMenuRef}
          id="mobile-navigation"
          className="border-ink/10 bg-card absolute inset-x-0 top-full border-b shadow-lg md:hidden"
        >
          <nav
            aria-label="Primary"
            className="flex max-h-[calc(100dvh-4rem)] flex-col gap-1 overflow-y-auto px-4 py-3 sm:px-6"
          >
            {HEADER_NAV_LINKS.map(({ label, route }) => {
              const isActive = pathname === route;

              return (
                <Link
                  key={label}
                  to={route}
                  onClick={closeMenu}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "flex items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-ink",
                  )}
                >
                  {label}
                </Link>
              );
            })}

            {isStaff && (
              <Link
                to="/admin"
                onClick={closeMenu}
                className="text-muted-foreground hover:bg-muted hover:text-ink flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors"
              >
                <ShieldCheck className="size-5 shrink-0" aria-hidden="true" />
                {isAdmin ? "Admin Dashboard" : "Staff Dashboard"}
              </Link>
            )}

            <div className="bg-ink/10 my-1 h-px" />

            <button
              type="button"
              onClick={() => {
                closeMenu();
                logout();
              }}
              className="text-destructive hover:bg-destructive/10 flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors"
            >
              <img
                className="h-5 w-auto"
                src="/icons/Frame.svg"
                alt=""
                aria-hidden="true"
              />
              Log out
            </button>
          </nav>
        </div>
      )}
    </>
  );
};

const Header = () => {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();

  const role = user?.role?.toUpperCase();
  const isAdmin = role === "ADMIN";
  const isLibrarian = role === "LIBRARIAN";
  const isStaff = isAdmin || isLibrarian;
  const fullName = [user?.name, user?.lastName].filter(Boolean).join(" ");
  const profileRoute = isLibrarian ? "/admin/borrowing-requests" : "/profile";

  return (
    <header className="border-ink/10 bg-card/95 fixed top-0 z-50 w-full border-b backdrop-blur-md">
      <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6 md:px-12">
        <div className="shrink-0">
          <Logo
            route="/home"
            textClassName="whitespace-nowrap text-xl sm:text-2xl"
          />
        </div>

        <div className="flex min-w-0 items-center gap-2 sm:gap-3 md:gap-4">
          <nav
            aria-label="Primary"
            className="hidden items-center gap-4 md:flex"
          >
            {HEADER_NAV_LINKS.map(({ label, route }) => {
              const isActive = pathname === route;

              return (
                <Link
                  className={`relative shrink-0 py-1 text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-ink after:bg-marigold after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:rounded-full"
                      : "text-muted-foreground hover:text-ink"
                  }`}
                  to={route}
                  key={label}
                  aria-current={isActive ? "page" : undefined}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <Link
            to={profileRoute}
            aria-label={
              isLibrarian ? "Go to borrowing requests" : "Go to your profile"
            }
            className="flex shrink-0 items-center gap-2"
          >
            <UserAvatar
              fullname={fullName}
              profileImageUrl={user?.profileImageUrl ?? ""}
            />
            <p
              className={`hidden max-w-40 truncate text-sm font-medium md:block ${
                pathname === "/profile"
                  ? "text-ink"
                  : "text-muted-foreground hover:text-ink transition-colors"
              }`}
            >
              {fullName}
            </p>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {isStaff && (
              <Link
                to="/admin"
                className="group hover:bg-primary/10 flex shrink-0 cursor-pointer items-center gap-1 rounded-md p-1 px-2 transition-all duration-200 hover:shadow-sm active:scale-[0.98] md:ml-2"
                title="Admin Dashboard"
              >
                <ShieldCheck
                  className="text-primary size-6 shrink-0 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span className="text-primary hidden text-sm font-semibold whitespace-nowrap md:inline">
                  {isAdmin ? "Admin" : "Staff"}
                </span>
              </Link>
            )}

            <button
              type="button"
              onClick={logout}
              aria-label="Log out"
              title="Log out"
              className="hover:bg-destructive/10 cursor-pointer rounded-md p-1 transition-colors"
            >
              <img
                className="h-7 transition-all duration-75 hover:scale-105"
                src="/icons/Frame.svg"
                alt=""
                aria-hidden="true"
              />
            </button>
          </div>

          <MobileMenu
            key={pathname}
            pathname={pathname}
            isAdmin={isAdmin}
            isStaff={isStaff}
            logout={logout}
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
