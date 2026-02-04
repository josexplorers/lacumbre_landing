export default function BtnTicketTest() {
  return (
    <div className="flex flex-col items-center lg:items-start relative w-full max-w-[320px] aspect-[11/4]">
      <svg
        viewBox="0 0 220 80"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
        className="w-4/5 lg:w-[220px] h-full [filter:drop-shadow(0_0px_20px_rgba(10,78,196,1))]"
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
    </div>
  );
}
