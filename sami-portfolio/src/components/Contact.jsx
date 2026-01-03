import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24 text-center">
      <Reveal>
        <h2 className="text-4xl font-bold text-cyan-400 mb-6">
          Let’s Connect
        </h2>
      </Reveal>

      <Reveal>
        <p className="text-gray-400 max-w-xl mx-auto mb-10">
          Interested in VLSI, SoC design, or AI-driven hardware systems?
          I’m open to internships, research roles, and collaborations.
        </p>
      </Reveal>

      <Reveal>
        <div className="flex justify-center gap-6">
          <a
            href="mailto:samiahmed.ece@gmail.com"
            className="px-6 py-3 rounded-xl bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition"
          >
            Email Me
          </a>

          <a
            href="https://www.linkedin.com/in/sami-ahmed-2b4278268"
            target="_blank"
            className="px-6 py-3 rounded-xl border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition"
          >
            LinkedIn
          </a>
        </div>
      </Reveal>
    </section>
  );
}
