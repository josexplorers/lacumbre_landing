"use client";
import { Users } from "lucide-react";
import { useState } from "react";
import { Speaker } from "../types/speaker";
import ModalSpeaker from "./ModasSpeaker";
import Image from "next/image";
import SpeakerPhotoFull from "./SpeakerPhotoFull";

const speakers: Speaker[] = [
  {
    name: "John C. Maxwell",
    title: "Cómo construir unidad en un mundo dividido",
    org: "Fundador de Maxwell Leadership",
    desc: "> Una charla que te recordará que el verdadero liderazgo no separa, sino que inspira conexión, propósito y transformación.\n\n### Por qué este orador importa:\n\n- **Autor #1 en liderazgo a nivel mundial** con más de **38 millones de libros vendidos**.\n- Ha formado a **líderes en más de 180 países**.\n- Reconocido por **Forbes** e **Inc.** como el **referente global del liderazgo**.\n- Ganador de los **Premios Horatio Alger** y **Madre Teresa** por su legado humanitario.\n- Fundador de **organizaciones que han transformado culturas de liderazgo** en todo el planeta.",
    img: "/speakers/john-maxwell.webp",
    imgBody: "/speakers/john_maxwell_body.webp",
  },
  {
    name: "Craig Groeschel",
    title: "El éxito está en lo aburrido",
    org: "Fundador y líder global de Life.Church",
    desc: "> Una conversación real sobre la constancia, la disciplina invisible y los hábitos que construyen grandeza.\n\n### Por qué este orador importa:\n\n- Fundador y líder global de Life.Church, tres veces reconocida por Gallup.\n- Creador de YouVersion, la app con más de mil millones de descargas.\n- Conductor del podcast de liderazgo más escuchado del mundo.\n- Autor de múltiples bestsellers del New York Times.\n- Reconocido por transformar la cultura digital y organizacional a nivel mundial.",
    img: "/speakers/craig-groeschel.webp",
    imgBody: "/speakers/craig-groeschel_body.webp",
  },
  {
    name: "Christine Caine ",
    title: "Una visión que sostiene",
    org: "Fundadora de Propel Women y The A21 Campaign",
    desc: "> Una ponencia que encenderá tu propósito cuando el cansancio o la incertidumbre quieran apagarte.\n\n### Por qué este orador importa:\n\n- Fundadora de Propel Women y The A21 Campaign, presente en más de 20 países.\n- Reconocida con el Premio Conmemorativo Madre Teresa por impacto humanitario.\n- Autora de 12 libros traducidos a más de 10 idiomas.\n- Conferencista global que inspira a millones con su autenticidad y poder emocional.",
    img: "/speakers/christine-caine.webp",
    imgBody: "/speakers/christine_caine_body.webp",
  },
  {
    name: "Thasunda Brown Duckett ",
    title: "Confianza uno a uno",
    org: "Presidenta y CEO de TIAA",
    desc: "> Descubre cómo la empatía y la conexión auténtica pueden transformar resultados y culturas empresariales.\n\n### Por qué este orador importa:\n\n- Presidenta y CEO de TIAA; exdirectiva en JP Morgan Chase.\n- Nombrada por TIME 100 (2024) entre las personas más influyentes del mundo.\n- Reconocida por Fortune y Forbes como referente en liderazgo inclusivo.\n- Miembro del Consejo de Nike y Robert F. Kennedy Human Rights.\n- Voz global sobre equidad, liderazgo femenino y movilidad económica.",
    img: "/speakers/thasunda-brown.webp",
    imgBody: "/speakers/thasunda_brown_body.webp",
  },
  {
    name: "Juliet Funt",
    title: "Un minuto para pensar",
    org: "Fundadora y CEO de Juliet Funt Group",
    desc: "> Redescubre el valor de la pausa como el arma secreta de los líderes más creativos y lúcidos.\n\n### Por qué este orador importa:\n\n- Fundadora y CEO de Juliet Funt Group, consultora de Fortune 500.\n- Asesora de Nike, Spotify, Pepsi y Wells Fargo.\n- Autora de A Minute to Think, seleccionado por Next Big Idea Club.\n- Colaboradora en Forbes y Fast Company.\n- Pionera en liderazgo consciente y gestión del enfoque mental.",
    img: "/speakers/juliet-funt.webp",
    imgBody: "/speakers/juliet_funt_body.webp",
  },
  {
    name: "Stephanie Chung ",
    title: "Cómo liderar a personas diferentes a ti",
    org: "Ex Chief Growth Officer en Wheels Up",
    desc: "> Una charla poderosa sobre diversidad, inclusión y liderazgo que trasciende las diferencias.\n\n### Por qué este orador importa:\n\n- Primera mujer afroamericana en dirigir una aerolínea privada en EE. UU. (JetSuite).\n- Ex Chief Growth Officer en Wheels Up, empresa valuada en más de mil millones USD.\n- Autora de Ally Leadership.\n- Reconocida por Forbes y CNBC como referente en liderazgo inclusivo.\n- Mentora de ejecutivos que promueven la diversidad como motor de éxito.",
    img: "/speakers/stephanie-chung.webp",
    imgBody: "/speakers/stephanie_chung_body.webp",
  },
  {
    name: "Dra. Tasha Eurich",
    title: "Inquebrantable: cuando la resiliencia no basta",
    org: "Directora de The Eurich Group",
    desc: "> Una conferencia para quienes buscan claridad, conciencia y crecimiento auténtico en medio del cambio.\n\n### Por qué este orador importa:\n\n- Psicóloga organizacional y autora bestseller del New York Times.\n- Consultora para Google, Salesforce, la NBA y Nestlé.\n- Autora de Insight, Bankable Leadership y Shatterproof (2025).\n- Reconocida por Thinkers50 entre los 50 principales pensadores de liderazgo.\n- Conferencista internacional con presencia en más de 30 países.",
    img: "/speakers/tasha-eurich.webp",
    imgBody: "/speakers/tasha_eurich_body.webp",
  },
  {
    name: "Jon Acuff",
    title: "A prueba de procrastinación",
    org: "Fundador de Acuff Ideas, LLC",
    desc: "> Convierte tus ideas en acción. Aprende a romper el perfeccionismo y crear sin miedo.\n\n### Por qué este orador importa:\n\n- Autor de 10 bestsellers del New York Times.\n- Entre los 100 mejores oradores de liderazgo según INC.\n- Ha entrenado a equipos de Microsoft, FedEx y Lockheed Martin.\n- Experto en productividad, creatividad y ejecución práctica.\n- Inspirador de comunidades globales de innovación personal.",
    img: "/speakers/jon-acuff.webp",
    imgBody: "/speakers/jon_acuff_body.webp",
  },
  {
    name: "James Hewitt, Ph.D.",
    title: "Rendimiento regenerativo",
    org: "Fundador de Knowledge Work Lab",
    desc: "> Descubre cómo mantener alto rendimiento sin sacrificar tu bienestar ni tu energía vital.\n\n### Por qué este orador importa:\n\n- Científico del rendimiento humano y fundador de Knowledge Work Lab.\n- Consultor de equipos de Fórmula 1 y corporaciones Fortune 500.\n- Autoridad en neurociencia aplicada al trabajo y bienestar.\n- Creador de modelos de productividad regenerativa.\n- Speaker reconocido en conferencias globales de alto desempeño.",
    img: "/speakers/james-hewitt.webp",
    imgBody: "/speakers/james_hewitt_body.webp",
  },
  {
    name: "Gabriel Salguero",
    title: "Viviendo entre identidades",
    org: "Presidente de la Coalición Evangélica Latina Nacional",
    desc: "> Una conferencia que invita a liderar desde la autenticidad, integrando cada parte de quién eres.\n\n### Por qué este orador importa:\n\n- Presidente de la Coalición Evangélica Latina Nacional.\n- Destacado por The New York Times, CNN Español y NBC Universal.\n- Reconocido por Discovery Channel y Oprah Winfrey Network.\n- Promotor de liderazgo social, diálogo y transformación comunitaria.\n- Voz influyente en reconciliación y diversidad cultural.",
    img: "/speakers/gabriel-salguero.webp",
    imgBody: "/speakers/gabriel_salguero_body.webp",
  },
  {
    name: "David Ashcraft",
    title: "Cambia tu pregunta",
    org: "Presidente y CEO de la Global Leadership Network",
    desc: "> Una charla sobre cómo pasar de la comparación al propósito: el arte de contribuir sin competir.\n\n### Por qué este orador importa:\n\n- Presidente y CEO de la Global Leadership Network.\n- Fundador de The Advantage y mentor de líderes globales.\n- Lideró LCBC hasta más de 22,000 asistentes.\n- Estratega reconocido por integrar liderazgo, fe y acción.\n- Figura clave en la expansión internacional de La Cumbre Global de Liderazgo.",
    img: "/speakers/david-ashcraft.webp",
    imgBody: "/speakers/david_ashcraft_body.webp",
  },
  {
    name: "Erica Dhawan",
    title: "Desatando la conexión a través del lenguaje corporal digital",
    org: "Autora de Digital Body Language y Get Big Things Done",
    desc: "> Una conferencia sobre cómo conectar, inspirar y generar confianza a través de las pantallas.\n\n### Por qué este orador importa:\n\n- Reconocida por Thinkers50 como “la Oprah de los pensadores de gestión”.\n- Autora de Digital Body Language y Get Big Things Done.\n- Colaboradora de Harvard Business Review y Wall Street Journal.\n- Asesora en comunicación digital para líderes globales.\n- Experta en el futuro del trabajo y colaboración moderna.",
    img: "/speakers/erica-dhawan.webp",
    imgBody: "/speakers/erica_dhawan_body.webp",
  },
  {
    name: "Bradley Rapier",
    title: "Entra en el círculo",
    org: "Creador de Groovaloo y del método Groove Theory",
    desc: "> Una experiencia vibrante sobre liderazgo creativo, ritmo, confianza y conexión humana.\n\n### Por qué este orador importa:\n\n- Coreógrafo nominado al Emmy; trayectoria en Broadway y Hollywood.\n- Creador de Groovaloo y del método Groove Theory.\n- Ha colaborado con ganadores del Tony (Hamilton, Jersey Boys).\n- Experto en creatividad colectiva y seguridad psicológica en equipos.\n- Inspirador de culturas colaborativas en empresas y comunidades.",
    img: "/speakers/bradley-rapier.webp",
    imgBody: "/speakers/bradley_rapier_body.webp",
  },
  {
    name: "Khalil Halaseh",
    title: "Oportunidad sobre obstáculo",
    org: "Educador y mentor regional en Medio Oriente",
    desc: "> Una charla que demuestra que la esperanza no es ingenua: es la estrategia más poderosa.\n\n### Por qué este orador importa:\n\n- Educador y mentor regional en Medio Oriente.\n- Líder que empodera comunidades en contextos de conflicto.\n- Promotor del liderazgo reconciliador y educativo.\n- Reconocido por su trabajo de transformación cultural.\n- Figura internacional en resiliencia, fe y desarrollo humano.",
    img: "/speakers/khalil-halaseh.webp",
    imgBody: "/speakers/khalil_halaseh_body.webp",
  },
];

export default function Speakers() {
  const [activeSpeaker, setActiveSpeaker] = useState<Speaker | null>();
  const [modalState, setModalState] = useState(false);
  const [errorImages, setErrorImages] = useState<boolean[]>(
    Array(speakers.length).fill(false)
  );

  const closeModal = () => {
    setModalState(false);
    setActiveSpeaker(null);
  };

  const OnActiveSpeaker = (speaker?: Speaker) => {
    setModalState(true);
    setActiveSpeaker(speaker);
  };

  const handleImageError = (index: number) => {
    setErrorImages((prev) => {
      const updated = [...prev];
      updated[index] = true;
      return updated;
    });
  };

  return (
    <section
      id="oradores"
      className="relative bg-transparent py-5 px-4 lg:px-8 lg:py-20 overflow-hidden scroll-mt-2"
    >
      <ModalSpeaker
        isOpen={modalState}
        onClose={closeModal}
        activeSpeaker={activeSpeaker}
      />
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl text-white sm:text-5xl font-bold mb-4 font-poppins">
            Oradores de <span className="text-[#009cde]">Clase Mundial</span>
          </h2>
          <p className="text-xl text-white max-w-3xl mx-auto font-poppins">
            Voces que transforman industrias, culturas y generaciones. Líderes
            que no solo hablan de cambio, lo provocan.
          </p>
        </div>
        <div className="relative lg:w-[800px] lg:h-[800px] w-full mx-auto flex flex-row items-center justify-center align-middle text-center">
          <SpeakerPhotoFull
            speakers={speakers}
            setActiveSpeaker={OnActiveSpeaker}
          />
        </div>
        <div className="flex flex-row flex-wrap items-center justify-center transition-transform duration-700 ease-in-out h-full mt-5">
          {speakers.map((speaker, index) => (
            <div
              key={index}
              onClick={() => {
                OnActiveSpeaker(speaker);
              }}
              className="relative bg-transparent w-1/3 lg:w-1/5 h-full z-10 flex flex-col items-center cursor-pointer"
            >
              {!errorImages[index] ? (
                <Image
                  src={speaker.img}
                  alt={speaker.name}
                  width={600}
                  height={600}
                  className="object-cover w-full h-full"
                  onError={() => handleImageError(index)}
                  unoptimized
                />
              ) : (
                <Users size={80} className="text-[#009cde]/30" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
