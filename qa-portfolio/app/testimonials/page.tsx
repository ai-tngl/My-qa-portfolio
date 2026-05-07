import TestimonialSlider from "@/components/TestimonialSlider";

export default function Testimonials() {
  return (
    <section className="py-20 bg-gray-100 dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-800 dark:text-gray-200 mb-10">
          Testimonials
        </h2>
        <TestimonialSlider />
      </div>
    </section>
  );
}