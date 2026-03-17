import { useState, useEffect } from "react";
import logo from "../../assets/react.svg";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);


  const menuItems = [
    { name: "Home", path: "/" },
    { name: "Structure", path: "/structure" },
    { name: "Gallery", path: "/gallery" },
    { name: "Blog", path: "/blog" },
    { name: "About Us", path: "/about" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`bg-white sticky top-0 z-50 transition-all duration-300 ${scrolled ? "shadow-lg" : "shadow-none"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <img src={logo} alt="Expocito" className="h-8 w-auto" />
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-8 text-sm font-medium text-gray-700">
            {menuItems.map((item) => (
              <Link key={item.name} to={item.path} className="cursor-pointer hover:text-blue-600 hover:underline transition-colors">
                {item.name}
              </Link>
            ))}
          </ul>

          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center border-l border-gray-300 pl-6 h-6">
              <button className="text-sm font-semibold text-gray-800 hover:text-blue-600 transition">Log In</button>
            </div>

            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-md transition-colors">
              <svg className={`h-6 w-6 transition-transform ${isOpen ? "rotate-90" : "rotate-0"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 6h16M4 12h16m-7 6h7" />}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
        <ul className="px-4 pt-2 pb-6 space-y-2 bg-white border-t border-gray-100 shadow-inner">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setIsOpen(false)} 
              className="block px-3 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-md transition-all transform hover:translate-x-2"
            >
              {item.name}
            </Link>
          ))}
          <li className="px-3 py-3 mt-2">
            <button className="w-full py-2 text-center font-bold text-white bg-blue-600 rounded-lg">Log In</button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
