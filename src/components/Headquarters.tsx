import { ChevronRight, MapPin } from "lucide-react";
import Link from "next/link";

export default function Headquarters() {
  const headquarters = [
    {
      ciudad: "Mérida",
      ubicacion: "Centro de convenciones y exposiciones Yucatán Siglo XXI",
      addres: "Calle 60 Nte #299",
      maplink: "https://maps.app.goo.gl/wQXoUzX4PZ7bmwAE9",
    },
    /*{ ciudad: "Monterrey", ubicacion: "Centro de Convenciones" },
    { ciudad: "Guadalajara", ubicacion: "Venue TBA" },
    { ciudad: "Puebla", ubicacion: "Venue TBA" },
    { ciudad: "Querétaro", ubicacion: "Venue TBA" },
    { ciudad: "Cancún", ubicacion: "Venue TBA" },*/
  ];
  return (
    <section
      id="sedes"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-transparent scroll-mt-2"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 font-poppins">
            Vive <span className="text-[#009cde]">La Cumbre</span> en su máxima
            expresión
          </h2>
          <p className="text-xl text-white max-w-3xl mx-auto font-poppins text-center">
            Las ponencias se proyectarán con producción audiovisual premium y
            dobladas al español con doblaje profesional, combinadas con charlas
            presenciales, paneles temáticos y experiencias de conexión únicas.
            Cada momento está diseñado para generar claridad, energía y
            transformación.
          </p>
        </div>

        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-poppins font-bold mb-4">
            Nuestra sede Mérida
          </h2>
        </div>
        {/* grid md:grid-cols-2 lg:grid-cols-3 justify-center align-middle gap-6 */}
        <div className="flex flex-row justify-center items-center gap-6">
          {headquarters.map((headquarter, index) => (
            <div
              key={index}
              className="bg-[#1a1a1a]/30 shadow-[0_0px_75px_#0A4EC4,0_0_12px_#0A4EC4] rounded-xl p-6 hover:border-[#009cde] transition-all duration-300 group cursor-pointer"
            >
              <div>
                <Link
                  className="flex items-start gap-4"
                  target="_blank"
                  href={headquarter.maplink}
                >
                  <MapPin className="text-[#0A4EC4]" size={50} />
                  <div className="space-y-2">
                    <h3 className="font-poppins text-lg font-bold mb-1">
                      {headquarter.ubicacion}
                    </h3>
                    <p className="font-poppins text-[#009cde] text-sm">
                      {headquarter.addres}
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center hidden">
          <Link
            href="#"
            className="group inline-flex items-center gap-2 text-[#009cde] hover:text-[#0082ba] transition-colors duration-200 font-poppins font-semibold"
          >
            Ver todas las ubicaciones
            <ChevronRight
              className="group-hover:translate-x-1 transition-transform duration-200"
              size={20}
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
