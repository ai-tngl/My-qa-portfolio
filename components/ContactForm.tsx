export default function ContactForm() {
	return (
		<section className="py-16 px-4 sm:px-8">
			<div className="container mx-auto">
				<h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-6">
					Contact Me
				</h2>
				<form className="space-y-4">
					<div>
						<label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
							Email
						</label>
						<input
							type="email"
							className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300"
							placeholder="your.email@example.com"
						/>
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
							Message
						</label>
						<textarea
							className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300"
							rows={4}
							placeholder="Your message..."
						></textarea>
					</div>
					<button
						type="submit"
						className="px-6 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600"
					>
						Send Message
					</button>
				</form>
			</div>
		</section>
	);
}
