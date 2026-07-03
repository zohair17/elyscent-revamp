import Header from "./components/Header";
import HeroBanner from "./components/HeroBanner";
import PremiumBundles from "./components/PremiumBundles";
import NewArrivals from "./components/NewArrivals";
import BestSellers from "./components/BestSellers";
import WomensSection from "./components/WomensSection";
import MensSection from "./components/MensSection";
import ShopBest from "./components/ShopBest";
import HowToPick from "./components/HowToPick";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="relative w-full">
      <Header />
      <HeroBanner />
      <PremiumBundles />
      <NewArrivals />
      <BestSellers />
      <WomensSection />
      <MensSection />
      <ShopBest />
      <HowToPick />
      <Footer />
    </main>
  );
}
