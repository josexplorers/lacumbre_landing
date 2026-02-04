import { Globe, Languages, TicketCheck } from "lucide-react";
import AnimatedNumber from "./AnimatedNumber";

export default function Summit() {
  return (
    <section
      id="evento"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-transparent scroll-mt-2"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-center text-4xl sm:text-5xl font-poppins font-bold mb-8">
            Más que <span className="text-[#1E1E1E]">inspiración</span>, una
            <span className="text-[#1E1E1E]"> decisión</span>
          </h2>
          <div className="flex flex-col lg:flex-row xl:flex-row gap-6 items-center mt-12">
            <div>
              <p className="text-xl text-white max-w-3xl mx-auto font-poppins text-center">
                La Cumbre Global de Liderazgo es una ONG internacional que
                conecta a millones de líderes con un mismo propósito:
                transformar desde adentro hacia afuera.
              </p>
            </div>
            <div className="bg-[#009cde] bg-[url('/images/formaBackground.png')] bg-blend-overlay bg-auto lg_bg-cover bg-[position:top_-20rem_left_-5rem] lg:bg-[position:top_-8rem_right_-17rem] bg-no-repeat rounded-2xl p-5 lg:p-10 xl:p-10">
              <h3 className="text-center text-[#1E1E1E] text-[20px] lg:text-[30px] xl:text-[30px] font-bold mb-4 font-poppins">
                Nuestra misión
              </h3>
              <p className="text-xl text-[#1E1E1E] max-w-3xl mx-auto font-poppins text-center">
                Inspirar y equipar a líderes de talla mundial que impulsen la
                transformación. La Red Global de Liderazgo es una organización
                mundial sin fines de lucro comprometida con acompañar,
                empoderar, catalizar, equipar e inspirar a hombres y mujeres
                para que vivan su propósito y cambien el mundo. Buscamos ayudar
                a hombres y mujeres a maximizar todo su potencial de liderazgo
                para impactar el mundo.
              </p>
            </div>
          </div>
        </div>
        <div className="bg-[#1a1a1a]/80 [filter:drop-shadow(0_0px_20px_rgba(10,78,196,1))] transition-all duration-300 rounded-xl p-8">
          <h3 className="text-2xl font-bold mb-6 text-center font-poppins">
            Una comunidad global que crece cada año
          </h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-[#009cde]/10 transition-all duration-300 hover:shadow-[0_0_10px_#0A4EC4,0_0_20px_#0A4EC4] hover:scale-105 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <Globe className="text-[#0A4EC4]" size={44} />
              </div>
              <p className="text-gray-300 flex flex-col gap-2 font-poppins">
                <AnimatedNumber
                  value={110}
                  suffix="+"
                  className="text-5xl font-bold"
                />
                <span>Países representados</span>
              </p>
            </div>
            <div className="text-center">
              <div className="bg-[#009cde]/10 transition-all duration-300 hover:shadow-[0_0_10px_#0A4EC4,0_0_20px_#0A4EC4] hover:scale-105 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <TicketCheck className="text-[#0A4EC4]" size={44} />
              </div>
              <p className="text-gray-300 flex flex-col gap-2 font-poppins">
                <AnimatedNumber
                  value={700}
                  suffix="+"
                  className="text-5xl font-bold"
                />
                <span>Eventos anuales</span>
              </p>
            </div>
            <div className="text-center">
              <div className="bg-[#009cde]/10 transition-all duration-300 hover:shadow-[0_0_10px_#0A4EC4,0_0_20px_#0A4EC4] hover:scale-105 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <Languages className="text-[#0A4EC4]" size={44} />
              </div>
              <p className="font-poppins text-gray-300 flex flex-col gap-2">
                <AnimatedNumber
                  value={50}
                  suffix="+"
                  className="text-5xl font-bold"
                />
                <span>Idiomas</span>
              </p>
            </div>
          </div>
        </div>
        <div className="text-center mt-16">
          <p className="font-poppins text-xl text-white max-w-3xl mx-auto">
            Una red internacional sin fronteras. Un movimiento global que
            inspira liderazgo con propósito, integridad y visión.
          </p>
        </div>
      </div>
    </section>
  );
}
