import { ArrowUpRightIcon } from "lucide-react";
import { Link } from "react-router";
import Logo from "./Logo";

const PublicHeader = () => {
  return (
    <header className="border-ink/10 bg-background/85 sticky top-0 z-50 border-b backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Logo
          route="/"
          color="text-ink"
          textClassName="text-xl sm:text-2xl"
        />

        <nav aria-label="Account" className="flex items-center gap-1 sm:gap-3">
          <Link
            to="/auth/login"
            className="text-ink/75 hover:text-ink focus-visible:ring-ink focus-visible:ring-offset-background rounded-full px-3 py-2.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none sm:px-4"
          >
            Log in
          </Link>

          <Link
            to="/auth/signup"
            className="group bg-ink text-background hover:bg-primary hover:text-primary-foreground focus-visible:ring-ink focus-visible:ring-offset-background inline-flex h-10 items-center justify-center gap-1.5 rounded-full px-4 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none sm:px-5"
          >
            Sign up
            <ArrowUpRightIcon
              aria-hidden="true"
              className="hidden size-4 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 sm:block"
            />
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default PublicHeader;
