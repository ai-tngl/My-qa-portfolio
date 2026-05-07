export default function SkillsGrid() {
	const skills = [
		{
			category: 'Testing',
			items: [
				'Manual Testing',
				'Regression Testing',
				'Functional Testing',
				'UI/UX Testing',
			],
		},
		{
			category: 'Tools',
			items: ['Jira', 'GitHub', 'Postman', 'Browser DevTools'],
		},
		{
			category: 'Other',
			items: [
				'Bug Reporting',
				'Test Case Writing',
				'API Testing',
				'Basic Frontend Knowledge',
			],
		},
	];

	return (
		<section className="py-16 px-4 sm:px-8">
			<div className="container mx-auto">
				<h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-6">
					Skills
				</h2>
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
					{skills.map((skill, index) => (
						<div
							key={index}
							className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg"
						>
							<h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
								{skill.category}
							</h3>
							<ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
								{skill.items.map((item, idx) => (
									<li key={idx}>{item}</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
