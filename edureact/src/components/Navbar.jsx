import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-5 border-b">
      <h1 className="text-2xl font-bold">
        Edu<span className="text-orange-500">React</span>
      </h1>

      <div className="flex gap-6">
        <Link to="/">Home</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <button className="bg-black text-white px-4 py-2 rounded-lg">
        Get Started
      </button>
    </nav>
  );
}

export default Navbar;