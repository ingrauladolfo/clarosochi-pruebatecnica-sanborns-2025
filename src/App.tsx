import { useState, type FC } from "react";
import ClaroSports from "./pages/ClaroSports";
import { Banner, Footer, Navbar } from "./common/components";
const App: FC = () => {
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [selectedLink, setSelectedLink] = useState<string | null>(null);

  const handleLinkSelect = (url: string) => {
    setVideoUrl(url);
    setSelectedLink(url);
  };

  const deselectLink = () => {
    setVideoUrl(null);
    setSelectedLink(null);
  };

  return (
    <>
      <Navbar />
      <Banner videoUrl={videoUrl} deselectLink={deselectLink} />
      <ClaroSports onLinkSelect={handleLinkSelect} deselectLink={deselectLink} selectedLink={selectedLink} />
      <Footer />
    </>
  );
};

export default App;
