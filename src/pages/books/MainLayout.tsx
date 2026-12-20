import DemoBanner from "@/components/shared/DemoBanner";
import Footer from "@/components/shared/Footer";
import Header from "@/components/shared/Header";
import { useAuth } from "@/contexts/AuthContext";
import { Navigate, Outlet, useLocation } from "react-router";

const MainLayout = () => {
  const { isAuthenticated, isLoading, isDemo, user } = useAuth();
  const { pathname } = useLocation();

  if (isLoading) {
    return null;
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />;
  }

  if (user?.role.toUpperCase() === "LIBRARIAN") {
    if (pathname === "/profile") {
      return <Navigate to="/admin/borrowing-requests" replace />;
    }
  }

  return (
    <>
      <Header />
      <div className="bg-muted/30 min-h-screen w-full pt-16">
        {isDemo && <DemoBanner />}
        <Outlet />
      </div>
      <Footer />
    </>
  );
};

export default MainLayout;
