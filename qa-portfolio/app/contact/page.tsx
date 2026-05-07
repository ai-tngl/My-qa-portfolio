import ContactForm from "@/components/ContactForm";

export default function Contact() {
  return (
    <div className="flex flex-col items-center justify-center bg-zinc-50 dark:bg-black py-20">
      <h2 className="text-4xl font-bold text-black dark:text-zinc-50 mb-8">Contact Me</h2>
      <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-4">
        I'm always open to discussing new opportunities or collaborations. Feel free to reach out!
      </p>
      <div className="w-full max-w-md">
        <ContactForm />
      </div>
      <div className="mt-8 text-center">
        <h3 className="text-lg font-semibold text-black dark:text-zinc-50">Connect with me:</h3>
        <div className="flex justify-center space-x-4 mt-2">
          <a href="mailto:your-email@example.com" className="text-blue-500 hover:underline">Email</a>
          <a href="https://github.com/your-github" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">GitHub</a>
          <a href="https://linkedin.com/in/your-linkedin" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">LinkedIn</a>
        </div>
      </div>
    </div>
  );
}