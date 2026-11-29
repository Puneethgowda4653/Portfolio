import { StampRails } from './components/StampRails';
import { Navbar } from './components/Navbar';
import { HeroNotebook } from './components/HeroNotebook';
import { PrinciplesScrollDeck } from './components/PrinciplesScrollDeck';
import { CuttingMatProjects } from './components/CuttingMatProjects';
import { FolderExperienceSkills } from './components/FolderExperienceSkills';
import { BlogSection } from './components/BlogSection';
import { ChecklistFooter } from './components/ChecklistFooter';
import { PortfolioAssistant } from './components/PortfolioAssistant';

export function App() {
  return (
    <div className="relative min-h-screen bg-[#212121] text-[#f2e3cf] antialiased selection:bg-[#e35342] selection:text-[#fffbf5]">
      <StampRails />
      <Navbar />
      <main>
        <HeroNotebook />
        <PrinciplesScrollDeck />
        <CuttingMatProjects />
        <FolderExperienceSkills />
        <BlogSection />
      </main>
      <ChecklistFooter />
      <PortfolioAssistant />
    </div>
  );
}

export default App;
