import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  LogIn,
} from "lucide-react";
import Logo from "../assets/logo.png"; // Ensure you have a logo image in your assets
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeMobileDropdown, setActiveMobileDropdown] = useState<string | null>(null);

  const toggleDropdown = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  const toggleMobileDropdown = (name: string) => {
    setActiveMobileDropdown(activeMobileDropdown === name ? null : name);
  };

  return (
    <nav className="bg-white text-gray-700 shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-1 flex justify-between items-center">
        {/* Logo */}
        <img
            src={Logo}
            alt="Students learning online"
            className="w-16 h-auto rounded-xlobject-cover"
          />

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          <Link to="/" className="hover:text-blue-600 flex items-center gap-1">
            Find Tutors
          </Link>

          {/* Learn Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("learn")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className="flex items-center gap-1 hover:text-blue-600">
              Learn <ChevronDown size={16} />
            </button>

            {activeDropdown === "learn" && (
              <div className="absolute top-full left-0 mt-2 bg-white border rounded-lg shadow-lg w-48 py-2">
                <Link to="/learn/math" className="block px-4 py-2 hover:bg-gray-100">
                  Math
                </Link>
                <Link to="/learn/science" className="block px-4 py-2 hover:bg-gray-100">
                  Science
                </Link>
                <Link to="/learn/languages" className="block px-4 py-2 hover:bg-gray-100">
                  Languages
                </Link>
              </div>
            )}
          </div>

          {/* Programs Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("programs")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className="flex items-center gap-1 hover:text-blue-600">
              Programs <ChevronDown size={16} />
            </button>

            {activeDropdown === "programs" && (
              <div className="absolute top-full left-0 mt-2 bg-white border rounded-lg shadow-lg w-48 py-2">
                <Link to="/programs/scholarship" className="block px-4 py-2 hover:bg-gray-100">
                  Scholarship
                </Link>
                <Link to="/programs/workshops" className="block px-4 py-2 hover:bg-gray-100">
                  Workshops
                </Link>
              </div>
            )}
          </div>

          {/* Get Involved Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("involved")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className="flex items-center gap-1 hover:text-blue-600">
              Get Involved <ChevronDown size={16} />
            </button>

            {activeDropdown === "involved" && (
              <div className="absolute top-full left-0 mt-2 bg-white border rounded-lg shadow-lg w-48 py-2">
                <Link to="/volunteer" className="block px-4 py-2 hover:bg-gray-100">
                  Volunteer
                </Link>
                <Link to="/partner" className="block px-4 py-2 hover:bg-gray-100">
                  Partner With Us
                </Link>
              </div>
            )}
          </div>

          {/* Support Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("support")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className="flex items-center gap-1 hover:text-blue-600">
              Support <ChevronDown size={16} />
            </button>

            {activeDropdown === "support" && (
              <div className="absolute top-full left-0 mt-2 bg-white border rounded-lg shadow-lg w-48 py-2">
                <Link to="/support/donate" className="block px-4 py-2 hover:bg-gray-100">
                  Donate
                </Link>
                <Link to="/support/contact" className="block px-4 py-2 hover:bg-gray-100">
                  Contact Us
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <button className="px-4 py-2 border rounded-lg hover:bg-gray-100">
            Login
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Sign Up
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden focus:outline-none"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-inner">
          <div className="flex flex-col px-6 py-4 space-y-4">

            {/* Find Tutors */}
            <Link to="/" className="hover:text-blue-600" onClick={() => setMenuOpen(false)}>
              Find Tutors
            </Link>

            {/* Reusable Mobile Dropdowns */}
            {[
              { name: "Learn", key: "learn", links: [
                { to: "/learn/math", label: "Math" },
                { to: "/learn/science", label: "Science" },
                { to: "/learn/languages", label: "Languages" }
              ]},
              { name: "Programs", key: "programs", links: [
                { to: "/programs/scholarship", label: "Scholarship" },
                { to: "/programs/workshops", label: "Workshops" }
              ]},
              { name: "Get Involved", key: "involved", links: [
                { to: "/volunteer", label: "Volunteer" },
                { to: "/partner", label: "Partner With Us" }
              ]},
              { name: "Support", key: "support", links: [
                { to: "/support/donate", label: "Donate" },
                { to: "/support/contact", label: "Contact Us" }
              ]}
            ].map(section => (
              <div key={section.key}>
                <button
                  onClick={() => toggleMobileDropdown(section.key)}
                  className="flex items-center justify-between w-full hover:text-blue-600"
                >
                  <span>{section.name}</span>
                  <ChevronDown
                    size={18}
                    className={`transition-transform duration-300 ${
                      activeMobileDropdown === section.key ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {activeMobileDropdown === section.key && (
                  <div className="mt-2 ml-6 flex flex-col space-y-2 text-sm">
                    {section.links.map(link => (
                      <Link
                        key={link.to}
                        to={link.to}
                        className="hover:text-blue-600"
                        onClick={() => setMenuOpen(false)}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Auth Buttons */}
            <div className="flex flex-col gap-2 pt-3 border-t border-gray-200">
              <button className="w-full px-4 py-2 border rounded-lg hover:bg-gray-100">
                Login
              </button>
              <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Sign Up
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
