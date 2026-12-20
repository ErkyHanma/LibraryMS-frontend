import { Search } from "lucide-react";

interface SearchInputProps {
  placeholder?: string;
  searchValue: string;
  handleSearch: (value: string) => void;
}

const SearchInput = ({
  placeholder,
  searchValue,
  handleSearch,
}: SearchInputProps) => {
  return (
    <div className="focus-within:border-primary flex w-full items-center rounded-sm border border-border bg-card px-2 py-2 transition-colors md:max-w-80">
      <Search className="size-5 text-muted-foreground" />
      <input
        value={searchValue}
        placeholder={placeholder ?? "Search..."}
        className="w-full rounded-none border-none px-2 outline-0"
        onChange={(e) => handleSearch(e.target.value)}
      />
    </div>
  );
};

export default SearchInput;
