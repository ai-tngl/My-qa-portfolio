import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-10 bg-white shadow-md dark:bg-black">
      <div className="container mx-auto flex justify-between items-center p-4">
        <div className="text-xl font-bold text-black dark:text-white">
          QA Portfolio
        </div>
        <ul className="flex space-x-4">
          <li>
            <Link href="/" className="text-gray-700 dark:text-gray-300 hover:text-blue-500">
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" className="text-gray-700 dark:text-gray-300 hover:text-blue-500">
              About
            </Link>
          </li>
          <li>
            <Link href="/skills" className="text-gray-700 dark:text-gray-300 hover:text-blue-500">
              Skills
            </Link>
          </li>
          <li>
            <Link href="/projects" className="text-gray-700 dark:text-gray-300 hover:text-blue-500">
              Projects
            </Link>
          </li>
          <li>
            <Link href="/experience" className="text-gray-700 dark:text-gray-300 hover:text-blue-500">
              Experience
            </Link>
          </li>
          <li>
            <Link href="/testimonials" className="text-gray-700 dark:text-gray-300 hover:text-blue-500">
              Testimonials
            </Link>
          </li>
          <li>
            <Link href="/contact" className="text-gray-700 dark:text-gray-300 hover:text-blue-500">
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;