import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Philosophy from '../components/Philosophy';
import DailyRhythm from '../components/DailyRhythm';
import Enrollment from '../components/Enrollment';
import About from '../components/About';
import TrustBar from '../components/TrustBar';
import MeetTheAnimals from '../components/MeetTheAnimals';
import MeetSasha from '../components/MeetSasha';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <TrustBar />
      <Philosophy />
      <DailyRhythm />
      <About />
      <MeetTheAnimals />
      <MeetSasha />
      <Enrollment />
      <FAQ />
      <Footer />
    </div>
  );
}