import { ChevronLeft, ChevronRight, Users } from "lucide-react";
import Image from "next/image";
import { Speaker } from "../types/speaker";
import { useEffect, useRef, useState } from "react";

interface Props {
  speakers: Speaker[];
  setActiveSpeaker: (activeSpeaker: Speaker) => void;
}

export default function SpeakerPhotoFull({
  speakers,
  setActiveSpeaker,
}: Props) {
  const [currentPhoto, setCurrentPhoto] = useState<number>(0);
  const [errorSingleImage, setErrorSingleImage] = useState(false);
  const [fade, setFade] = useState(true);

  const intervalRef = useRef<number | null>(null);

  const startInterval = () => {
    stopInterval();
    intervalRef.current = window.setInterval(() => {
      if (currentPhoto === speakers.length - 1) {
        setCurrentPhoto(0);
      } else {
        const indexPhoto = currentPhoto + 1;
        //setCurrentPhoto(indexPhoto);
        changeSlide(indexPhoto);
      }
    }, 3000);
  };

  const stopInterval = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const changeSlide = (index: number) => {
    setFade(false);
    setTimeout(() => {
      setCurrentPhoto(index);
      setFade(true);
      setErrorSingleImage(false);
    }, 300);
  };

  const nextSlide = (): void => {
    setErrorSingleImage(false);
    if (currentPhoto === speakers.length - 1) {
      setCurrentPhoto(0);
    } else {
      const indexPhoto = currentPhoto + 1;
      setCurrentPhoto(indexPhoto);
      changeSlide(indexPhoto);
    }
    //setCurrentPhoto((prev) => (prev + 1) % speakers.length);
    startInterval();
  };

  const prevSlide = (): void => {
    setErrorSingleImage(false);
    if (currentPhoto === speakers.length - 1) {
      setCurrentPhoto(0);
    } else {
      const indexPhoto = currentPhoto - 1;
      setCurrentPhoto(indexPhoto);
      changeSlide(indexPhoto);
    }
    //setCurrentPhoto((prev) => (prev - 1 + speakers.length) % speakers.length);
    startInterval();
  };

  useEffect(() => {
    startInterval();
    return () => stopInterval();
  }, [currentPhoto]);

  return (
    <>
      <p className="absolute w-full lg:min-h-[70px] -top-5 lg:left-7 xl:left-1/2 xl:-translate-x-1/2 lg:top-25 text-white text-2xl z-30 font-poppins font-extrabold">
        {speakers[currentPhoto]?.org}
      </p>
      <div className="relative w-[90%] lg:w-1/2 mb-10 flex flex-col items-center mt-5 lg:mt-0">
        {speakers && (
          <div
            className={`lg:max-w-[320px] lg:max-h-[560px] transition-opacity duration-300 ${
              fade ? "opacity-100" : "opacity-0"
            }`}
          >
            {!errorSingleImage ? (
              <Image
                src={speakers[currentPhoto].imgBody}
                alt={speakers[currentPhoto].name}
                width={320}
                height={560}
                onError={() => setErrorSingleImage(true)}
                unoptimized
                onClick={() => setActiveSpeaker(speakers[currentPhoto])}
              />
            ) : (
              <Users
                size={80}
                className="text-white w-[300px] h-[300px] text-center"
              />
            )}
            <h2 className="min-h-[75px] flex flex-col justify-center text-white text-3xl lg:text-4xl font-poppins font-bold mb-3 mt-3">
              {speakers[currentPhoto].name}
            </h2>
            <p className="min-h-[55px] flex flex-col justify-start text-white font-poppins font-semibold">
              {speakers[currentPhoto].title}
            </p>
          </div>
        )}
      </div>
      <div className="absolute flex flex-row gap-4 items-center w-3/4 top-1/2 left-1/2 -translate-x-1/2">
        <button
          onClick={prevSlide}
          className="absolute -left-10 lg:left-0 text-[#009cde] hover:-translate-x-1 transition-transform duration-200 xl:text-3xl cursor-pointer"
          aria-label="Anterior"
        >
          <ChevronLeft size={40} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute -right-10 lg:right-0 text-[#009cde] hover:translate-x-1 transition-transform duration-200 xl:text-3xl cursor-pointer"
          aria-label="Siguiente"
        >
          <ChevronRight size={40} />
        </button>
      </div>
    </>
  );
}
