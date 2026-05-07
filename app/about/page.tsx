import AboutSection from '../../components/AboutSection';
import SkillsGrid from '../../components/SkillsGrid';
import ExperienceTimeline from '../../components/ExperienceTimeline';
import TestimonialSlider from '../../components/TestimonialSlider';

export default function AboutPage() {
	return (
		<div>
			<AboutSection />
			<SkillsGrid />
			<ExperienceTimeline />
			<TestimonialSlider />
		</div>
	);
}
