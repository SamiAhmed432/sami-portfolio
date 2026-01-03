import Reveal from "./Reveal";

const timelineData = [
  {
    year: "2025",
    title: "1st Runner-Up – APJ Abdul Kalam Mini Project Expo",
    place: "MJ College of Engineering & Technology",
    description:
      "Secured 1st Runner-Up position for an innovative mini project demonstrating practical application of engineering concepts and problem-solving skills.",
    highlight: true,
  },
  {
    year: "2024",
    title: "Participation – Technical Hackathons & Competitions",
    place: "College & Inter-College Events",
    description:
      "Actively participated in multiple technical competitions and hackathons, gaining hands-on experience in problem-solving, teamwork, and rapid prototyping.",
  },
  {
    year: "2024",
    title: "AI-Powered Mentor–Mentee Platform Development",
    place: "Academic Project",
    description:
      "Designed and implemented an AI-based mentor–mentee matching system for hackathons and learning communities using machine learning techniques.",
  },
  {
    year: "2023",
    title: "VLSI & RTL Design Learning Projects",
    place: "Academic & Self-Learning",
    description:
      "Worked on RTL-based designs including FIFO processor architecture and began advanced learning in CMOS and SoC fundamentals.",
  },
];

export default function Timeline() {
  return (
    <section
      id="timeline"
      className="max-w-6xl mx-auto px-6 py-24"
    >
      <Reveal>
        <h2 className="text-4xl font-bold text-cyan-400 mb-16">
          Experience & Achievements
        </h2>
      </Reveal>

      <div className="relative border-l border-white/20 ml-4 space-y-12">
        {timelineData.map((item, index) => (
          <Reveal key={index}>
            <div className="ml-8 relative">
              {/* Dot */}
              <span
                className={`absolute -left-[42px] top-2 w-4 h-4 rounded-full ${
                  item.highlight
                    ? "bg-cyan-400 shadow-lg shadow-cyan-400/50"
                    : "bg-white/40"
                }`}
              ></span>

              <p className="text-sm text-gray-400">
                {item.year}
              </p>

              <h3 className="text-xl font-semibold mt-1 text-white">
                {item.title}
                {item.highlight && (
                  <span className="ml-2 text-cyan-400">🏆</span>
                )}
              </h3>

              <p className="text-gray-400 italic">
                {item.place}
              </p>

              <p className="mt-2 text-gray-300 leading-relaxed max-w-3xl">
                {item.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
