export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center justify-center text-center px-6
                 bg-gradient-to-br from-black via-slate-900 to-black"
    >
      {/* Profile Image */}
      <div className="mb-6">
        <img
          src="/images/profile/sami.jpeg"
          alt="Sami Ahmed"
          className="w-44 h-44 rounded-full object-cover
                     border-4 border-cyan-400
                     shadow-[0_0_40px_rgba(34,211,238,0.7)]"
        />
      </div>

      {/* Name */}
      <h1 className="text-5xl md:text-6xl font-bold
                     bg-gradient-to-r from-cyan-400 to-blue-500
                     bg-clip-text text-transparent">
        Sami Ahmed
      </h1>

      {/* Role */}
      <p className="mt-3 text-xl text-gray-300">
        VLSI & AI Engineer
      </p>

      {/* Description */}
      <p className="mt-5 max-w-2xl text-gray-400 leading-relaxed">
        Aspiring <span className="text-cyan-400 font-semibold">SoC Engineer</span> with strong
        foundations in RTL design, CMOS, AI/ML systems, and cloud-enabled applications.
      </p>

      {/* Buttons */}
      <div className="mt-8 flex gap-4 flex-wrap justify-center">
        <a
          href="/#projects"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-lg font-medium
                     bg-cyan-500 text-black
                     hover:bg-cyan-400 transition"
        >
          View Projects
        </a>

        <a
          href="/#achievements"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-lg font-medium
                     border border-cyan-400 text-cyan-400
                     hover:bg-cyan-400 hover:text-black transition"
        >
          Achievements
        </a>

        {/* ✅ RESUME PDF */}
        <a
          href="/resume/APPLICATION RESUME(1).pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-lg font-medium
                     border border-gray-500 text-gray-300
                     hover:border-cyan-400 hover:text-cyan-400 transition"
        >
          Resume
        </a>
      </div>
    </section>
  );
}
