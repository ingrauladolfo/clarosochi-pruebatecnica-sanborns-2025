import { type FC } from "react";
import claroSportsData from "../../assets/data/claroSportsData";
import type { ClaroSportsProps, LinkItem } from "../../common/interfaces/pages";

const ClaroSports: FC<ClaroSportsProps> = ({ onLinkSelect, deselectLink, selectedLink }) => {
    const handleLinkSelect = (link: LinkItem) => {
        if (selectedLink === link.url) { deselectLink(); } else { onLinkSelect(link.url); }
    };

    return (
        <section className="bg-[#232323]">
            <div className="py-8 px-4 mx-auto max-w-screen-xl text-center lg:py-16 lg:px-6">
                <div className="mx-auto mb-8 max-w-screen-sm lg:mb-16">
                    <h2 className="mb-4 text-4xl tracking-tight font-extrabold text-white">
                        CLARO SPORTS EN SOCHI 2024
                    </h2>
                </div>
                <div className="flex justify-center">
                    <div className="grid gap-8 lg:gap-16 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                        {claroSportsData.map((link: LinkItem, index: number) => (
                            <div
                                key={index}
                                className={`text-center text-gray-400 cursor-pointer rounded-lg p-4 transition duration-200 ${link.url === selectedLink ? "bg-gray-800" : "hover:bg-gray-700"
                                    }`}
                                onClick={() => handleLinkSelect(link)}
                            >
                                <img
                                    className="mx-auto mb-4 w-36 h-36 rounded-full object-cover"
                                    src={link.image}
                                    alt={`Avatar de ${link.name}`}
                                />
                                <h3 className="mb-1 text-2xl font-bold tracking-tight text-white">
                                    {link.name}
                                </h3>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ClaroSports;
