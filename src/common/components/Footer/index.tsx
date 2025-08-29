import { useState, useEffect } from "react";
import socialLinks from "../../../assets/data/socialLinks";
import Privacy from "../Privacy";
import { FaX } from "react-icons/fa6";

const Footer = () => {
    const [showPrivacyModal, setShowPrivacyModal] = useState(false);

    const togglePrivacyModal = () => {
        setShowPrivacyModal((prev) => !prev);
    };

    // Bloquear scroll del body cuando modal está abierto
    useEffect(() => {
        if (showPrivacyModal) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        // Limpiar al desmontar
        return () => {
            document.body.style.overflow = "";
        };
    }, [showPrivacyModal]);

    // Número ficticio para propósitos de ejemplo con formato mexicano
    const contactoNumero = "+52 1 55 1234 5678";

    // Función para abrir WhatsApp
    const openWhatsApp = () => {
        window.open(`https://wa.me/${contactoNumero.replace(/\s/g, "")}`, "_blank");
    };

    return (
        <footer className="bg-black text-white py-6">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 justify-between items-center">
                <div className="flex space-x-2 justify-center">
                    <button onClick={togglePrivacyModal} className="hover:underline cursor-pointer">
                        Aviso de privacidad
                    </button>
                    <span>/</span>
                    <a onClick={openWhatsApp} className="hover:underline cursor-pointer">
                        Contacto
                    </a>
                </div>
                <div className="flex justify-center mt-4 md:mt-0">
                    <img src="/img/logo-sochi-color.webp" alt="Logo" className="h-10" />
                </div>
                <div className="flex space-x-4 justify-center mt-4 md:mt-0">
                    {socialLinks.map(({ link, colorClass, imgLink, imgAlt }, index) => (
                        <a
                            key={index}
                            href={link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`border border-full ${colorClass}`}
                        >
                            <img src={imgLink} alt={imgAlt} className="h-6" />
                        </a>
                    ))}
                </div>
            </div>

            {/* Modal Privacy */}
            {showPrivacyModal && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-white"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="privacy-title"
                    onClick={togglePrivacyModal} // Cerrar modal si clic fuera del contenido
                >
                    <div
                        className="bg-white bg-opacity-90  rounded-md w-full max-w-none max-h-[80vh] overflow-y-auto p-6 relative"
                        onClick={(e) => e.stopPropagation()} // Prevenir cierre al hacer clic dentro del modal
                    >
                        <button
                            onClick={togglePrivacyModal}
                            aria-label="Cerrar modal"
                            className="absolute top-4 right-4 text-[#1e1e1e] hover:text-[#1e1e1e] text-2xl font-bold cursor-pointer"
                        >
                            <FaX />
                        </button>
                        <h2
                            id="privacy-title"
                            className="text-3xl font-extrabold text-center mb-6 text-[#1e1e1e]"
                        >
                            Aviso de privacidad
                        </h2>
                        <Privacy />
                    </div>
                </div>
            )}
        </footer>
    );
};

export default Footer;
