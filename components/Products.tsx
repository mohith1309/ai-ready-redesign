const products = [
  { name: "Cypher", desc: "AI learning assistant for students" },
  { name: "Morpheus", desc: "AI teaching assistant" },
  { name: "Zion", desc: "AI productivity tools" },
  { name: "NEO", desc: "AI innovation lab" },
  { name: "Matrix", desc: "AI infrastructure" },
];

export default function Products() {
  return (
    <section className="py-16 px-6 text-center">
      <h2 className="text-2xl font-bold mb-10">Our Products</h2>

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {products.map((p, i) => (
          <div key={i} className="border p-6 rounded-lg shadow-sm">
            <h3 className="font-semibold text-lg">{p.name}</h3>
            <p className="text-gray-600 mt-2">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}