import trophy from "../assets/logos/trophy.png";
import hackathon from "../assets/logos/hackathon.png";
import ieee from "../assets/logos/ieeelogo.png";
import deloitte from "../assets/logos/DeloitteLogo.png";
import paper from "../assets/logos/researchlogo.jpg";

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="max-w-6xl mx-auto px-6 py-24"
    >
      <h2 className="text-4xl font-bold text-cyan-400 mb-10">
        Achievements & Research
      </h2>

      <div className="space-y-8 text-gray-300">
        {/* 1st Runner Up */}
        <div className="flex gap-4 items-start">
          <img src={trophy} alt="Trophy" className="w-10 h-10" />
          <div>
            <h3 className="font-semibold">
              1st Runner-Up – APJ Abdul Kalam Mini Project Expo
            </h3>
            <p className="text-sm text-gray-400">
              Recognized for innovative engineering project demonstrating
              practical application of VLSI & AI concepts.
            </p>
          </div>
        </div>

        {/* Hackathons */}
        <div className="flex gap-4 items-start">
          <img src={hackathon} alt="Hackathon" className="w-10 h-10" />
          <div>
            <h3 className="font-semibold">
              Hackathons & Technical Competitions
            </h3>
            <p className="text-sm text-gray-400">
              Actively participated in multiple inter-college and national-level
              technical competitions.
            </p>
          </div>
        </div>

        {/* IEEE */}
        <div className="flex gap-4 items-start">
          <img src={ieee} alt="IEEE" className="w-10 h-10" />
          <div>
            <h3 className="font-semibold">
              IEEE CASS Internship & Activities
            </h3>
            <p className="text-sm text-gray-400">
              Participated in IEEE Circuits and Systems Society events,
              workshops, and technical sessions.
            </p>
          </div>
        </div>

        {/* Deloitte */}
        <div className="flex gap-4 items-start">
          <img src={deloitte} alt="Deloitte" className="w-10 h-10" />
          <div>
            <h3 className="font-semibold">
              Technology Job Simulation – Deloitte
            </h3>
            <p className="text-sm text-gray-400">
              Completed Deloitte’s technology job simulation involving
              real-world problem solving and professional workflows.
            </p>
          </div>
        </div>

        {/* Research Papers */}
        <div className="flex gap-4 items-start">
          <img src={paper} alt="Research Paper" className="w-10 h-10" />
          <div>
            <h3 className="font-semibold">
              Research Papers Published
            </h3>

            <ul className="mt-2 space-y-2 text-cyan-400">
              <li>
                📄
                <a
                  href="/papers/FIFO.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-2 hover:underline"
                >
                 FIFO Implementation in Manufacturing: Streamlining Production Processes Minimizing Work-in-Progress Inventory 
                </a>
              </li>

              <li>
                📄
                <a
                  href="/papers/Published Paper.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-2 hover:underline"
                >
                  Performance Optimization of Phase Locked Loop for High-Speed Communication Systems
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

