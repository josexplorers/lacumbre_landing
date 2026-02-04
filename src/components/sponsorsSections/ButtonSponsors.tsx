import Link from "next/link";

interface Prop {
  text?: string;
}

export default function Buttons({
  text = "Solicitar información de patrocinios 2026",
}: Prop) {
  return (
    <Link
      href="#"
      className="relative overflow-hidden bg-linear-to-r from-[#0A4EC4] to-[#009cde] text-white font-poppins mt-6 inline-block w-full lg:w-1/4 text-center rounded-2xl px-4 py-2 font-bold text-[16px] shadow-[0_0_80px_#0A4EC4,0_0_12px_#0A4EC4]"
    >
      {text}
      <span className="absolute z-30 top-0 -left-20 w-1/3 h-full bg-[#f5c95d]/40 transform -skew-x-12 animate-flash pointer-events-none"></span>
    </Link>
  );
}
