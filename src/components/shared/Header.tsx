import { HEADER_NAV_LINKS } from "@/constants";
import Logo from "./Logo";
import { Link, useLocation } from "react-router";
import { useAuth } from "@/contexts/AuthContext";
import UserAvatar from "./UserAvatar";
import { ShieldCheck } from "lucide-react";

const Header = () => {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();
  const isLibrarian = user?.role.toUpperCase() === "LIBRARIAN";

  return (
    <header className="border-ink/10 bg-card/95 fixed top-0 z-50 w-full border-b backdrop-blur-md">
      <div className="flex items-center justify-between px-6 py-3 md:px-12">
        <Logo route="/home" />
        <div className="flex items-center gap-4">
          {HEADER_NAV_LINKS.map(({ label, route }) => (
            <Link
              className={`relative py-1 text-sm font-medium transition-colors ${
                pathname === route
                  ? "text-ink after:bg-marigold after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:rounded-full"
                  : "text-muted-foreground hover:text-ink"
              }`}
              to={route}
              key={label}
            >
              {label}
            </Link>
          ))}
          <Link
            to={isLibrarian ? "/admin/borrowing-requests" : "/profile"}
            className="flex items-center gap-2"
          >
            <UserAvatar
              fullname={user?.name + " " + (user?.lastName ?? "")}
              profileImageUrl={user?.profileImageUrl ?? ""}
            />
            <p
              className={`hidden text-sm font-medium md:flex ${
                pathname === "/profile"
                  ? "text-ink"
                  : "text-muted-foreground hover:text-ink transition-colors"
              }`}
            >
              {user?.name + " " + (user?.lastName ?? "")}
            </p>
          </Link>

          <div className="flex gap-1">
            {(user?.role.toUpperCase() === "ADMIN" ||
              user?.role.toUpperCase() === "LIBRARIAN") && (
              <>
                <Link
                  to="/admin"
                  className="group hover:bg-primary/10 flex cursor-pointer items-center gap-1 rounded-md p-1 px-2 transition-all duration-200 hover:shadow-sm active:scale-[0.98] md:ml-2"
                  title="Admin Dashboard"
                >
                  <ShieldCheck className="text-primary size-6 transition-transform duration-200 group-hover:scale-110" />
                  <span className="text-primary hidden text-sm font-semibold md:inline">
                    {user.role.toUpperCase() === "ADMIN" ? "Admin" : "Staff"}
                  </span>
                </Link>
              </>
            )}

            <button
              onClick={logout}
              className="hover:bg-destructive/10 cursor-pointer rounded-md p-1 transition-colors"
            >
              <img
                className="h-7 transition-all duration-75 hover:scale-105"
                src="/icons/Frame.svg"
                alt="Leave icon"
              />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
