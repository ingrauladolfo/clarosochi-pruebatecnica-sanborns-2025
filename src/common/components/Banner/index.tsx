import { useState, useEffect, type FC } from "react";
import CounterTime from "../CounterTime";
import { FaX } from "react-icons/fa6";
import type { BannerProps } from "../../interfaces/components";
const Banner: FC<BannerProps> = ({ videoUrl, deselectLink }) => {
  const [showVideo, setShowVideo] = useState(false);
  useEffect(() => {    setShowVideo(Boolean(videoUrl));  }, [videoUrl]);
  const closeVideo = () => {
    setShowVideo(false);
    deselectLink();
  };

  return (
    <div className="relative w-full">
      {/* fondo */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url("/img/background.webp")',
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundAttachment: "fixed",
          zIndex: -100,
        }}
      >
        <div className="absolute inset-0 bg-black opacity-50" />
      </div>

      {/* contenido */}
      <div
        className={`relative z-10 w-full px-4 pt-12 pb-12 flex flex-col items-center justify-start text-white ${
          showVideo ? "min-h-[600px]" : "h-96"
        }`}
      >
        {/* título y contador */}
        <div className="text-center mb-6">
          <h1 className="text-4xl lg:text-6xl font-bold mb-4 uppercase">Faltan</h1>
          <CounterTime />
        </div>

        {/* video debajo del contador */}
        {showVideo && videoUrl && (
          <div className="w-full max-w-4xl mx-auto mt-6">
            <div
              className="relative rounded overflow-hidden shadow-lg"
              style={{ paddingTop: "56.25%" }}
            >
              <iframe
                title="claro-sports-video"
                src={`https://www.youtube.com/embed/${videoUrl}?rel=0&showinfo=0`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute top-0 left-0 w-full h-full"
              />
              <button
                onClick={closeVideo}
                className="cursor-pointer absolute top-2 right-2 z-20 w-9 h-9 flex items-center justify-center bg-black bg-opacity-60 rounded-full text-white text-lg"
                aria-label="Cerrar video"
              >
                <FaX />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Banner;
