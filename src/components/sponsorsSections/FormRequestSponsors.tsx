import { File } from "lucide-react";
import DividerSponsors from "./DividerSponsors";
import ButtonsSponsors from "./ButtonSponsors";

const fieldForm = [
  "Nombre completo",
  "Empresa / Marca",
  "Cargo",
  "Correo corporativo",
  "Teléfono de contacto",
  "¿Por qué te interesa asociar tu marca con La Cumbre Global de Liderazgo?",
];

export default function FormRequestSponsors() {
  return (
    <section className="relative flex flex-col justify-center text-left px-4 lg:px-0 py-20 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="py-6">
          <h2 className="text-white text-4xl font-bold text-center">
            ESTE ES EL MOMENTO DE ASEGURAR TU LUGAR EN{" "}
            <span className="text-[#009cde]">PATROCINIOS 2026</span>
          </h2>
          <p className="space-y-6 font-poppins text-white text-xl mt-10 text-center">
            Si tu empresa busca posicionamiento real, reputación sólida y
            conexión con líderes que toman decisiones, la oportunidad está
            abierta ahora.
          </p>
        </div>
        <DividerSponsors />
        <div className="my-20">
          <div className="bg-[#1a1a1a]/80 p-8 rounded-2xl flex flex-row gap-5 my-6 [filter:drop-shadow(0_0px_20px_rgba(10,78,196,1))]">
            <div>
              <File color="#0A4EC4" size={32} />
            </div>
            <div className="space-y-6 font-poppins text-white text-lg">
              <p className="font-bold">Campos a recolectar</p>
              <ul className="space-y-3 list-disc">
                {fieldForm.map((field, i) => (
                  <li key={i}>{field}</li>
                ))}
              </ul>
              <p className="italic font-light">
                La información compartida será utilizada únicamente para fines
                de contacto relacionados con Patrocinios 2026
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center">
          <ButtonsSponsors text="Enviar solicitud" />
        </div>
      </div>
    </section>
  );
}
