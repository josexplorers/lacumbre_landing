import Link from "next/link";
import Buttons from "./ButtonSponsors";
import { Calendar, MapPin, ShieldCheck } from "lucide-react";

export default function CGMSponsors() {
  return (
    <section className="relative text-left px-4 lg:px-0 py-20 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-6 pb-6 text-center">
          <h2 className="text-white text-4xl font-bold">
            LA CUMBRE GLOBAL DE LIDERAZGO
          </h2>
          <h2 className="text-4xl font-bold text-[#0A4EC4]">MÉRIDA 2026</h2>
        </div>

        <div className="py-6 space-y-6 font-poppins text-white text-lg bg-[#1a1a1a]/80 p-8 rounded-2xl [filter:drop-shadow(0_0px_20px_rgba(10,78,196,1))] my-20">
          <ul className="list-disc space-y-4 px-4">
            <li className="flex flex-row gap-2">
              <Calendar /> <span>6 Y 7 DE MARZO DE 2026</span>
            </li>
            <li className="flex flex-row gap-2">
              <MapPin /> <span>CENTRO DE CONVENCIONES SIGLO XXI.</span>
            </li>
            <li className="flex flex-row gap-2">
              <ShieldCheck /> <span>MÉRIDA, YUCATÁN</span>
            </li>
          </ul>
        </div>

        <div className="mb-10 pl-4 space-y-4 font-poppins text-white text-lg text-center">
          <h2 className="italic">
            Las marcas que entienden el liderazgo no esperan visibilidad.
            Aseguran presencia cuando importa.
          </h2>
          <Buttons />
        </div>
        <div className="space-y-2 font-poppins text-white text-sm mt-10 text-center">
          <p>
            Para más información general sobre La Cumbre Global de Liderazgo
            Visita:
          </p>
          <Link className="text-[#0A4EC4] font-bold" href={"#"}>
            La cumbre merida.org
          </Link>
        </div>
      </div>
    </section>
  );
}
