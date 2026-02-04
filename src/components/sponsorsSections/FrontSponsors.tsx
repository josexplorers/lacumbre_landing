import Link from "next/link";
import ButtonsSponsors from "./ButtonSponsors";

export default function FrontSponsors() {
  return (
    <section className="relative flex flex-col justify-center text-left px-4 lg:px-0 py-20 bg-[url('/images/backgroundSponsors.png')] bg-cover bg-center bg-no-repeat bg-black/70 bg-blend-darken">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-5 lg:space-y-15 text-center">
          <h1 className="text-white text-3xl lg:text-4xl font-bold mb-0">
            LA CUMBRE GLOBAL DE LIDERAZGO MÉRIDA
          </h1>
          <h2 className="text-[#009cde] text-5xl lg:text-7xl font-bold">
            PATROCINIOS 2026
          </h2>
        </div>
        <div className="space-y-5 mt-10 font-poppins text-white text-xl text-center">
          <p>
            Asocia tu marca con la plataforma de liderazgo más influyente del
            mundo, en Yucatán.
          </p>
          <p>
            La Cumbre Global de Liderazgo es un organismo internacional sin
            fines de lucro, presente en más de 110 países y más de 50 idiomas,
            reconocida globalmente como el entrenamiento de liderazgo más
            influyente del mundo.
          </p>
          <p>
            La edición Mérida 2026 se realizará de forma presencial los días 6 y
            7 de marzo de 2026, en el Centro de Convenciones Siglo XXI, Mérida,
            Yucatán.
          </p>
        </div>
        <div className="flex flex-col items-center">
          <ButtonsSponsors />
        </div>
      </div>
    </section>
  );
}
