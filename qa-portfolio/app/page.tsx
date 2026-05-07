import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import SkillsGrid from '../components/SkillsGrid';
import ExperienceTimeline from '../components/ExperienceTimeline';
import ProjectCard from '../components/ProjectCard';
import TestimonialSlider from '../components/TestimonialSlider';
import ContactForm from '../components/ContactForm';

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <AboutSection />
      <SkillsGrid />
      <ExperienceTimeline />
      <div className="py-10">
        <h2 className="text-2xl font-bold text-center">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ProjectCard />
          <ProjectCard />
          <ProjectCard />
        </div>
      </div>
      <TestimonialSlider />
      <ContactForm />
    </div>
  );
}