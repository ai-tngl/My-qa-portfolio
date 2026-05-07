import React from 'react';

interface ProjectCardProps {
  title: string;
  description: string;
  role: string;
  tools: string[];
  contributions: string[];
}

const ProjectCard: React.FC<ProjectCardProps> = ({ title, description, role, tools, contributions }) => {
  return (
    <div className="max-w-sm rounded overflow-hidden shadow-lg transition-transform transform hover:scale-105">
      <div className="px-6 py-4">
        <div className="font-bold text-xl mb-2">{title}</div>
        <p className="text-gray-700 text-base mb-4">{description}</p>
        <p className="font-semibold">Role: {role}</p>
        <p className="font-semibold">Tools: {tools.join(', ')}</p>
        <p className="font-semibold">Key Contributions:</p>
        <ul className="list-disc list-inside">
          {contributions.map((contribution, index) => (
            <li key={index} className="text-gray-600">{contribution}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ProjectCard;