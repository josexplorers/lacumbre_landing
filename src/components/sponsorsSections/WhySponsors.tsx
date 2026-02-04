import { Handshake, Network, Target } from "lucide-react";

const items = [
  {
    title: "CONSTRUYE CONFIANZA ANTES QUE VENTAS",
    icon: <Handshake size={32} />,
    bg: "#004C6D",
    border: "#1CB3E6",
  },
  {
    title: "POSICIONA ANTES QUE PUBLICIDAD",
    icon: <Target size={32} />,
    bg: "#004C6D",
    border: "#2ED3B7",
  },
  {
    title: "GENERA RELACIONES ANTES QUE IMPACTOS AISLADOS",
    icon: <Network size={32} />,
    bg: "#004C6D",
    border: "#F2C94C",
  },
];

export default function WhySponsors() {
  return (
    <section className="relative flex flex-col justify-center text-left p-4 lg:px-0 py-20 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-white text-4xl font-bold text-center">
          POR QUÉ LAS MARCAS ESTRATÉGICAS ELIGEN LOS{" "}
          <span className="text-[#009cde]">PATROCINIOS 2026</span> DE LA CUMBRE
          GLOBAL DE LIDERAZGO
        </h2>
        <div className="font-poppins text-white text-xl mt-10">
          <p>Porque entienden que el liderazgo:</p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-10">
            {items.map((item, i) => (
              <div
                key={i}
                className="border p-6 rounded-2xl hover:[filter:drop-shadow(0_0px_10px_rgba(10,78,196,1))] transition-all"
                style={{ backgroundColor: item.bg, borderColor: item.border }}
              >
                <span
                  className="bg-[#009cde] p-4 rounded-full w-auto object-contain inline-block mb-4"
                  style={{ backgroundColor: item.border }}
                >
                  {item.icon}
                </span>
                <p className="text-white font-bold">{item.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
