export default function ProjectCard({ project }: { project: any }) {
	return (
		<div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg shadow-md">
			<h3 className="text-xl font-semibold text-gray-900 dark:text-gray-50 mb-2">
				{project.title}
			</h3>
			<p className="text-gray-600 dark:text-gray-400 mb-4">
				{project.description}
			</p>
			<p className="text-sm text-gray-500 dark:text-gray-300">
				<strong>Role:</strong> {project.role}
			</p>
			<p className="text-sm text-gray-500 dark:text-gray-300">
				<strong>Tools:</strong> {project.tools.join(', ')}
			</p>
			<p className="text-sm text-gray-500 dark:text-gray-300">
				<strong>Contributions:</strong> {project.contributions}
			</p>
		</div>
	);
}
