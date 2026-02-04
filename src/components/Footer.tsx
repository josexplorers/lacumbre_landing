import Link from "next/link";
import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-transparent border-t border-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 gap-18 mb-8">
          <div>
            <p className="text-white text-sm font-poppins mt-4 text-center">
              Buscamos ayudar a hombres y mujeres a maximizar todo su potencial
              de liderazgo para impactar el mundo.
            </p>
          </div>
          <div className="text-center">
            <h4 className="font-poppins font-semibold mb-4">Contacto</h4>
            <Link
              href={
                "https://www.eventbrite.com/o/la-cumbre-global-del-liderazgo-119953258961"
              }
            >
              <p className="font-poppins text-white text-center">
                ¿Tienes preguntas o consultas? Estamos aquí para proporcionar
                respuestas y apoyo.
              </p>
            </Link>
          </div>
          <div className="text-center">
            <h4 className="font-poppins font-semibold mb-4">Síguenos</h4>
            <p className="font-poppins">
              Conéctate con la comunidad global de liderazgo que está cambiando
              el mundo. Sigue nuestras redes oficiales para recibir inspiración,
              noticias, cápsulas y adelantos exclusivos de los ponentes.
            </p>
            <ul className="flex flex-row gap-6 mt-4">
              <li className="bg-[#0A4EC4] hover:bg-white hover:text-[#1E1E1E] p-2 cursor-pointer">
                <Link
                  target="_blank"
                  href={
                    "https://www.instagram.com/cglmerida?igsh=MTNhZGVlamN3Nm0xZQ%3D%3D"
                  }
                >
                  <FaInstagram />
                </Link>
              </li>
              <li className="bg-[#0A4EC4] hover:bg-white hover:text-[#1E1E1E] p-2 cursor-pointer">
                <Link
                  target="_blank"
                  href={"https://www.facebook.com/cglmerida"}
                >
                  <FaFacebook />
                </Link>
              </li>
              <li className="bg-[#0A4EC4] hover:bg-white hover:text-[#1E1E1E] p-2 cursor-pointer">
                <Link
                  target="_blank"
                  href={
                    "https://www.tiktok.com/@lacumbreglobalmerida?_t=ZS-90Spe5ugRRC&_r=1"
                  }
                >
                  <FaTiktok />
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[#009cde] pt-8 text-center">
          <p className="font-poppins text-white text-sm">
            &copy; 2025 La Cumbre Global de Liderazgo. Todos los derechos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
