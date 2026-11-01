import BookListSkeleton from "./BookListSkeleton";
import BookOverviewSkeleton from "./BookOverviewSkeleton";

const HomeSkeleton = () => {
  return (
    <>
      <BookOverviewSkeleton />

      <div className="mt-12 flex flex-col space-y-8">
        <BookListSkeleton />
        <BookListSkeleton />
        <BookListSkeleton />
      </div>
    </>
  );
};

export default HomeSkeleton;
