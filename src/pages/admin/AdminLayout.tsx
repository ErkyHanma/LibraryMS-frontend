import Sidebar from "@/components/admin/Sidebar";
import { useAuth } from "@/contexts/AuthContext";
import { Navigate, Outlet, useLocation } from "react-router";

const AdminLayout = () => {
  const { isAuthenticated, user, isLoading } = useAuth();
  const { pathname } = useLocation();

  if (isLoading) {
    return null;
  }

  const role = user?.role.toUpperCase();
  const isLibrarian = role === "LIBRARIAN";

  switch (role) {
    case "ADMIN":
    case "LIBRARIAN":
      break;
    default:
      return <Navigate to="/auth/login" replace />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />;
  }

  if (isLibrarian && pathname === "/admin") {
    return <Navigate to="/admin/borrowing-requests" replace />;
  }

  const librarianRoutes = [
    "/admin/borrowing-requests",
    "/admin/borrowed-books",
    "/admin/checkout",
  ];
  const canUseLibrarianRoute = librarianRoutes.some((route) =>
    pathname.startsWith(route),
  );

  if (isLibrarian && !canUseLibrarianRoute) {
    return <Navigate to="/admin/borrowing-requests" replace />;
  }

  return (
    <div className="bg-primary/5 flex min-h-screen w-full">
      <Sidebar />

      <main className="min-h-screen w-full min-w-0 md:pl-80">
        <div className="px-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
