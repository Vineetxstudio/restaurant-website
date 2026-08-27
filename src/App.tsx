import { ReservationProvider } from "./hooks/useReservation";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { ScrollProgress } from "./components/ScrollProgress";
import { ReservationModal } from "./components/ReservationModal";
import { Hero } from "./sections/Hero";
import { Intro } from "./sections/Intro";
import { SignatureDishes } from "./sections/SignatureDishes";
import { Chef } from "./sections/Chef";
import { Experience } from "./sections/Experience";
import { MenuSection } from "./sections/MenuSection";
import { Gallery } from "./sections/Gallery";
import { Location } from "./sections/Location";

function App() {
  return (
    <ReservationProvider>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <SignatureDishes />
        <Chef />
        <Experience />
        <MenuSection />
        <Gallery />
        <Location />
      </main>
      <Footer />
      <ReservationModal />
    </ReservationProvider>
  );
}

export default App;
