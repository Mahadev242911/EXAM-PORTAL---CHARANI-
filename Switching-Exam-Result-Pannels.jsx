"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { label: "Dashboard", path: "/hr-portal/dashboard" },
  { label: "Registration", path: "/hr-portal/registration" },
  { label: "Exam-Result", path: "/hr-portal/exam-result" },
  { label: "Jam", path: "/hr-portal/jam-result" },
  { label: "Technical-Selected", path: "/hr-portal/TR1-Selected-Candiates" },
  { label: "Technical-Result", path: "/hr-portal/tr1-result" },
  { label: "Interview", path: "/hr-portal/tr2-result" },
  { label: "HR", path: "/hr-portal/hr-result" },
  { label: "Selected Candiates", path: "/hr-portal/selectedList" },
];

export default function SwitchTabs() {
  const pathname = usePathname();

  return (
    <div className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40 w-full overflow-hidden">
      <div className="flex px-4 sm:px-8 overflow-x-auto [&::-webkit-scrollbar]:hidden gap-2 py-3 items-center">
        {tabs.map(tab => {
          const isActive = pathname === tab.path;

          return (
            <Link
              key={tab.path}
              href={tab.path}
              className={`px-4 py-2 rounded-lg font-semibold text-sm whitespace-nowrap transition-all duration-200
                ${isActive 
                  ? "bg-[var(--brand-primary,#1e3a8a)] text-white shadow-md shadow-brand-primary/10" 
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }
              `}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
