import React from 'react';

const AboutPage = () => {
  return (
    <section className="flex flex-col items-center justify-center p-8 bg-white dark:bg-black">
      <h2 className="text-4xl font-bold text-black dark:text-zinc-50 mb-4">About Me</h2>
      <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl text-center">
        I am a dedicated Quality Assurance Engineer with a passion for ensuring the highest quality in software products. 
        With extensive experience in QA testing, I possess strong analytical skills and a keen eye for detail. 
        My background includes working with various testing methodologies and tools, allowing me to effectively identify and resolve issues before they reach production.
      </p>
      <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl text-center mt-4">
        I thrive in collaborative environments and am committed to continuous improvement, both personally and within my team. 
        My soft skills, including effective communication and problem-solving, enable me to work closely with developers and stakeholders to deliver exceptional results.
      </p>
    </section>
  );
};

export default AboutPage;