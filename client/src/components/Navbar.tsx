import  { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
    { label: "Admin", href: "#admin" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#e6e6e6] text-[#4d4d4d] shadow-md z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <a href="#home" className="text-2xl font-bold text-[#4d4d4d]">
          Manjeet Kumar
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="relative    transition-all duration-300 hover:text-[#272727] after:content-[''] after:absolute after:w-0 after:h-[2px] after:left-0 after:-bottom-1 after:bg-gray-700 after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-300"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <ul className="md:hidden bg-[#1e1e1e] shadow-md px-4 py-4  flex flex-col items-center ">
          {navItems.map((item) => (
            <li className="w-full h-full text-center hover:bg-[#3c3c3c] hover:text-[#3c3c3c] transition-all py-2" key={item.href}>
              <a
                href={item.href}
                className="block relative text-gray-300 transition-all duration-300 "
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
