export default function HomePage() {
  return (
    <section className="min-h-[60vh] flex flex-col items-center justify-center text-center">
      <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">
        Welcome to SimpleSite
      </h1>
      <p className="mt-4 text-lg text-gray-700 max-w-2xl">
        A small, modern and colorful starter website built with Next.js + TypeScript + Tailwind.
      </p>

      <div className="mt-8 flex gap-4">
        <a href="/about" className="px-5 py-3 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 text-white font-medium shadow-md hover:scale-105 transition">
          Learn More
        </a>
        <a href="/contact" className="px-5 py-3 rounded-full bg-white border border-gray-200 text-gray-800 shadow-sm hover:shadow-md transition">
          Contact Us
        </a>
      </div>

      <div className="mt-12 grid sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-4xl">
        <div className="card">
          <h3 className="text-xl font-semibold mb-2">Simple</h3>
          <p className="text-gray-600">Clean structure — easy to maintain.</p>
        </div>
        <div className="card">
          <h3 className="text-xl font-semibold mb-2">Colorful</h3>
          <p className="text-gray-600">Pleasant gradients and subtle shadows.</p>
        </div>
        <div className="card">
          <h3 className="text-xl font-semibold mb-2">Fast</h3>
          <p className="text-gray-600">Optimized for modern browsers and devices.</p>
        </div>
      </div>
    </section>
  );
}
