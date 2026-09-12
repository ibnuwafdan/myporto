import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Keahlian | Muhammad Ibnu Wafdan",
  description: "Matriks keahlian teknis dan teknologi",
};

const skillCategories = [
  {
    category_name: "Web Development",
    skills: [
      { skill_name: "Next.js & React", proficiency_percentage: 95 },
      { skill_name: "TypeScript", proficiency_percentage: 90 },
      { skill_name: "Tailwind CSS", proficiency_percentage: 95 },
      { skill_name: "Node.js", proficiency_percentage: 85 },
    ]
  },
  {
    category_name: "Cloud & Infrastructure",
    skills: [
      { skill_name: "AWS / Google Cloud", proficiency_percentage: 80 },
      { skill_name: "Docker & Kubernetes", proficiency_percentage: 75 },
      { skill_name: "CI/CD Pipelines", proficiency_percentage: 85 },
      { skill_name: "Linux Administration", proficiency_percentage: 80 },
    ]
  },
  {
    category_name: "Database & Architecture",
    skills: [
      { skill_name: "PostgreSQL & Prisma", proficiency_percentage: 90 },
      { skill_name: "Redis Caching", proficiency_percentage: 85 },
      { skill_name: "Microservices", proficiency_percentage: 80 },
      { skill_name: "System Design", proficiency_percentage: 85 },
    ]
  }
];

export default function KeahlianPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 max-w-5xl">
      <div className="mb-10 sm:mb-16">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
          Keahlian & <span className="text-[var(--color-primary)] text-glow">Teknologi</span>
        </h1>
        <p className="text-base sm:text-lg text-slate-400 max-w-2xl">
          Matriks teknologi yang saya gunakan secara profesional untuk membangun solusi skalabel dan performa tinggi.
        </p>
      </div>

      <div className="space-y-8 sm:space-y-16">
        {skillCategories.map((category, idx) => (
          <div key={idx} className="bg-[var(--color-card-bg)] border border-[var(--color-card-border)] rounded-2xl p-6 sm:p-8 lg:p-10">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-6 sm:mb-8 border-b border-slate-800 pb-4">
              {category.category_name}
            </h2>

            <div className="grid sm:grid-cols-2 gap-x-8 sm:gap-x-12 gap-y-6 sm:gap-y-8">
              {category.skills.map((skill, sIdx) => (
                <div key={sIdx} className="flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-slate-200 text-sm sm:text-base">{skill.skill_name}</span>
                    <span className="text-xs font-mono text-[var(--color-primary)]">{skill.proficiency_percentage}%</span>
                  </div>
                  <div className="w-full h-2 sm:h-2.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[var(--color-primary)] rounded-full glow-cyan"
                      style={{
                        width: `${skill.proficiency_percentage}%`,
                        transition: "width 1.5s ease-in-out"
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Daily Workflow Tools & Tech Radar */}
      <div className="mt-12 sm:mt-20 grid lg:grid-cols-2 gap-8 sm:gap-12">

        {/* Daily Workflow Tools */}
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-6 sm:mb-8 flex items-center gap-3">
            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center border border-[var(--color-primary)]/30 text-base">
              🛠
            </span>
            Daily Workflow Tools
          </h2>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {["Git", "GitHub Actions", "Docker", "Postman", "Agile/Jira"].map((tool, idx) => (
              <span key={idx} className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg bg-[#020617] border border-slate-700 text-slate-300 text-xs sm:text-sm font-medium hover:border-[var(--color-primary)] transition-colors">
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* Tech Radar */}
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-6 sm:mb-8 flex items-center gap-3">
            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center border border-[var(--color-primary)]/30 text-base">
              📡
            </span>
            Tech Radar
          </h2>
          <div className="space-y-5 sm:space-y-6">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)] flex-shrink-0"></span>
                <span className="font-bold text-white text-sm sm:text-base">Adopt</span>
              </div>
              <p className="text-sm text-slate-400 pl-5">Next.js, Node.js, PostgreSQL, Tailwind CSS, TypeScript</p>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)] flex-shrink-0"></span>
                <span className="font-bold text-white text-sm sm:text-base">Trial</span>
              </div>
              <p className="text-sm text-slate-400 pl-5">GraphQL, Prisma ORM, Redis, WebSockets</p>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.5)] flex-shrink-0"></span>
                <span className="font-bold text-white text-sm sm:text-base">Assess</span>
              </div>
              <p className="text-sm text-slate-400 pl-5">Golang, Kubernetes, WebAssembly</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
