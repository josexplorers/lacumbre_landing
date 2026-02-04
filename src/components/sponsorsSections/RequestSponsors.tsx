import Link from "next/link";
import ButtonsSponsors from "./ButtonSponsors";

export default function RequestSponsors() {
  return (
    <section className="relative text-left px-4 lg:px-0 py-20 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-white text-4xl font-bold text-center">
          UN PROCESO CLARO. UNA CONVERSACIÓN{" "}
          <span className="text-[#009cde]">DIRECTA</span>
        </h2>
        <div className="space-y-6 font-poppins text-white text-xl mt-10 text-center">
          <p>
            Al solicitar información, se abrirá un breve formulario para conocer
            a tu empresa y confirmar afinidad estratégica.
          </p>
          <p>
            Una vez enviado, el equipo de Patrocinios dará seguimiento directo.
          </p>
          <ButtonsSponsors />
        </div>
      </div>
    </section>
  );
}
