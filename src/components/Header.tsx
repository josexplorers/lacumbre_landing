"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useContextNavigator } from "../context/NavigatorContext";
import Image from "next/image";

export default function Header() {
  const { isOpen, toggleNav } = useContextNavigator();
  return (
    <header className="fixed top-0 w-full bg-[#111010]/95 backdrop-blur-sm z-50 border-b border-gray-800">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <Image
              width={160}
              height={160}
              alt="logo"
              src={"/images/logo.png"}
            />
          </div>

          <div className="hidden md:hidden lg:flex xl:flex items-center gap-8 lg:text-sm xl:text-md">
            <Link
              href="#evento"
              className="text-gray-300 hover:text-[#009cde] transition-colors duration-200 font-poppins"
            >
              Nuestra misión
            </Link>
            <Link
              href="#oradores"
              className="text-gray-300 hover:text-[#009cde] transition-colors duration-200 font-poppins"
            >
              Oradores
            </Link>
            <Link
              href="#sedes"
              className="text-gray-300 hover:text-[#009cde] transition-colors duration-200 font-poppins"
            >
              Sedes
            </Link>
            <Link
              href="#boletos"
              className="text-gray-300 hover:text-[#009cde] transition-colors duration-200 font-poppins"
            >
              Boletos
            </Link>
            <Link
              href="#faqs"
              className="text-gray-300 hover:text-[#009cde] transition-colors duration-200 font-poppins"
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
                target="_blank"
                href="https://www.eventbrite.com/e/la-cumbre-global-de-liderazgo-merida-tickets-1839232175949?aff=ebdsoporgprofile"
              >
                <svg
                  viewBox="0 0 220 80"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="xMidYMid meet"
                  className="w-4/5 lg:w-[220px] h-full [filter:drop-shadow(0_0px_20px_rgba(10,78,196,0.8))]"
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

          <button className="lg:hidden text-white" onClick={toggleNav}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>
    </header>
  );
}
