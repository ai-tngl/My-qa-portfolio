import React from 'react';

const AboutSection = () => {
  return (
    <section className="py-20 bg-gray-100 dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-8 text-gray-800 dark:text-gray-200">About Me</h2>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
          I am a dedicated Quality Assurance Engineer with a passion for ensuring the highest quality in software products. With a strong background in QA testing, I possess a keen eye for detail and a commitment to delivering exceptional results.
        </p>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
          My experience includes working with various testing methodologies, tools, and frameworks, allowing me to effectively identify and resolve issues throughout the software development lifecycle. I thrive in collaborative environments and am always eager to learn and adapt to new challenges.
        </p>
        <p className="text-lg text-gray-700 dark:text-gray-300">
          In addition to my technical skills, I bring strong analytical thinking and problem-solving abilities, which enable me to contribute positively to any team. I am excited to leverage my expertise to help create high-quality software solutions.
        </p>
      </div>
    </section>
  );
};

export default AboutSection;