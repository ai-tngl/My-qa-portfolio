'use client';

import { motion } from 'framer-motion';

export default function HeroSection() {
	return (
		<section className="flex flex-col items-center justify-center text-center py-20">
			<motion.h1
				className="text-4xl font-bold text-gray-900 dark:text-gray-50"
				initial={{ opacity: 0, y: -20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.8 }}
			>
				Ailyn May Tongol
			</motion.h1>
			<motion.p
				className="mt-4 text-lg text-gray-600 dark:text-gray-400"
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.8, delay: 0.2 }}
			>
				Detail-oriented QA Engineer focused on delivering high-quality, reliable
				software through thorough testing and continuous improvement.
			</motion.p>
			<div className="mt-6 flex space-x-4">
				<motion.a
					href="/projects"
					className="px-6 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600"
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 0.4 }}
				>
					View Projects
				</motion.a>
				<motion.a
					href="/contact"
					className="px-6 py-2 border border-blue-500 text-blue-500 rounded-full hover:bg-blue-500 hover:text-white"
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 0.6 }}
				>
					Contact Me
				</motion.a>
			</div>
		</section>
	);
}
