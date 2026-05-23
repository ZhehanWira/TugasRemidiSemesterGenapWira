export default function Navbar() {
  return (
    <nav className="bg-white fixed top-0 left-0 w-full shadow-lg z-50">
      <div className="max-w-6xl mx-auto px-8 py-4 flex justify-between items-center">

        <h1 className="text-xl font-bold hover:text-black transition hover:scale-110">
          Wira.
        </h1>

        <div className="flex gap-6 text-blue-800">
          <a href="#about" className="hover:text-black transition hover:scale-110 ">
            About
          </a>

          <a href="#skills" className="hover:text-black transition hover:scale-110">
            Skills
          </a>

          <a href="#contact" className="hover:text-black transition hover:scale-110">
            Contact
          </a>
        </div>

      </div>
    </nav>
  );
}