import { useAuth } from "@/contexts/AuthContext";
import { Navigate, Outlet } from "react-router";

const AuthLayout = () => {
  const { isAuthenticated, isLoading, user } = useAuth();

  if (isLoading) {
    return null;
  }

  if (isAuthenticated) {
    if (user?.role.toUpperCase() === "ADMIN") {
      return <Navigate to="/admin" replace />;
    }

    if (user?.role.toUpperCase() === "LIBRARIAN") {
      return <Navigate to="/admin/borrowing-requests" replace />;
    }

    return <Navigate to="/home" replace />;
  }

  return (
    <main className="h-screen w-full">
      <div className="flex h-full justify-between">
        <section className="mx-auto flex w-full items-center justify-center px-6 lg:max-w-[50%]">
          <div className="w-full max-w-100 rounded-xl p-4">
            <img
              className="mb-3 h-auto w-14"
              src="/images/Logo.png"
              alt="Logo"
            />
            <h1 className="text-2xl font-semibold">Welcome to the LibraryMS</h1>
            <Outlet />
          </div>
        </section>
        <section className="hidden h-full w-full lg:block lg:w-[50%]">
          <img
            loading="eager"
            fetchPriority="high"
            className="h-full w-full"
            src="/images/library.webp"
            alt="Library image"
          />
        </section>
      </div>
    </main>
  );
};

export default AuthLayout;
