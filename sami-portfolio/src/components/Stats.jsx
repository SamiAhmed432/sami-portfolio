import Reveal from "./Reveal";

const stats = [
  { value: "5+", label: "Major Projects" },
  { value: "3+", label: "VLSI Designs" },
  { value: "2+", label: "AI/ML Systems" },
  { value: "7.75", label: "CGPA (BE)" },
];

export default function Stats() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s, i) => (
            <div
              key={i}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
            >
              <p className="text-4xl font-extrabold text-cyan-400">
                {s.value}
              </p>
              <p className="mt-2 text-gray-400 text-sm">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
