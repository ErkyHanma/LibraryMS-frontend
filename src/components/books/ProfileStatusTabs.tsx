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
    <div className="-mb-px flex gap-6 border-gray-200">
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={`relative cursor-pointer pb-3 text-sm font-medium transition-colors ${
            activeTab === option.value
              ? "text-blue-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          {option.label}
          {activeTab === option.value && (
            <div className="absolute right-0 bottom-0 left-0 h-0.5 bg-blue-600"></div>
          )}
        </button>
      ))}
    </div>
  );
}

export default ProfileStatusTabs;
