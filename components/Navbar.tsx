export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-6">
      <h1 className="font-bold text-xl">AI Ready School</h1>

      <div className="hidden md:flex gap-6 items-center">
        <a>Products</a>
        <a>Solutions</a>
        <a>Pricing</a>
        <a>About</a>

        <button className="bg-black text-white px-4 py-2 rounded">
          Book Demo
        </button>
      </div>
    </nav>
  );
}