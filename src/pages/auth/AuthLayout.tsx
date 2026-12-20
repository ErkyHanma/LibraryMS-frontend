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
    <main className="bg-background h-screen w-full">
      <div className="flex h-full justify-between">
        <section className="mx-auto flex w-full items-center justify-center px-6 lg:max-w-[50%]">
          <div className="w-full max-w-100 rounded-xl p-4">
            <img
              className="mb-3 h-auto w-14"
              src="/images/Logo.png"
              alt="Logo"
            />
            <h1 className="text-ink text-2xl font-semibold">
              Welcome to the LibraryMS
            </h1>
            <div className="bg-marigold mt-3 mb-4 h-1 w-12 rounded-full" />
            <Outlet />
          </div>
        </section>
        <section className="relative hidden h-full w-full lg:block lg:w-[50%]">
          <img
            loading="eager"
            fetchPriority="high"
            className="h-full w-full object-cover"
            src="/images/library.webp"
            alt="Library image"
          />
          <div
            aria-hidden="true"
            className="from-ink/50 pointer-events-none absolute inset-0 bg-gradient-to-t via-transparent to-transparent"
          />
        </section>
      </div>
    </main>
  );
};

export default AuthLayout;
