"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import SwitchTabs from "./Switching-Exam-Result-Pannels";
import { useBrand } from "@/context/BrandContext";

function Header() {
  const [student, setStudent] = useState(null);
  const [admin, setAdmin] = useState(null);
  const route = useRouter();
  const { logoUrl, companyName, activeTheme, clearSessionData } = useBrand();

  useEffect(() => {
    const data = localStorage.getItem("StudentData");
    if (data) setStudent(JSON.parse(data));
  }, []);

  useEffect(() => {
    const data = localStorage.getItem("AdminLogin");
    if (data) {
      setAdmin(JSON.parse(data));
      localStorage.removeItem("StudentData");
    }
  }, []);

  const handleLogout = () => {
    clearSessionData();
    route.push("/admin");
  };

  return (
    <header
      className="flex justify-between p-2 text-white items-center shadow-md"
      style={{ backgroundColor: activeTheme }}
    >
      <div className="flex gap-2 items-center">
        <img
          src={logoUrl}
          width={50}
          height={50}
          alt={`${companyName} logo`}
          className="border-2 border-white rounded-full object-contain bg-white"
        />
        <strong className="text-lg">{companyName}</strong>
      </div>

      {/* Tabs removed to prevent crowding. They now live in the HR layout sub-header */}

      {student && (
        <h1>
          <span className="font-bold">Candidate:</span> {student.studentId}
        </h1>
      )}

      {admin && (
        <button className="font-bold hover:opacity-75 transition-opacity" onClick={handleLogout}>
          Log-out
        </button>
      )}
    </header>
  );
}

export default Header;
