import React from "react";

const ExperienceTimeline = () => {
  const experiences = [
    {
      title: "Quality Assurance Engineer",
      company: "Tech Solutions Inc.",
      date: "Jan 2022 - Present",
      description: "Responsible for ensuring the quality of software products through rigorous testing and validation processes.",
    },
    {
      title: "QA Intern",
      company: "Innovatech",
      date: "Jun 2021 - Dec 2021",
      description: "Assisted in the testing of web applications and reported bugs to the development team.",
    },
    {
      title: "Freelance QA Tester",
      company: "Various Clients",
      date: "Jan 2021 - May 2021",
      description: "Conducted manual and automated testing for various projects, providing detailed feedback and reports.",
    },
  ];

  return (
    <section className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-10">Experience</h2>
        <div className="flex flex-col space-y-8">
          {experiences.map((experience, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md transition-transform transform hover:scale-105">
              <h3 className="text-2xl font-semibold">{experience.title}</h3>
              <h4 className="text-lg text-gray-600">{experience.company}</h4>
              <p className="text-sm text-gray-500">{experience.date}</p>
              <p className="mt-2 text-gray-700">{experience.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceTimeline;