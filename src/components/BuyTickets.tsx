import { ChevronRight } from "lucide-react";
import Link from "next/link";
import BtnTicket from "./BtnTicket";

export default function BuyTickets() {
  return (
    <section className="flex flex-col items-center justify-center text-center bg-transparent pt-5 pb-25 px-4 sm:px-6 lg:py-20 lg:px-8 overflow-hidden scroll-mt-2">
      <div className="max-w-4xl flex flex-col items-center justify-center text-center">
        <div className="relative block">
          <h2 className="text-white font-poppins font-bold text-4xl sm:text-5xl mb-4 ">
            Asegura tu lugar hoy
          </h2>
          <p className="text-white font-poppins block">
            El liderazgo no se hereda, se entrena. Y este es el mejor lugar del
            mundo para hacerlo.
          </p>
        </div>
        <BtnTicket />
      </div>
    </section>
  );
}
