export default function ContactPage() {
  return (
    <section className="py-16">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-purple-700 mb-6">Contact Us</h2>

        <form className="card space-y-4">
          <input className="w-full p-3 rounded-lg border border-gray-200" placeholder="Your name" />
          <input className="w-full p-3 rounded-lg border border-gray-200" placeholder="Your email" />
          <textarea className="w-full p-3 rounded-lg border border-gray-200" rows={5} placeholder="Message"></textarea>
          <button type="submit" className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-500 text-white font-medium">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
