import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    id: 1,
    text: "Quality assurance is not just a job; it's a mindset. I strive for excellence in every project.",
    author: "John Doe, QA Engineer"
  },
  {
    id: 2,
    text: "Attention to detail is crucial in QA. I ensure that every aspect of the product meets the highest standards.",
    author: "Jane Smith, Senior QA Analyst"
  },
  {
    id: 3,
    text: "Effective communication and collaboration are key to successful testing. I work closely with developers to deliver quality products.",
    author: "Alice Johnson, QA Lead"
  }
];

const TestimonialSlider = () => {
  return (
    <div className="relative overflow-hidden">
      <motion.div
        className="flex space-x-4"
        initial={{ x: 0 }}
        animate={{ x: '-100%' }}
        transition={{ duration: 10, ease: 'linear', repeat: Infinity }}
      >
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} className="flex-shrink-0 w-full max-w-md p-6 bg-white rounded-lg shadow-lg">
            <p className="text-lg italic text-gray-600">"{testimonial.text}"</p>
            <p className="mt-4 font-semibold text-gray-800">{testimonial.author}</p>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default TestimonialSlider;