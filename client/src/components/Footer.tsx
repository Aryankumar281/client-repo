import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#dbdbdb] py-8 px-4">
      <div className="max-w-4xl mx-auto rounded-xl  p-6 md:flex md:items-center md:justify-between">
        {/* Left: Name */}
        <a href="#home" className="text-lg font-bold text-gray-900 tracking-wide mb-4 md:mb-0">
          Manjeet Kumar
        </a>

        {/* Center: Nav */}
        <ul className="flex flex-wrap gap-5 text-gray-600 font-medium">
          <li>
            <a href="#home" className="hover:text-amber-600 transition">Home</a>
          </li>
          <li>
            <a href="#about" className="hover:text-amber-600 transition">About</a>
          </li>
          <li>
            <a href="#services" className="hover:text-amber-600 transition">Services</a>
          </li>
          <li>
            <a href="#contact" className="hover:text-amber-600 transition">Contact</a>
          </li>
          <li>
            <a href="#admin" className="hover:text-amber-600 transition">Admin</a>
          </li>
        </ul>

        {/* Right: Social icons */}
        <div className="flex gap-4">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full p-2 bg-gray-100 hover:bg-amber-100 transition"
          >
            <Github size={20} className="text-gray-700 hover:text-amber-600" />
          </a>
          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full p-2 bg-gray-100 hover:bg-amber-100 transition"
          >
            <Linkedin size={20} className="text-gray-700 hover:text-amber-600" />
          </a>
          <a
            href="mailto:youremail@example.com"
            className="rounded-full p-2 bg-gray-100 hover:bg-amber-100 transition"
          >
            <Mail size={20} className="text-gray-700 hover:text-amber-600" />
          </a>
        </div>
      </div>

      <div className="text-center text-sm text-gray-500 mt-6">
        © {new Date().getFullYear()} <span className="font-semibold text-amber-700">Manjeet Kumar</span>. All rights reserved.
      </div>
    </footer>
  );
}
