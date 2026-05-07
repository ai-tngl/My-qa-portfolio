import ProjectCard from '../../components/ProjectCard';
import projects from '../../data/projects.json';

export default function ProjectsPage() {
	return (
		<section className="py-16 px-4 sm:px-8">
			<div className="container mx-auto">
				<h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-6">
					Projects
				</h2>
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
					{projects.map((project, index) => (
						<ProjectCard key={index} project={project} />
					))}
				</div>
			</div>
		</section>
	);
}
