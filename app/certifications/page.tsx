import Navigation from "@/components/Navigation";
import { Award, ExternalLink, Calendar, Building2 } from "lucide-react";
import Link from "next/link";

export default function Certifications() {
  const certifications = [
    {
      id: 1,
      title: "Social Networks",
      organization: "NPTEL",
      date: "Nov 2025",
      description:
        "Learned concepts of social network analysis, graph-based modeling, and network behavior interpretation.",
      skills: [
        "Graph Analytics",
        "Network Theory",
        "Analytical Reasoning",
        "Data Interpretation",
      ],
      certificateUrl:
        "https://drive.google.com/file/d/1qUQvgZZlZQdHudyTFhfLeWbAWhJsahAv/view",
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: 2,
      title: "ChatGPT-4 Prompt Engineering",
      organization: "Infosys | Springboard",
      date: "Aug 2025",
      description:
        "Completed practical training in prompt design, output optimization, and workflow-driven prompt strategies.",
      skills: [
        "Prompt Engineering",
        "Generative AI",
        "Workflow Design",
        "Productivity with AI",
      ],
      certificateUrl:
        "https://drive.google.com/file/d/1ZXa9DZnUvclrtcP-qpBlfC8RSj4Av3Ng/view?usp=drive_link",
      color: "from-purple-500 to-pink-500",
    },
    {
      id: 3,
      title: "Build Generative AI Apps and Solutions with No-Code Tools",
      organization: "Infosys | Springboard",
      date: "Aug 2025",
      description:
        "Built understanding of no-code frameworks to prototype and deploy AI-enabled applications rapidly.",
      skills: [
        "Generative AI",
        "No-Code Platforms",
        "AI Integration",
        "Solution Design",
      ],
      certificateUrl:
        "https://drive.google.com/file/d/1ospHFESAHZq2rmTOjVW35_cgqJQyURz5/view?usp=drive_link",
      color: "from-indigo-500 to-blue-500",
    },
    {
      id: 4,
      title: "Computational Theory",
      organization: "Infosys | Springboard",
      date: "Aug 2025",
      description:
        "Strengthened understanding of formal computation models and core theoretical computer science concepts.",
      skills: [
        "Theory of Computation",
        "Finite Automata",
        "Logic and Abstraction",
        "Problem Solving",
      ],
      certificateUrl:
        "https://drive.google.com/file/d/1TZjdN88IaIt1MI7oSqL6nQ_m0UMBSqD4/view?usp=drive_link",
      color: "from-emerald-500 to-teal-500",
    },
    {
      id: 5,
      title: "Cloud Computing",
      organization: "NPTEL",
      date: "Jan 2025",
      description:
        "Completed foundational cloud computing coursework covering architecture, service models, and scalability concepts.",
      skills: [
        "Cloud Fundamentals",
        "Virtualization",
        "Distributed Systems",
        "Scalability Concepts",
      ],
      certificateUrl:
        "https://drive.google.com/file/d/1vWWZoo67FDn9fAgnF8xgeqmm7AbtzFo7/view?usp=drive_link",
      color: "from-orange-500 to-amber-500",
    },
    {
      id: 6,
      title: "Cpp with OOPs Programming Language",
      organization: "Certificate",
      date: "2024",
      description:
        "Completed training focused on C++ programming and object-oriented programming fundamentals.",
      skills: ["C++", "OOP", "Programming Fundamentals", "Problem Solving"],
      certificateUrl:
        "https://drive.google.com/file/d/1teXzMHVp3N5Cy-ncPg7j0JKOFNHkr3YI/view?usp=drive_link",
      color: "from-rose-500 to-red-500",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
            <Award className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h1 className="text-6xl md:text-7xl font-bold mb-4">
              Certifications & Courses
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Verified certifications and courses from NPTEL and Infosys
              Springboard.
            </p>
          </div>
        </div>
      </section>

      {/* Certifications Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="group card-hover bg-card border border-border rounded-2xl overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Certificate Header */}
              <div className="h-36 bg-gradient-to-br from-accent/20 to-accent/5 relative overflow-hidden border-b border-border">
                <div className="absolute inset-0 flex items-center justify-end pr-8">
                  <Award className="w-16 h-16 text-accent/30" />
                </div>
                <div className="relative h-full flex items-end p-6">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-accent" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="relative z-10 p-8">
                <h3 className="text-xl font-bold mb-3">{cert.title}</h3>

                {/* Organization */}
                <div className="flex items-center gap-2 mb-3">
                  <Building2 className="w-4 h-4 text-accent" />
                  <span className="font-semibold text-accent text-sm">
                    {cert.organization}
                  </span>
                </div>

                {/* Date */}
                <div className="flex items-center gap-2 text-muted-foreground mb-6 text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>{cert.date}</span>
                </div>

                {/* Description */}
                <p className="text-muted-foreground mb-6 leading-relaxed text-sm">
                  {cert.description}
                </p>

                {/* Skills */}
                <div className="mb-6">
                  <h4 className="text-xs font-semibold mb-3 text-accent uppercase tracking-widest">
                    Key Skills
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-block px-3 py-1.5 bg-accent/10 text-accent text-xs rounded-lg font-medium border border-accent/20 hover:border-accent/50 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* View Certificate Button */}
                <a
                  href={cert.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-accent text-primary px-6 py-3 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 w-full justify-center"
                >
                  <ExternalLink className="w-4 h-4" />
                  View Certificate
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Additional Achievements */}
      <section className="bg-card border-t border-border py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-12">Other Achievements</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-border rounded-xl p-6 hover:shadow-lg transition">
              <h3 className="text-xl font-bold mb-3 text-accent">
                WEB-A-THON 2.0 Finalist
              </h3>
              <p className="text-muted-foreground">
                Selected as finalist in a national hackathon among
                top-performing teams and delivered a scalable solution.
              </p>
            </div>

            <div className="border border-border rounded-xl p-6 hover:shadow-lg transition">
              <h3 className="text-xl font-bold mb-3 text-accent">
                CipherThon Hackathon - 5th Rank
              </h3>
              <p className="text-muted-foreground">
                Secured 5th rank among 140+ teams in a CipherSchools hackathon
                event.
              </p>
            </div>

            <div className="border border-border rounded-xl p-6 hover:shadow-lg transition">
              <h3 className="text-xl font-bold mb-3 text-accent">
                Intensive Summer Training
              </h3>
              <p className="text-muted-foreground">
                Completed 70-hour C++ and OOP training with strong practical
                implementation outcomes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold mb-6">Continue Exploring</h2>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/experience"
            className="inline-flex items-center gap-2 bg-accent text-primary px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition"
          >
            View Experience
          </Link>
          <Link
            href="/resume"
            className="inline-flex items-center gap-2 bg-secondary text-foreground px-6 py-3 rounded-lg font-semibold hover:bg-opacity-80 transition border border-border"
          >
            Download Resume
          </Link>
        </div>
      </section>
    </div>
  );
}
