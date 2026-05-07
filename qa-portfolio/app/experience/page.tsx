import React from 'react';
import ExperienceTimeline from '../../components/ExperienceTimeline';

const Experience = () => {
  return (
    <div className="flex flex-col items-center justify-center py-10 px-5 bg-zinc-50 dark:bg-black">
      <h2 className="text-4xl font-bold text-black dark:text-zinc-50 mb-6">Experience</h2>
      <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8 text-center">
        Here is a summary of my professional experience in Quality Assurance, showcasing my attention to detail and workflow discipline.
      </p>
      <ExperienceTimeline />
    </div>
  );
};

export default Experience;