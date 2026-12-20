type ProfileStatusTabsProps<T extends string> = {
  options: { value: T; label: string }[];
  activeTab: T;
  onChange: (tab: T) => void;
};

function ProfileStatusTabs<T extends string>({
  options,
  activeTab,
  onChange,
}: ProfileStatusTabsProps<T>) {
  return (
    <div className="-mb-px flex gap-6 border-border">
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={`relative cursor-pointer pb-3 text-sm font-medium transition-colors ${
            activeTab === option.value
              ? "text-ink"
              : "text-muted-foreground hover:text-ink"
          }`}
        >
          {option.label}
          {activeTab === option.value && (
            <div className="bg-marigold absolute right-0 bottom-0 left-0 h-0.5 rounded-full"></div>
          )}
        </button>
      ))}
    </div>
  );
}

export default ProfileStatusTabs;
