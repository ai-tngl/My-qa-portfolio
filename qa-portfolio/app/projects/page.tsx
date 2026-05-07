import ProjectCard from "@/components/ProjectCard";

const projects = [
  {
    title: "Project One",
    description: "A brief description of Project One, highlighting its purpose and features.",
    role: "QA Engineer",
    tools: ["Selenium", "Jira", "Postman"],
    contributions: "Conducted thorough testing and reported bugs, ensuring high-quality deliverables.",
  },
  {
    title: "Project Two",
    description: "A brief description of Project Two, showcasing its functionalities and impact.",
    role: "QA Tester",
    tools: ["Cypress", "TestRail", "Git"],
    contributions: "Developed test cases and executed automated tests to enhance product reliability.",
  },
  {
    title: "Project Three",
    description: "A brief description of Project Three, focusing on its objectives and outcomes.",
    role: "Quality Assurance Intern",
    tools: ["Jest", "Slack", "Trello"],
    contributions: "Assisted in manual testing and collaborated with developers to resolve issues.",
  },
];

export default function Projects() {
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-gray-100">
      <h2 className="text-4xl font-bold mb-6">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
            role={project.role}
            tools={project.tools}
            contributions={project.contributions}
          />
        ))}
      </div>
    </div>
  );
}