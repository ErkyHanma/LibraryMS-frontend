import * as React from "react";

// Kept out of combobox.tsx so the file only exports components (react-refresh).
export function useComboboxAnchor() {
  return React.useRef<HTMLDivElement | null>(null);
}
