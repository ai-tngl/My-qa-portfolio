import Link from 'next/link';

export default function Navbar() {
	return (
		<nav className="sticky top-0 z-50 bg-white dark:bg-gray-900 shadow-md">
			<div className="container mx-auto flex items-center justify-between px-4 py-3">
				<Link
					href="/"
					className="text-xl font-bold text-gray-900 dark:text-gray-50"
				>
					Ailyn May Tongol
				</Link>
				<div className="flex space-x-4">
					<Link href="/about" className="hover:text-blue-500">
						About
					</Link>
					<Link href="/projects" className="hover:text-blue-500">
						Projects
					</Link>
					<Link href="/contact" className="hover:text-blue-500">
						Contact
					</Link>
				</div>
			</div>
		</nav>
	);
}
