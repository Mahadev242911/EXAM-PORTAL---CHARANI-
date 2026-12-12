import { Copyright } from "lucide-react";
import { useBrand } from "@/context/BrandContext";

function Footer() {
  const { companyName, activeTheme } = useBrand();
  const name = companyName || "Charani Infotech Pvt Ltd";
  
  return (
    <footer 
      className="w-full py-6 px-4 text-white shadow-inner"
      style={{ backgroundColor: activeTheme || "var(--brand-primary, #6b7280)" }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center gap-2 text-sm opacity-90 tracking-wide">
        <Copyright size={16} className="text-white/80" />
        <span>
          Copyright {new Date().getFullYear()} <span className="font-bold">{name}</span>. All Rights Reserved.
        </span>
      </div>
    </footer>
  );
}

export default Footer;