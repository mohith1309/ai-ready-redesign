export default function Hero() {
  return (
    <section className="text-center py-24 px-6 max-w-4xl mx-auto">
      <h1 className="text-4xl md:text-5xl font-bold mb-4">
        AI for Schools, Built for Real Classrooms
      </h1>

      <p className="text-gray-600 mb-6">
        Help students learn better and teachers teach smarter with AI-powered tools.
      </p>

      <div className="flex justify-center gap-4">
        <button className="bg-black text-white px-6 py-2 rounded">
          Book Demo
        </button>

        <button className="border px-6 py-2 rounded">
          Explore Products
        </button>
      </div>
    </section>
  );
}