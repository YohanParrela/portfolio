import { CapabilitiesSection } from './components/sections/CapabilitiesSection';
import { ContactSection } from './components/sections/ContactSection';
import { Hero } from './components/sections/Hero';
import { Navbar } from './components/sections/Navbar';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { StackSection } from './components/sections/StackSection';
import { CustomCursor } from './components/ui/CustomCursor';
import { SoundController } from './components/ui/SoundController';

export function App() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <CustomCursor />
      <SoundController />
      <Navbar />
      <main>
        <Hero />
        <ProjectsSection />
        <CapabilitiesSection />
        <StackSection />
        <ContactSection />
      </main>
    </div>
  );
}

export default App;
