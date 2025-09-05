import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-indigo-600">MyWebsite</h1>

        {/* Nav Links */}
        <nav className="flex gap-6 text-gray-700 font-medium">
          <Link to="/about" className="hover:text-indigo-600">About</Link>
          <Link to="/pricing" className="hover:text-indigo-600">Pricing</Link>
          <Link to="/contact" className="hover:text-indigo-600">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
