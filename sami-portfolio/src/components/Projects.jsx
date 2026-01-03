export default function Projects() {
  return (
    <section
      id="projects"
      className="max-w-6xl mx-auto px-6 py-24"
    >
      <h2 className="text-4xl font-bold text-cyan-400 mb-10">
        Projects
      </h2>

      <div className="space-y-6 text-gray-300">
        <div>
          <h3 className="font-semibold">
            Memristor-Based ALU Architecture for AI/ML
          </h3>
          <p>
            Designed a novel ALU architecture using memristor-based logic to
            optimize power and area for AI/ML applications.
          </p>
        </div>

        <div>
          <h3 className="font-semibold">
            Phase Locked Loop (PLL) Design in CMOS
          </h3>
          <p>
            Designed and analyzed PLL blocks including PFD, charge pump, loop
            filter, and VCO using Cadence Virtuoso.
          </p>
        </div>

        <div>
          <h3 className="font-semibold">
            FIFO Processor Design (RTL)
          </h3>
          <p>
            Implemented FIFO-based processor architecture using Verilog HDL
            focusing on timing and synchronization.
          </p>
        </div>

        <div>
          <h3 className="font-semibold">
            AI Sign Language Recognition & Translation
          </h3>
          <p>
            Developed a deep learning system to recognize and translate sign
            language into text.
          </p>
        </div>

        <div>
          <h3 className="font-semibold">
            AI-Powered Mentor–Mentee Connect System
          </h3>
          <p>
            Built an AI-based platform to match mentors and mentees using machine
            learning techniques.
          </p>
        </div>
      </div>
    </section>
  );
}
