import React from 'react';

const HeroSection = () => {
  return (
    <section className="flex flex-col items-center justify-center h-screen bg-gradient-to-r from-blue-500 to-teal-500 text-white text-center">
      <h1 className="text-5xl font-bold mb-4">Hello, I'm [Your Name]</h1>
      <p className="text-xl mb-8">A passionate Quality Assurance Engineer dedicated to ensuring the highest quality in software development.</p>
      <div className="flex space-x-4">
        <a href="#projects" className="bg-white text-blue-500 px-6 py-3 rounded-full font-semibold transition duration-300 hover:bg-gray-200">
          View Projects
        </a>
        <a href="#contact" className="bg-transparent border-2 border-white px-6 py-3 rounded-full font-semibold transition duration-300 hover:bg-white hover:text-blue-500">
          Contact Me
        </a>
      </div>
    </section>
  );
};

export default HeroSection;