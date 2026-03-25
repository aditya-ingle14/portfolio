import Navigation from "@/components/Navigation";
import { ExternalLink, Github } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "FarmAI - AI-Powered Personal Farming Assistant",
      description:
        "Developed a full-stack AI-powered farming assistant delivering personalized crop guidance by integrating weather APIs, region-specific datasets, and AI-driven recommendations.",
      technologies: [
        "Next.js",
        "Node.js",
        "MongoDB",
        "Gemini API",
        "Weather API",
        "Speech-to-Text",
        "Text-to-Speech",
        "Recharts",
      ],
      date: "Jan 2026 - Feb 2026",
      projectUrl: "https://github.com/aditya-ingle14/Farm-AI",
      highlights: [
        "Implemented leaf image-based crop disease detection",
        "Built interactive crop health dashboards for actionable decision support",
        "Added multilingual and voice-enabled AI assistance",
        "Designed for scalable and production-ready agri-tech deployment",
      ],
    },
    {
      title: "Retail Sales Analysis Dashboard (Power BI)",
      description:
        "Analyzed retail sales data to track revenue, profit, units sold, and order trends using a clean interactive Power BI dashboard.",
      technologies: [
        "Power BI",
        "Power Query",
        "DAX",
        "Data Modeling",
        "Data Visualization",
      ],
      date: "Nov 2025 - Dec 2025",
      projectUrl:
        "https://www.linkedin.com/posts/aditya-ingle-52320321b_powerbi-dataanalytics-datavisualization-ugcPost-7406416174504349697-v2b1/?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAADdhnysB2N9mquMVxZ5bzAxTfTtqPp9f87U",
      highlights: [
        "Performed data cleaning, transformation, and modeling",
        "Created DAX KPIs including Profit Margin %, Unit Margin, and Top-N analysis",
        "Visualized regional performance and item-wise profitability",
        "Delivered clear insights for business decision-making",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="mb-20">
          <h1 className="text-6xl md:text-7xl font-bold mb-6">
            Featured Projects
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            A focused set of projects showcasing AI integration, analytics, and
            practical problem-solving.
          </p>
        </div>

        {/* Main Projects */}
        <div className="space-y-8 mb-20">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group card-hover bg-card border border-border rounded-2xl p-8 md:p-12 overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-8">
                  <div className="flex-1">
                    <h3 className="text-3xl md:text-4xl font-bold mb-3">
                      {project.title}
                    </h3>
                    <span className="inline-block text-accent font-semibold text-sm px-4 py-2 bg-accent/10 rounded-lg">
                      {project.date}
                    </span>
                  </div>
                  <a
                    href={project.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-secondary text-foreground px-5 py-3 rounded-lg border border-border hover:border-accent/50 transition-colors h-fit"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Project Link
                  </a>
                </div>

                <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-3xl">
                  {project.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xs font-semibold text-accent mb-4 uppercase tracking-widest">
                      Technologies
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="bg-accent/10 text-accent px-3 py-1.5 rounded-lg text-xs font-medium border border-accent/20 hover:border-accent/50 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-accent mb-4 uppercase tracking-widest">
                      Key Highlights
                    </h4>
                    <ul className="space-y-2">
                      {project.highlights.map((highlight, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-muted-foreground text-sm"
                        >
                          <span className="text-accent font-bold flex-shrink-0">
                            ✓
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Work */}
        <div className="mb-20">
          <h2 className="text-5xl font-bold mb-12">Other Notable Work</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Crop Disease Intelligence",
                description:
                  "Image-based plant disease identification with actionable guidance for farmers.",
                tech: "Computer Vision, AI Inference, Dashboarding",
              },
              {
                title: "Voice-Enabled Assistant",
                description:
                  "Multilingual conversational support integrating speech-to-text and text-to-speech.",
                tech: "Speech-to-Text, Text-to-Speech, Generative AI",
              },
              {
                title: "Power BI KPI Design",
                description:
                  "Built KPI models for margin and profit tracking with drilldown-ready reports.",
                tech: "Power BI, DAX, Power Query",
              },
              {
                title: "Data-Driven Decision Support",
                description:
                  "Translated raw data into clear insights for operational and business decisions.",
                tech: "Data Modeling, Visualization, Analysis",
              },
            ].map((work, index) => (
              <div
                key={index}
                className="group card-hover bg-card border border-border rounded-2xl p-8 overflow-hidden relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10">
                  <h3 className="text-xl font-bold mb-3">{work.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {work.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {work.tech.split(", ").map((t) => (
                      <span
                        key={t}
                        className="text-xs bg-secondary/50 text-foreground px-3 py-1 rounded-lg"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="card-hover bg-gradient-to-br from-card to-secondary border border-border rounded-2xl p-12 md:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full -mr-48 -mt-48 blur-3xl" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Explore More
            </h2>
            <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
              Explore my GitHub profile to see implementation details and source
              code.
            </p>
            <a
              href="https://github.com/aditya-ingle14"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-accent text-primary px-8 py-4 rounded-lg font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              <Github className="w-5 h-5" />
              Visit My GitHub
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
