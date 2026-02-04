export default function BrandSponsors() {
  return (
    <section className="relative flex flex-col justify-center text-left px-4 lg:px-0 py-20 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-white text-4xl font-bold text-center">
          DONDE LAS MARCAS VISIBLES SE CONVIERTEN EN
          <span className="text-[#1E1E1E]"> MARCAS RELEVANTES</span>
        </h2>
        <div className="flex flex-col lg:flex-row mt-10">
          <div className="w-full lg:w-1/2 space-y-4 font-poppins text-white text-xl pr-10 py-4">
            <p>La Cumbre Global de Liderazgo Mérida no es un evento masivo.</p>
            <p>
              Es un entorno selecto, diseñado para líderes que deciden, influyen
              y marcan rumbo.
            </p>
          </div>
          <div className="w-full lg:w-1/2 space-y-4 font-poppins text-white text-xl pr-10 py-4">
            <p>
              Tu marca estará presente frente a una audiencia que escucha con
              atención, recuerda con intención y decide con criterio.
            </p>
            <p className="text-[#009cde]">No es alcance.</p>
            <p>Es influencia real.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
