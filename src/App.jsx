import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectCard } from './components/ProjectCard';

const PROJECTS = [
  { title: "E-Commerce API", desc: "A high-performance REST API built with Node and Redis.", tech: ["Node", "Express", "Redis"], link: "#" },
  { title: "Portfolio v2", desc: "A responsive portfolio using React and Tailwind CSS.", tech: ["React", "Tailwind", "Vite"], link: "#" },
  { title: "Task Manager", desc: "Real-time task tracking with drag-and-drop features.", tech: ["Firebase", "React", "Dnd-kit"], link: "#" },
];

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-sky-500/30">
      <Navbar />
      <main className="max-w-6xl mx-auto">
        <Hero />
        
        <section id="projects" className="py-20 px-4">
          <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
            <span className="text-sky-500 font-mono text-xl">01.</span> Featured Work
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.map((p) => <ProjectCard key={p.title} {...p} />)}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;