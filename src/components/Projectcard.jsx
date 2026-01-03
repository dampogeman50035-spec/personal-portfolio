export const ProjectCard = ({ title, desc, tech, link }) => (
  <div className="group bg-slate-800/50 p-6 rounded-2xl border border-slate-700 hover:border-sky-500/50 transition-all">
    <div className="text-sky-500 mb-4">
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    </div>
    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-sky-400 transition">{title}</h3>
    <p className="text-slate-400 text-sm mb-4 leading-relaxed">{desc}</p>
    <div className="flex flex-wrap gap-2">
      {tech.map((item) => (
        <span key={item} className="text-[10px] uppercase tracking-wider bg-slate-900 text-slate-300 px-2 py-1 rounded">
          {item}
        </span>
      ))}
    </div>
  </div>
);