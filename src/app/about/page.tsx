export default function AboutPage() {
  return (
    <section className="py-16">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-purple-700 mb-4">About This Site</h2>
        <p className="text-gray-700 mb-6">
          This is a simple template to start a modern website. It uses Next.js (app router), TypeScript and Tailwind CSS.
          No extra packages — just clean, readable code.
        </p>

        <div className="card">
          <h3 className="text-xl font-semibold mb-2">Why this template?</h3>
          <ul className="text-left list-disc list-inside text-gray-600">
            <li>Easy to extend</li>
            <li>Responsive by default</li>
            <li>Great starting point for small projects</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
