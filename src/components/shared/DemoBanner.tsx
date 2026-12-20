import { Info, X } from "lucide-react";
import { useState } from "react";

const DemoBanner = () => {
  const [close, setClose] = useState(false);

  return (
    <div className="flex w-full items-center justify-center px-4 md:px-0">
      <div
        className={`border-marigold/40 bg-marigold/10 mt-2 flex w-full items-center justify-center gap-2.5 rounded-md border px-5 py-2.5 md:max-w-[80%] ${close && "hidden"}`}
      >
        <Info className="text-ink shrink-0" size={17} />
        <span className="text-ink text-xs">
          You're exploring a <span className="font-medium">demo account</span> —
          feel free to browse the catalog. Creating, editing, and deleting
          actions are disabled.
        </span>

        <button
          className="text-ink/70 hover:bg-marigold/20 hover:text-ink cursor-pointer rounded-full p-2 transition-colors"
          onClick={() => setClose(true)}
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
};

export default DemoBanner;
