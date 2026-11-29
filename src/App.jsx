import AmbientWireframes from './components/AmbientWireframes';
import CustomCursor from './components/CustomCursor';
import ValenteHero from './components/ValenteHero';
import PortfolioSections from './components/PortfolioSections';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#050505] text-[#EAE6DF]">
      <CustomCursor />
      <AmbientWireframes />
      <ValenteHero />
      <PortfolioSections />
    </div>
  );
}
