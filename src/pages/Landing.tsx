import PublicHeader from "@/components/shared/PublicHeader";
import DemoLoading from "@/components/shared/DemoLoading";
import HeroIllustration from "@/components/shared/HeroIllustration";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { ArrowRightIcon, ArrowUpRightIcon, Check } from "lucide-react";
import { useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";

const Landing = () => {
  const { isAuthenticated, isLoggingIn, login, demoEmail, demoPassword } =
    useAuth();
  const navigate = useNavigate();

  // Redirect Logic
  useEffect(() => {
    if (!isLoggingIn && isAuthenticated) {
      navigate("/home");
    }
  }, [isAuthenticated, isLoggingIn, navigate]);

  if (isLoggingIn) {
    return <DemoLoading />;
  }

  // Auto-login handler for the demo
  const handleDemoLogin = async () => {
    try {
      await login({
        email: demoEmail,
        password: demoPassword,
      });

      // Success redirects to /home
      navigate("/home");
    } catch (error) {
      toast.error("Demo login failed. Please try again.");
      console.error("Demo login error:", error);
    }
  };

  return (
    <div className="bg-background text-ink flex min-h-svh flex-col overflow-x-clip">
      <PublicHeader />

      <main className="flex flex-1 flex-col">
        {/* Hero */}
        <section
          aria-labelledby="hero-heading"
          className="relative isolate flex flex-1 items-center overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
          >
            <div className="bg-marigold/10 absolute top-40 -left-24 size-72 rounded-full blur-3xl" />
           
          </div>

          <div className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-6 xl:py-8">
            <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-6 xl:gap-10">
              <div className="relative z-10 text-center lg:text-left">
                <h1
                  id="hero-heading"
                  className="font-display text-ink mt-4 text-[clamp(2.75rem,min(8.5vw,13svh),6.25rem)] leading-[0.9] tracking-[-0.02em] xl:text-[clamp(3rem,min(8.5vw,13svh),7rem)]"
                >
                  A better way
                  <span className="block">
                    to{" "}
                    <span className="text-primary relative inline-block whitespace-nowrap italic">
                      borrow.
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 240 16"
                        fill="none"
                        className="text-marigold absolute -bottom-2 left-0 h-3 w-full sm:-bottom-3 sm:h-4"
                      >
                        <path
                          d="M4 11.5C48 3.5 102 2.5 148 6.5C181 9.3 205 9.4 236 5.5"
                          stroke="currentColor"
                          strokeWidth="6"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </span>
                </h1>

                <p
                  className="landing-rise text-ink/75 mx-auto mt-4 max-w-xl text-lg leading-7 sm:text-xl sm:leading-8 lg:mx-0"
                  style={{ animationDelay: "100ms" }}
                >
                  Search your campus catalog, request what you need, and pick it
                  up when it’s ready — all in one place.
                </p>

                <div
                  className="landing-rise mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start"
                  style={{ animationDelay: "200ms" }}
                >
                  <Button
                    type="button"
                    size="lg"
                    onClick={handleDemoLogin}
                    className="group bg-ink text-background hover:bg-primary hover:text-primary-foreground focus-visible:ring-ink focus-visible:ring-offset-background shadow-ink/25 h-12 rounded-full px-6 text-base font-medium shadow-lg focus-visible:ring-offset-2"
                  >
                    Try the live demo
                    <ArrowUpRightIcon
                      aria-hidden="true"
                      className="size-4 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                    />
                  </Button>

                  <Link
                    to="/auth/signup"
                    className="group border-ink/20 text-ink hover:border-ink/35 hover:bg-muted focus-visible:ring-ink focus-visible:ring-offset-background inline-flex h-12 items-center justify-center gap-2 rounded-full border px-6 text-base font-medium transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
                  >
                    Create an account
                    <ArrowRightIcon
                      aria-hidden="true"
                      className="size-4 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>

                <p
                  className="landing-rise text-ink/70 mt-4 flex items-center justify-center gap-2 text-sm lg:justify-start"
                  style={{ animationDelay: "300ms" }}
                >
                  <span
                    aria-hidden="true"
                    className="bg-status-returned/15 text-status-returned flex size-4 items-center justify-center rounded-full"
                  >
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  No account needed for the demo.
                </p>
              </div>

              {/* Hero illustration */}
              <div
                className="landing-rise relative mx-auto w-full max-w-[500px] sm:max-w-[560px] lg:max-w-[min(580px,calc((100svh_-_200px)*1.1))]"
                style={{ animationDelay: "120ms" }}
              >
                <HeroIllustration />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Landing;
