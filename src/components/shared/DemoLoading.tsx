import { BookOpen } from "lucide-react";

const DemoLoading = () => {
  return (
    <div
      role="status"
      aria-live="polite"
      className="bg-background text-foreground relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-6"
    >
      <div
        className="bg-primary/15 pointer-events-none absolute h-72 w-72 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="relative flex flex-col items-center gap-6 text-center">
        <div className="relative flex h-24 w-24 items-center justify-center">
          <span
            className="border-primary/20 absolute inset-0 animate-ping rounded-full border-2 motion-reduce:animate-none"
            aria-hidden="true"
          />
          <span
            className="border-primary/30 absolute inset-2 animate-pulse rounded-full border-2 motion-reduce:animate-none"
            aria-hidden="true"
          />
          <span className="bg-primary text-primary-foreground shadow-primary/25 relative flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg">
            <BookOpen className="h-7 w-7" aria-hidden="true" />
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-center gap-1">
            <img src="/images/Logo.png" alt="" className="h-auto w-7" />
            <p className="text-primary text-2xl font-semibold">LibraryMs</p>
          </div>
          <p className="text-lg font-medium text-gray-900">
            Preparing your demo library…
          </p>
          <p className="text-sm text-gray-500">
            Signing you in with read-only access. This only takes a moment.
          </p>
        </div>

        <div
          className="h-1.5 w-56 overflow-hidden rounded-full bg-gray-100"
          aria-hidden="true"
        >
          <div className="bg-primary animate-loading-progress h-full w-1/2 rounded-full motion-reduce:animate-none" />
        </div>
      </div>
    </div>
  );
};

export default DemoLoading;
