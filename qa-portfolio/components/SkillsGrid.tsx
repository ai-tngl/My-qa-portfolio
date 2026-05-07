import React from 'react';

const skills = [
  { name: 'Manual Testing', level: 'Expert' },
  { name: 'Automation Testing', level: 'Intermediate' },
  { name: 'API Testing', level: 'Intermediate' },
  { name: 'Performance Testing', level: 'Intermediate' },
  { name: 'Test Case Design', level: 'Expert' },
  { name: 'Bug Tracking', level: 'Expert' },
  { name: 'Agile Methodologies', level: 'Expert' },
  { name: 'SQL', level: 'Intermediate' },
];

const SkillsGrid = () => {
  return (
    <section className="py-10 bg-gray-100 dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-semibold text-center mb-8 text-gray-800 dark:text-gray-200">Skills</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <div key={skill.name} className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md transition-transform transform hover:scale-105">
              <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">{skill.name}</h3>
              <p className="text-gray-600 dark:text-gray-400">{skill.level}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsGrid;