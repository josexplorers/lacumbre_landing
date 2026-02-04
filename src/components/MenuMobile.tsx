"use client";

import Link from "next/link";
import { useContextNavigator } from "../context/NavigatorContext";
import BtnTicket from "./BtnTicket";

export default function MenuMobile() {
  const { isOpen, toggleNav } = useContextNavigator();

  const closeMenu = () => {
    toggleNav();
  };

  return (
    <div
      className={`fixed top-0 left-0 z-40 w-full h-lvh bg-black lg:hidden py-4 transition-all px-6 ${
        isOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="flex flex-col items-center justify-center align-middle gap-4 w-full h-full p-4 text-center">
        <Link
          href="#evento"
          className="text-gray-300 hover:text-[#009cde] transition-colors duration-200 font-poppins"
          onClick={closeMenu}
        >
          Nuestra mision
        </Link>
        <Link
          href="#oradores"
          className="text-gray-300 hover:text-[#009cde] transition-colors duration-200 font-poppins"
          onClick={closeMenu}
        >
          Oradores
        </Link>
        <Link
          href="#sedes"
          className="text-gray-300 hover:text-[#009cde] transition-colors duration-200 font-poppins"
          onClick={closeMenu}
        >
          Sedes
        </Link>
        <Link
          href="#boletos"
          className="text-gray-300 hover:text-[#009cde] transition-colors duration-200 font-poppins"
          onClick={closeMenu}
        >
          Boletos
        </Link>
        <Link
          href="#faqs"
          className="text-gray-300 hover:text-[#009cde] transition-colors duration-200 font-poppins"
          onClick={closeMenu}
        >
          Preguntas frecuentes
        </Link>
        <Link
          href="/patrocinios"
          className="text-gray-300 hover:text-[#009cde] transition-colors duration-200 font-poppins"
        >
          Patrocinios
        </Link>
        <div className="flex flex-col items-center lg:items-start relative w-full max-w-[180px] aspect-[11/4]">
          <Link
            className="inline-block"
            target="_blank"
            href="https://www.eventbrite.com/e/la-cumbre-global-de-liderazgo-merida-tickets-1839232175949?aff=ebdsoporgprofile"
          >
            <svg
              viewBox="0 0 220 80"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-full [filter:drop-shadow(0_0px_20px_rgba(10,78,196,0.8))]"
            >
              <defs>
                <clipPath id="boleto-clip" clipPathUnits="userSpaceOnUse">
                  <path
                    d="M10 20 
             a10 10 0 0 1 10 -10 
             h180 
             a10 10 0 0 1 10 10 
             v10 
             a5 5 0 0 0 0 20 
             v10 
             a10 10 0 0 1 -10 10 
             h-180 
             a10 10 0 0 1 -10 -10 
             v-10 
             a5 5 0 0 0 0 -20 
             z"
                  />
                </clipPath>
              </defs>

              <path
                d="M10 20 
         a10 10 0 0 1 10 -10 
         h180 
         a10 10 0 0 1 10 10 
         v10 
         a5 5 0 0 0 0 20 
         v10 
         a10 10 0 0 1 -10 10 
         h-180 
         a10 10 0 0 1 -10 -10 
         v-10 
         a5 5 0 0 0 0 -20 
         z"
                stroke="#0A4EC4"
                strokeWidth="3"
                fill="#0A4EC4"
                strokeLinejoin="round"
              />

              <text
                x="110"
                y="44"
                textAnchor="middle"
                fontSize="14"
                fontWeight="600"
                fontFamily="Arial, sans-serif"
                fill="#fff"
                dominantBaseline="middle"
              >
                Comprar boletos
              </text>

              <g clipPath="url(#boleto-clip)">
                <rect
                  x="-88"
                  y="0"
                  width="72.6"
                  height="80"
                  fill="white"
                  fillOpacity="0.28"
                  className="hidden lg:block origin-top-left transform skew-x-[-12deg] animate-flash"
                />
              </g>
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
