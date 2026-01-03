export default function Skills() {
  return (
    <section
      id="skills"
      className="max-w-6xl mx-auto px-6 py-24"
    >
      <h2 className="text-4xl font-bold text-cyan-400 mb-8">
        Skills
      </h2>

      <div className="grid md:grid-cols-3 gap-6 text-gray-300">
        <div>
          <h3 className="font-semibold mb-2">VLSI & Core</h3>
          <ul className="space-y-1">
            <li>Digital Electronics</li>
            <li>RTL Design</li>
            <li>Verilog HDL</li>
            <li>CMOS Technology</li>
            <li>SoC Basics</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-2">AI / ML</h3>
          <ul className="space-y-1">
            <li>Python</li>
            <li>Machine Learning</li>
            <li>Deep Learning</li>
            <li>Computer Vision</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Tools & Platforms</h3>
          <ul className="space-y-1">
            <li>Cadence Virtuoso</li>
            <li>Linux</li>
            <li>Git & GitHub</li>
            <li>AWS Basics</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
