import { BookOpen } from "lucide-react";

const HomeEmpty = () => {
  return (
    <section className="flex w-full mt-24 flex-col items-center justify-center gap-2 rounded-xl px-8 py-16 text-center">
      <div className="bg-primary/10 flex h-28 w-28 items-center justify-center rounded-full">
        <BookOpen className="text-primary size-12" />
      </div>
      <h2 className="text-2xl font-semibold text-ink">No books yet</h2>
      <p className="max-w-md text-muted-foreground">
        The library catalog is empty. Check back soon for new arrivals.
      </p>
    </section>
  );
};

export default HomeEmpty;
