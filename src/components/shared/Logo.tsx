import { cn } from "@/lib/utils";
import { Link } from "react-router";

type LogoProps = {
  route: string;
  color?: string;
  textClassName?: string;
};

const Logo = ({
  route,
  color = "text-foreground",
  textClassName,
}: LogoProps) => {
  return (
    <Link to={route} className="flex items-center gap-1">
      <img className="h-auto w-8" src="/images/Logo.png" alt="Logo" />
      <p className={cn("text-2xl font-semibold", color, textClassName)}>
        LibraryMs
      </p>
    </Link>
  );
};

export default Logo;
