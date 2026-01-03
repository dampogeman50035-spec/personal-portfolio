export const Navbar = () => (
  <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md border-b border-slate-800 z-50">
    <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
      {/* Container for the typewriter effect */}
      <div className="w-fit">
        <span className="block animate-typing overflow-hidden whitespace-nowrap border-r-4 border-sky-500 pr-2 text-xl font-bold bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">
          junior Full-stack Developer
        </span>
      </div>
      <div className="hidden md:flex space-x-8 text-slate-300 font-medium">
        <a href="#projects" className="hover:text-sky-400 transition">
          Projects
        </a>
        <a href="#about" className="hover:text-sky-400 transition">
          About
        </a>
        <a href="#contact" className="hover:text-sky-400 transition">
          Contact
        </a>
      </div>
    </div>
  </nav>
);
