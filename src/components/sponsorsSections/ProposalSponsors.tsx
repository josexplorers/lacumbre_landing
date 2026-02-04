import { File } from "lucide-react";

export default function PropposalSponsors() {
  return (
    <section className="relative flex flex-col justify-center text-left px-4 lg:px-0 py-20 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-bold text-white text-4xl text-center">
          CONOCE A DETALLE LA PROPUESTA DE PATROCINIO PARA{" "}
          <span className="text-[#009cde]">MÉRIDA</span>
        </h2>
        <div className="space-y-6 font-poppins text-white text-xl mt-10 text-center">
          <p>
            Si deseas revisar con calma las categorías, beneficios y alcances de
            los Patrocinios 2026, puedes descargar el documento completo
            diseñado específicamente para la sede Mérida.
          </p>
          <p>
            Este material contiene toda la información detallada para evaluar la
            alianza de forma estratégica.
          </p>
        </div>
        <div className="bg-[#1a1a1a]/80 p-8 rounded-2xl flex flex-row gap-5 my-6 [filter:drop-shadow(0_0px_20px_rgba(10,78,196,1))] transition-all my-20">
          <div>
            <File color="#0A4EC4" size={32} />
          </div>
          <div className="space-y-6 font-poppins text-white text-lg">
            <p className="font-bold">DESCARGA DE PDF 3-SPONSORS MÉRIDA</p>
            <p className="font-bold">
              Descargar PDF de Patrocinios Mérida 2026
            </p>
            <p className="font-light">
              (abre descarga del brochure oficial de patrocinadores)
            </p>
          </div>
        </div>
        <div className="text-center">
          <h3 className="text-[#009cde] text-4xl font-bold mb-10">
            SELECCIÓN CUIDADOSA DE ALIADOS
          </h3>
          <div className="space-y-6 font-poppins text-white text-xl">
            <p>No todas las empresas califican</p>
            <p>
              Los Patrocinios 2026 se asignan por afinidad, categoría y visión
              de largo plazo.
            </p>
            <p className="text-[#0A4EC4]">
              Las marcas que actúan primero aseguran su lugar.
            </p>
            <p>Las que esperan, suelen llegar tarde.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
