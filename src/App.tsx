import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import ScrollProgressBar from './components/ScrollProgressBar';
import Navbar from './components/Navbar';
import SectionRail from './components/SectionRail';
import Hero from './components/Hero';
import ScrollStorySection from './components/ScrollStorySection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import AboutSection from './components/AboutSection';
import ContactFooter from './components/ContactFooter';
import ProjectModal from './components/ProjectModal';
import { ProjectItem } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#160406] text-[#F6F2EA]">
        <ScrollProgressBar />
        <Navbar />
        <SectionRail />
        <main>
          <Hero onSelectProject={setSelectedProject} />
          <ScrollStorySection onSelectProject={setSelectedProject} />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <SkillsSection onSelectProject={setSelectedProject} />
          <AboutSection />
        </main>
        <ContactFooter />
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onSelectProject={setSelectedProject}
        />
      </div>
    </MotionConfig>
  );
}
