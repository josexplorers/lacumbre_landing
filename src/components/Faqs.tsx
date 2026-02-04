import { Minus, Plus } from "lucide-react";

export default function Faqs() {
  const faqs = [
    {
      id: 1,
      title: "¿Qué incluye mi boleto?",
      description:
        "Acceso a ambosgit  días del evento, materiales oficiales, dinámicas exclusivas, producción cinematográfica con doblaje profesional al español y certificado digital.",
    },
    {
      id: 2,
      title: "¿Habrá transmisión en línea o virtual?",
      description:
        "No. El evento es 100% presencial. Las ponencias se presentarán con producción cinematográfica y dobladas al español con doblaje profesional.",
    },
    {
      id: 3,
      title: "¿Puedo asistir con mi equipo o empresa?",
      description:
        "Sí. Hay descuentos especiales y beneficios para grupos y organizaciones.",
    },
    {
      id: 4,
      title: "¿El evento es religioso?",
      description:
        "No. Es una experiencia de liderazgo humanista y profesional abierta a todo público.",
    },
    {
      id: 5,
      title: "¿Puedo cambiar el nombre de mi boleto o transferirlo?",
      description:
        "No. Es una experiencia de liderazgo humanista y profesional abierta a todo público.",
    },
    {
      id: 6,
      title: "¿Qué idioma se usará en las conferencias?",
      description:
        "Las charlas se presentan en su idioma original y dobladas al español con doblaje profesional.",
    },
    {
      id: 7,
      title: "¿Hay estacionamiento disponible en la sede?",
      description:
        "Sí, la sede cuenta con amplias áreas de estacionamiento gratuito",
    },
  ];
  return (
    <section
      id="faqs"
      className="bg-transparent px-5 py-16 lg:p-16 xl:p-16 scroll-mt-2"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl font-poppins font-bold mb-8">
          Preguntas <span className="text-[#009cde]">frecuentes</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-4 items-start">
          {faqs.map(({ id, title, description }) => (
            <details
              key={id}
              className="group rounded-lg p-4 space-y-4 text-left bg-[#009cde] transition-all duration-300 self-start"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between mb-0">
                <span className="font-poppins font-ligh text-white">
                  {title}
                </span>
                <span className="group-open:hidden transition-transform text-white">
                  <Plus />
                </span>
                <span className="hidden group-open:inline transition-transform text-white">
                  <Minus />
                </span>
              </summary>
              <div className="overflow-hidden transition-[max-height,opacity] duration-500 ease-in-out max-h-0 opacity-0 group-open:max-h-96 group-open:opacity-100">
                <p className="text-white font-poppins font-light mt-3">
                  {description}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
