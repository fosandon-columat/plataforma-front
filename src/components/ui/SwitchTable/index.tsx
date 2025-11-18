import { ReactNode } from "react";

interface SwitchTableProps {
  labels: ReactNode[];              
  active: string;                   
  onChange: (index: string) => void;
  className?: string;
}

export function SwitchTable({ labels, active, onChange, className }: SwitchTableProps) {
  return (
    <div className={className ?? ""}>
      <div className="hidden h-11 items-center gap-0.5 rounded-lg bg-gray-100 p-0.5 lg:inline-flex dark:bg-gray-900">
        {labels.map((label, i) => {
          const keyStr = String(i);
          const isActive = active === keyStr;
          return (
            <button
              key={keyStr}
              onClick={() => onChange(keyStr)}
              className={`text-theme-sm h-10 rounded-md px-3 py-2 font-medium hover:text-gray-900 dark:hover:text-white ${
                isActive
                  ? "shadow-theme-xs text-gray-900 dark:text-white bg-white dark:bg-gray-800"
                  : "text-gray-500 dark:text-gray-400"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
