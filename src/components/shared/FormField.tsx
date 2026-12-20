// components/FormField.tsx
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type {
  FieldError,
  FieldValues,
  Path,
  UseFormRegister,
} from "react-hook-form";

type FormFieldProps<TFieldValues extends FieldValues> = {
  id: Path<TFieldValues>;
  label: string;
  placeholder?: string;
  type?: string;
  register: UseFormRegister<TFieldValues>;
  error?: FieldError;
};

export const FormField = <TFieldValues extends FieldValues>({
  id,
  label,
  placeholder = " ",
  type = "text",
  register,
  error,
}: FormFieldProps<TFieldValues>) => {
  const isPassword = type === "password";
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <Input
          className={cn(
            "rounded-sm border border-border bg-card text-sm transition-all focus-within:ring-0 focus-within:outline-0 focus:border-transparent focus:ring-0",
            isPassword && "pr-10",
          )}
          placeholder={placeholder ?? ""}
          type={showPassword ? "text" : type}
          id={id}
          {...register(id)}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            onMouseDown={(event) => event.preventDefault()}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            aria-controls={id}
            className="focus-visible:outline-primary absolute inset-y-0 right-0 flex w-10 cursor-pointer items-center justify-center text-muted-foreground transition-colors hover:text-ink focus-visible:outline-2 focus-visible:-outline-offset-2"
          >
            {showPassword ? (
              <EyeOff className="size-4" />
            ) : (
              <Eye className="size-4" />
            )}
          </button>
        )}
      </div>
      {error?.message && (
        <p className="text-sm text-destructive">{error.message}</p>
      )}
    </div>
  );
};
