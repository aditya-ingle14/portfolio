import Navigation from "@/components/Navigation";

export default function Skills() {
  const skills = {
    Languages: ["C++", "Java", "SQL", "Python"],
    "Data Science Libraries": ["NumPy", "Pandas", "Matplotlib", "Seaborn"],
    "Data Visualization Tools": ["Power BI", "Microsoft Excel", "Recharts"],
    "Development Stack": [
      "Next.js",
      "Node.js",
      "MongoDB",
      "Gemini API",
      "Weather API",
    ],
    "Soft Skills": [
      "Analytical Thinking",
      "Problem Solving",
      "Team Collaboration",
      "Adaptability",
      "Communication",
    ],
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="mb-20">
          <h1 className="text-6xl md:text-7xl font-bold mb-6">
            Skills & Technologies
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            A focused overview of my programming, analytics, and AI-driven
            development capabilities.
          </p>
        </div>

        {/* Skill Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {Object.entries(skills).map(([category, items]) => (
            <div
              key={category}
              className="group card-hover bg-card border border-border rounded-2xl p-8 overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-6 text-accent">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="bg-secondary text-foreground px-4 py-2 rounded-lg text-sm font-medium border border-border/50 hover:border-accent/50 hover:bg-accent/5 transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Expertise Highlights */}
        <div className="mb-20">
          <h2 className="text-5xl font-bold mb-12">Areas of Expertise</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "AI and Data-Driven Applications",
                description:
                  "Building practical applications that combine APIs, data pipelines, and AI-assisted features for real-world use cases.",
                skills: ["Next.js", "Node.js", "Gemini API", "Weather API"],
              },
              {
                title: "Business Intelligence and Visualization",
                description:
                  "Turning raw datasets into decision-ready dashboards with strong data modeling and KPI tracking in Power BI.",
                skills: ["Power BI", "DAX", "Power Query", "Excel"],
              },
              {
                title: "Programming Foundations",
                description:
                  "Solid computer science fundamentals in object-oriented and analytical programming for scalable solutions.",
                skills: ["C++", "Java", "Python", "SQL"],
              },
            ].map((expertise, index) => (
              <div
                key={index}
                className="group card-hover bg-card border border-border rounded-2xl p-8 overflow-hidden relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10">
                  <h3 className="text-xl font-bold mb-4">{expertise.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {expertise.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {expertise.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs bg-accent/10 text-accent px-3 py-1 rounded-full font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Proficiency Levels */}
        <div>
          <h2 className="text-5xl font-bold mb-12">Proficiency Levels</h2>
          <div className="space-y-8">
            {[
              { name: "C++", level: 88 },
              { name: "Java", level: 82 },
              { name: "Python", level: 80 },
              { name: "SQL", level: 84 },
              { name: "Power BI", level: 92 },
              { name: "Next.js", level: 83 },
              { name: "Node.js", level: 80 },
              { name: "MongoDB", level: 78 },
            ].map((skill) => (
              <div key={skill.name} className="space-y-3">
                <div className="flex justify-between items-center">
                  <h4 className="font-semibold text-lg">{skill.name}</h4>
                  <span className="text-accent font-bold text-sm">
                    {skill.level}%
                  </span>
                </div>
                <div className="bg-secondary rounded-full h-2 overflow-hidden border border-border/30">
                  <div
                    className="bg-gradient-to-r from-accent to-accent/70 h-full rounded-full transition-all duration-700"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
