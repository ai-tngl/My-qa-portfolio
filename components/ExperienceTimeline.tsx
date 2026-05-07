export default function ExperienceTimeline() {
	const experiences = [
		{
			title: 'QA Intern',
			company: 'Tech Solutions Inc.',
			duration: 'Jan 2025 - Dec 2025',
			description:
				'Performed manual testing, wrote test cases, and reported bugs using Jira.',
		},
		{
			title: 'Sales Associate',
			company: 'Retail Co.',
			duration: 'Jun 2023 - Dec 2024',
			description:
				'Developed attention to detail and workflow discipline while managing inventory and customer interactions.',
		},
	];

	return (
		<section className="py-16 px-4 sm:px-8 bg-gray-50 dark:bg-gray-900">
			<div className="container mx-auto">
				<h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-6">
					Experience
				</h2>
				<div className="space-y-8">
					{experiences.map((exp, index) => (
						<div key={index} className="border-l-4 border-blue-500 pl-4">
							<h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
								{exp.title}{' '}
								<span className="text-sm text-gray-500">at {exp.company}</span>
							</h3>
							<p className="text-sm text-gray-500 dark:text-gray-400">
								{exp.duration}
							</p>
							<p className="text-gray-600 dark:text-gray-400">
								{exp.description}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
