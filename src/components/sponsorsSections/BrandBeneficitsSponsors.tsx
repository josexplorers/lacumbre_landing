import { Award, Globe, MessageSquare, Star, User } from "lucide-react";

const items = [
  {
    title: "CONSTRUYE CONFIANZA ANTES QUE VENTAS",
    icon: <Globe size="30" />,
    border: "#1CB3E6",
  },
  {
    title: "POSICIONA ANTES QUE PUBLICIDAD",
    icon: <User size="30" />,
    border: "#2ED3B7",
  },
  {
    title: "GENERA RELACIONES ANTES QUE IMPACTOS AISLADOS",
    icon: <Award size="30" />,
    border: "#F2C94C",
    class: "",
  },
];

const itemsHalf = [
  {
    title: "GENERA RELACIONES ANTES QUE IMPACTOS AISLADOS",
    icon: <Star size="30" />,
    border: "#0A4EC4",
  },
  {
    title: "GENERA RELACIONES ANTES QUE IMPACTOS AISLADOS",
    icon: <MessageSquare size="30" />,
    border: "#ffffff",
  },
];

export default function BrandBeneficts() {
  return (
    <section className="relative flex flex-col justify-center text-left px-4 lg:px-0 py-20 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-white text-4xl font-bold text-center">
          AL PATROCINAR LA CUMBRE GLOBAL DE LIDERAZGO MÉRIDA 2026,{" "}
          <span className="text-[#009cde]">TU MARCA</span>
        </h2>
        <div className="font-poppins text-white text-xl mt-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
            {items.map((item, i) => (
              <div
                key={i}
                className="p-2 lg:p-6 rounded-2xl group flex flex-col items-center bg-[#1a1a1a]/80 p-8 rounded-2xl [filter:drop-shadow(0_0px_20px_rgba(10,78,196,1))]"
              >
                <span className="p-4 block">{item.icon}</span>
                <span
                  className="w-0 h-1 block mb-4 group-hover:w-full transition-all"
                  style={{ backgroundColor: item.border }}
                ></span>
                <p className="text-white font-bold text-center">{item.title}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mt-20">
            {itemsHalf.map((item, i) => (
              <div
                key={i}
                className="p-2 lg:p-6 rounded-2xl group flex flex-col items-center bg-[#1a1a1a]/80 p-8 rounded-2xl [filter:drop-shadow(0_0px_20px_rgba(10,78,196,1))]"
              >
                <span
                  className="p-4 block"
                  style={{ borderBottomColor: item.border }}
                >
                  {item.icon}
                </span>
                <span
                  className="w-0 h-1 block mb-4 group-hover:w-full transition-all"
                  style={{ backgroundColor: item.border }}
                ></span>
                <p className="text-white font-bold">{item.title}</p>
              </div>
            ))}
          </div>
          <div className="space-y-8 font-poppins text-white mt-10 text-center">
            <p className="mb-0">
              Las marcas que participan no compiten por atención.
            </p>
            <p className="mb-0">Comparten escenario con liderazgo</p>
          </div>
        </div>
      </div>
    </section>
  );
}
