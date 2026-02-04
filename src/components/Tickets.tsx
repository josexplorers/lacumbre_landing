import Link from "next/link";
import AnimatedNumber from "./AnimatedNumber";
import { features } from "process";
import { Speaker } from "lucide-react";

interface Tickets {
  title: string;
  price: number;
  validity: string;
  featured: boolean;
  active: boolean;
}

export default function Tickets() {
  const tickets: Tickets[] = [
    {
      title: "Early Bird",
      price: 599,
      validity: "Hasta el 30 de noviembre",
      featured: true,
      active: true,
    },
    {
      title: "Preventa",
      price: 699,
      validity: "Disponible el 1 de diciembre",
      featured: false,
      active: true,
    },
    {
      title: "Precio Final",
      price: 799,
      validity: "Disponible el 6 de febrero",
      featured: false,
      active: true,
    },
  ];
  return (
    <section
      id="boletos"
      className="py-5 px-4 lg:py-20 lg:px-8 bg-transparent scroll-mt-2"
    >
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl font-poppins font-bold mb-6">
          Asegura tu <span className="text-[#009cde]">Lugar</span>
        </h2>
        <p className="font-poppins text-xl text-white mb-12">
          No te pierdas esta oportunidad única de aprender de los mejores.
        </p>

        <div className="bg-[#1a1a1a]/30 shadow-[0_0_80px_#0A4EC4,0_0_12px_#0A4EC4] transition-all duration-300 rounded-2xl p-8 sm:p-12">
          <div className="mb-8">
            <h3 className="text-2xl font-poppins font-bold mb-4">
              Adquiere tus boletos
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 mb-8">
            {tickets.map(
              ({ title, price, validity, featured, active }, index) => (
                <div
                  key={index}
                  className="group relative bg-[#111010] border hover:border-[#009cde] transition-all duration-300 rounded-xl p-10"
                >
                  <div
                    className={`${
                      featured ? "visible" : "hidden"
                    } absolute top-2 right-4 bg-[#0A4EC4] text-white text-xs font-bold px-3 py-1 rounded-full`}
                  >
                    <span className="font-poppins">RECOMENDADO</span>
                  </div>
                  <h3 className="text-xl font-bold mb-5">{title}</h3>
                  <div
                    className={`w-full ${
                      active
                        ? "bg-[#0A4EC4] group-hover:bg-[#0082ba]"
                        : "bg-gray-500 group-hover:bg-gray-700"
                    } relative overflow-hidden text-white px-6 py-3 rounded-md transition-colors duration-200 font-semibold cursor-pointer [filter:drop-shadow(0_7px_20px_rgba(10,78,196,0.9))]`}
                  >
                    <Link
                      target="_blank"
                      href={` ${
                        active
                          ? "https://www.eventbrite.com/e/la-cumbre-global-de-liderazgo-merida-tickets-1839232175949?aff=ebdsoporgprofile"
                          : "#"
                      } `}
                    >
                      <span className="absolute z-30 top-0 left-0 w-1/3 h-full bg-[#f5c95d]/20 transform -skew-x-12 animate-flash pointer-events-none"></span>
                      <AnimatedNumber
                        value={price}
                        decimals={2}
                        prefix="$"
                        suffix=" MXN"
                        className="font-bold"
                      />
                    </Link>
                  </div>
                  <p className="mt-2 text-[14px] font-poppins">{validity}</p>
                </div>
              )
            )}
          </div>
          <div className="mb-10">
            <p className="text-white font-poppins">
              Incluye acceso, materiales oficiales, experiencias interactivas y
              traducción simultánea. Los boletos son limitados: reserva con
              anticipación y asegura tu acceso.
            </p>
          </div>
          <div className="border-t border-[#f5c95d]/30 pt-8">
            <p className="text-sm text-gray-400 mb-2 font-poppins">
              ¿Tienes Preguntas o necesitas ayuda?
            </p>
            <Link
              target="_blank"
              href="https://www.eventbrite.com/o/la-cumbre-global-del-liderazgo-119953258961"
              className="text-[#009cde] hover:underline font-semibold"
            >
              Contáctanos para más información
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
