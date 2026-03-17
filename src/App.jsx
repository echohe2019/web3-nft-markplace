import Header from "./components/Header";
import Hero from "./components/Hero";
import Artworks from "./components/Artworks";
import Transactions from "./components/Transactions";
import Footer from "./components/Footer";
import CreateNft from "./components/CreateNFT";
import ShowNft from "./components/ShowNFT";
import UpdateNFT from "./components/UpdateNFT";
import Loading from "./components/Loading";
import Alert from "./components/Alert";
import { useEffect } from "react";
import { isWalletConnected, getAllNFTs } from "./Blockchain.service";

const App = () => {
  useEffect(async () => {
    await isWalletConnected();
    await getAllNFTs();
  }, []);
  return (
    <div className="min-h-screen">
      <div className="gradient-bg-hero">
        <Header />
        <Hero />
      </div>
      <Artworks />
      <Transactions />
      <Footer />
      <CreateNft />
      <ShowNft />
      <UpdateNFT />
      <Loading />
      <Alert />
    </div>
  );
};

export default App;
