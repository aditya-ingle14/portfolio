import Navigation from "@/components/Navigation";
import { Briefcase, Calendar, MapPin } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      role: "Summer Training - C++ and OOP",
      company: "CipherSchools",
      location: "Online",
      duration: "Jun 2025 - Jul 2025",
      type: "Training",
      description:
        "Completed an intensive 70-hour summer training focused on C++ programming and object-oriented software development through practical assignments.",
      achievements: [
        "Mastered core OOP principles including classes, inheritance, and polymorphism",
        "Built modular and reusable C++ applications with file operations",
        "Practiced exception handling and robust debugging workflows",
        "Improved coding discipline through real-world case studies",
      ],
      technologies: ["C++", "OOP", "Error Handling", "File I/O"],
    },
    {
      role: "National Hackathon Finalist",
      company: "WEB-A-THON 2.0",
      location: "India",
      duration: "Feb 2026",
      type: "Achievement",
      description:
        "Selected as a finalist among top-performing teams and delivered a scalable real-world solution under time constraints.",
      achievements: [
        "Built and presented a production-minded solution under deadlines",
        "Collaborated effectively in a high-pressure team setting",
        "Demonstrated strong analytical and problem-solving ability",
        "Strengthened product thinking and rapid prototyping skills",
      ],
      technologies: [
        "Rapid Prototyping",
        "Team Collaboration",
        "Problem Solving",
      ],
    },
  ];

  const education = [
    {
      degree: "Bachelor of Technology",
      field: "Computer Science and Engineering",
      school: "Lovely Professional University",
      location: "Punjab, India",
      year: "Aug 2023 - Aug 2027",
      cgpa: "6.56",
    },
    {
      degree: "Intermediate",
      field: "Higher Secondary",
      school: "Saraswati Junior College Nanded",
      location: "Maharashtra, India",
      year: "Mar 2022 - Mar 2023",
      percentage: "72.17%",
    },
    {
      degree: "Matriculation",
      field: "Secondary School",
      school: "Sadhana HighSchool Degloor",
      location: "Maharashtra, India",
      year: "Mar 2020 - Mar 2021",
      percentage: "92.80%",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      <section className="max-w-7xl mx-auto px-6 py-20">
        {/* Work Experience */}
        <div className="mb-24">
          <div className="mb-16">
            <h1 className="text-6xl md:text-7xl font-bold mb-6">Experience</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              My training and achievement journey through hands-on learning and
              competitive innovation.
            </p>
          </div>

          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="group card-hover bg-card border border-border rounded-2xl p-8 md:p-10 overflow-hidden relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Timeline dot */}
                <div className="absolute -left-4 top-8 w-8 h-8 bg-accent rounded-full border-4 border-background" />

                <div className="relative z-10 flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-6">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold">{exp.role}</h3>
                    <p className="text-lg text-accent font-semibold mt-1">
                      {exp.company}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm">
                    <span className="bg-secondary px-3 py-1 rounded-full text-xs font-medium">
                      {exp.type}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 mb-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {exp.duration}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {exp.location}
                  </div>
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {exp.description}
                </p>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-secondary uppercase tracking-wider mb-3">
                    Key Achievements
                  </h4>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-muted-foreground"
                      >
                        <span className="text-accent font-bold mt-1">✓</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-secondary uppercase tracking-wider mb-3">
                    Technologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="bg-secondary text-foreground px-3 py-1 rounded-lg text-sm font-medium border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div>
          <h2 className="text-5xl font-bold mb-12">Education</h2>

          <div className="space-y-6">
            {education.map((edu, index) => (
              <div
                key={index}
                className="group card-hover bg-card border border-border rounded-2xl p-8 overflow-hidden relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10 flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold">{edu.degree}</h3>
                    <p className="text-lg text-accent font-semibold mt-1">
                      {edu.field}
                    </p>
                    <p className="text-muted-foreground mt-2">{edu.school}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-lg">
                      {edu.cgpa ? `CGPA: ${edu.cgpa}` : `${edu.percentage}`}
                    </p>
                    <p className="text-muted-foreground text-sm flex items-center justify-end gap-2 mt-2">
                      <Calendar className="w-4 h-4" />
                      {edu.year}
                    </p>
                  </div>
                </div>
                <p className="text-muted-foreground flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  {edu.location}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline Summary */}
        <div className="mt-20 bg-card border border-border rounded-xl p-12 shadow-lg">
          <h2 className="text-3xl font-bold mb-8">Career Timeline</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">20+</div>
              <p className="text-muted-foreground">Problem Statements Solved</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">5</div>
              <p className="text-muted-foreground">
                Professional Certifications
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">2</div>
              <p className="text-muted-foreground">
                Major Hackathon Achievements
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
