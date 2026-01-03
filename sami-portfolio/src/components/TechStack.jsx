import Reveal from "./Reveal";

const tech = [
  "Verilog HDL",
  "SystemVerilog",
  "Cadence Virtuoso",
  "CMOS 180nm",
  "RTL Design",
  "Python",
  "TensorFlow",
  "Linux",
  "Git",
  "AWS",
];

export default function TechStack() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24">
      <Reveal>
        <h2 className="text-4xl font-bold text-cyan-400 mb-10">
          Tech Stack
        </h2>
      </Reveal>

      <Reveal>
        <div className="flex flex-wrap gap-4">
          {tech.map((item, i) => (
            <span
              key={i}
              className="px-4 py-2 rounded-full bg-cyan-400/10 text-cyan-400 border border-cyan-400/20 text-sm"
            >
              {item}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
