import { motion } from 'framer-motion';

export default function TestimonialSlider() {
	const testimonial =
		'I ensure quality is not just tested, but built into every step.';

	return (
		<section className="py-16 px-4 sm:px-8 bg-gray-100 dark:bg-gray-800">
			<div className="container mx-auto text-center">
				<motion.blockquote
					className="text-2xl italic font-semibold text-gray-900 dark:text-gray-50"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 1 }}
				>
					"{testimonial}"
				</motion.blockquote>
			</div>
		</section>
	);
}
