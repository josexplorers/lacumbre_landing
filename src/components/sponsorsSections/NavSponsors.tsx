import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NavSponsors() {
  return (
    <nav className="p-6 bg-[#111010]/95">
      <div className="flex flex-row gap-2 max-w-7xl mx-auto">
        <ArrowLeft color="#ffffff" />
        <Link
          href={"/"}
          className="text-gray-300 hover:text-[#009cde] transition-colors duration-200 font-poppins"
        >
          Regresar a la Cumbre Mérida
        </Link>
      </div>
    </nav>
  );
}
