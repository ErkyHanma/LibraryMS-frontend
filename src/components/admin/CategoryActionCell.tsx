import DialogWrapper from "./DialogWrapper";
import { Edit3, Trash2Icon } from "lucide-react";
import { useDeleteCategory } from "@/services/admin/mutations";
import CategoryForm from "./forms/CategoryForm";
import type { Category } from "@/types";
import { toast } from "sonner";

const CategoryActionCell = ({ category }: { category: Category }) => {
  const { booksCount, categoryId } = category;
  const { mutate: deleteCategory, isPending } = useDeleteCategory();

  const handleDeleteCategory = () => {
    deleteCategory(categoryId, {
      onSuccess: () => {
        toast.success("Category deleted successfully!");
      },
      onError: (error: Error) => {
        toast.error(`Unable to delete category: ${error.message}`);
      },
    });
  };

  return (
    <div className="flex items-center gap-1">
      <CategoryForm type="EDIT" category={category}>
        <button className="flex cursor-pointer items-center justify-center gap-4 rounded-full p-1.5 transition duration-100 hover:scale-105 hover:bg-primary/10">
          <Edit3 className="size-5 text-primary" />
        </button>
      </CategoryForm>

      <DialogWrapper
        type="DANGER"
        title="Delete Category"
        description={
          booksCount > 0
            ? `This category has ${booksCount} ${booksCount === 1 ? "book" : "books"} assigned to it. Deleting this category will remove the category from all associated books. Are you sure you want to proceed?`
            : "Are you sure you want to delete this category permanently? This action cannot be undone."
        }
        btnText={isPending ? "Deleting..." : "Delete"}
        onConfirm={handleDeleteCategory}
        disabled={isPending}
      >
        <button className="flex cursor-pointer items-center justify-center gap-4 rounded-full p-1.5 transition duration-100 hover:scale-105 hover:bg-destructive/10">
          <Trash2Icon className="size-5 text-destructive" />
        </button>
      </DialogWrapper>
    </div>
  );
};

export default CategoryActionCell;
