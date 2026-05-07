import React from "react";
import SkillsGrid from "@/components/SkillsGrid";

const SkillsPage = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 bg-zinc-50 dark:bg-black">
      <h1 className="text-4xl font-bold text-black dark:text-zinc-50 mb-8">
        Skills
      </h1>
      <p className="max-w-md text-lg text-zinc-600 dark:text-zinc-400 text-center mb-12">
        As a Quality Assurance Engineer, I possess a diverse set of skills that ensure the highest quality in software development. Here are some of the key skills I bring to the table:
      </p>
      <SkillsGrid />
    </div>
  );
};

export default SkillsPage;