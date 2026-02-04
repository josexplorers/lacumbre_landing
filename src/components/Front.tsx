import { ChevronRight, Globe } from "lucide-react";
import Link from "next/link";
import BackgroundVideo from "./BackgroundVideo";
import AnimatedText from "./AnimatedText";
import BtnTicket from "./BtnTicket";

export default function Front() {
  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden scroll-mt-2">
      <BackgroundVideo />
      <div className="max-w-7xl mx-auto relative z-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block shadow-[0_0_6px_#009cde,0_0_12px_#009cde] transition-all duration-300 rounded-full px-4 py-2">
              <span className="font-poppins text-white text-sm font-bold">
                6 y 7 de Marzo, 2026
              </span>
            </div>
            <div className="min-h-[180px]">
              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight font-poppins text-center">
                Sé lider donde
                <AnimatedText />
              </h2>
            </div>
            <div className="leading-relaxed">
              <p className="text-xl text-white font-poppins text-center">
                Dos días. Un antes y un después. Una experiencia que conecta
                mente, propósito y liderazgo. La oportunidad de tu año para
                inspirarte, equiparte y expandir tu influencia. Vive el evento
                que ha transformado a más de un millón de líderes en el mundo.
              </p>
            </div>
            <div className="flex flex-col justify-center items-center sm:flex-row lg:flex-row xl-flex-row gap-8 pt-4">
              <div className="hidden relative w-1/2 overflow-hidden shadow-[0_0_6px_#0A4EC4,0_0_12px_#0A4EC4] transition-all duration-300 hover:shadow-[0_0_10px_#0A4EC4,0_0_20px_#0A4EC4] hover:scale-105 font-poppins text-white px-4 py-4 lg:px-8 lg:py-4 xl:px-8 xl:py-4 rounded-md font-semibold text-center bg-[#0A4EC4]">
                <div className="absolute z-30 top-0 left-0 w-1/3 h-full bg-[#f5c95d]/20 transform -skew-x-12 animate-flash pointer-events-none"></div>
              </div>
              <BtnTicket />
              <Link
                target="_blank"
                href="https://es.glni.org/"
                className="relative flex flex-row gap-5 items-center justify-center w-full lg:w-1/2 transition-all duration-300 hover:shadow-[0_0_10px_#0A4EC4,0_0_20px_#0A4EC4] hover:scale-105 font-poppins text-white px-4 py-4 lg:px-8 lg:py-4 xl:px-8 xl:py-4 rounded-md font-semibold text-center"
              >
                <div className="absolute inset-0 border-2 border-[#0A4EC4] opacity-0 rounded-md animate-border-flash pointer-events-none"></div>
                Conoce más
                <ChevronRight
                  className="group-hover:translate-x-1 transition-transform duration-200"
                  size={20}
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
