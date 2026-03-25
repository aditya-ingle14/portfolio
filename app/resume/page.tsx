"use client";

import Navigation from "@/components/Navigation";
import { Download, FileText } from "lucide-react";

export default function Resume() {
  const resumeUrl =
    "https://drive.google.com/file/d/1CTZSDKG4pcZ52hc_wqO0I7B1bviLI4FA/view?usp=drive_link";
  const downloadUrl =
    "https://drive.google.com/uc?export=download&id=1CTZSDKG4pcZ52hc_wqO0I7B1bviLI4FA";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex items-center gap-4 mb-4">
            <FileText className="w-8 h-8 text-accent" />
            <h1 className="text-4xl md:text-5xl font-bold">Resume</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Profile summary with skills, projects, achievements, and education
            details.
          </p>
        </div>
      </section>

      {/* Resume Preview & Download */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Preview */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border rounded-xl overflow-hidden shadow-lg">
              <div className="aspect-video bg-secondary flex items-center justify-center relative">
                <div className="text-center">
                  <FileText className="w-20 h-20 text-accent mx-auto mb-4 opacity-50" />
                  <p className="text-muted-foreground font-semibold">
                    Resume Preview
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Click below to view or download
                  </p>
                </div>
              </div>

              {/* Resume Details */}
              <div className="p-8">
                <h2 className="text-2xl font-bold mb-6">
                  Aditya Govindrao Ingle
                </h2>

                <div className="space-y-8">
                  {/* Objective */}
                  <div>
                    <h3 className="text-lg font-bold text-accent mb-3">
                      Professional Summary
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Computer Science student passionate about AI-powered
                      problem solving, data analytics, and practical software
                      engineering. Built FarmAI for personalized farming support
                      and a Power BI dashboard for retail sales intelligence,
                      while continuously strengthening core programming skills
                      in C++, Java, SQL, and Python.
                    </p>
                  </div>

                  {/* Experience Preview */}
                  <div>
                    <h3 className="text-lg font-bold text-accent mb-4">
                      Experience Highlights
                    </h3>
                    <div className="space-y-4">
                      <div className="border-l-4 border-accent pl-4">
                        <h4 className="font-semibold">
                          FarmAI - AI-Powered Personal Farming Assistant
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          Full Stack Project | Jan 2026 - Feb 2026
                        </p>
                        <p className="text-sm text-muted-foreground mt-2">
                          Built an AI-powered assistant integrating weather
                          data, disease detection, and multilingual voice
                          support for actionable farming insights.
                        </p>
                      </div>

                      <div className="border-l-4 border-accent pl-4">
                        <h4 className="font-semibold">
                          Retail Sales Analysis Dashboard
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          Power BI Project | Nov 2025 - Dec 2025
                        </p>
                        <p className="text-sm text-muted-foreground mt-2">
                          Created KPI-driven dashboards for profitability,
                          margins, and top-N analysis using DAX and clean data
                          models.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Skills Preview */}
                  <div>
                    <h3 className="text-lg font-bold text-accent mb-4">
                      Core Skills
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-accent rounded-full" />
                        <span>C++</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-accent rounded-full" />
                        <span>Java</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-accent rounded-full" />
                        <span>SQL</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-accent rounded-full" />
                        <span>Python</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-accent rounded-full" />
                        <span>Power BI</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-accent rounded-full" />
                        <span>Pandas</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-accent rounded-full" />
                        <span>Next.js</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-accent rounded-full" />
                        <span>Node.js</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Download Section */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-xl p-8 sticky top-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-6">Download Resume</h3>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 p-4 bg-secondary rounded-lg">
                  <FileText className="w-5 h-5 text-accent flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-sm">
                      Aditya_Govindrao_Ingle_Profile.pdf
                    </p>
                    <p className="text-xs text-muted-foreground">2026</p>
                  </div>
                </div>
              </div>

              <a
                href={downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-accent text-primary px-6 py-4 rounded-lg font-semibold hover:opacity-90 transition flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download CV
              </a>

              {/* Info Box */}
              <div className="mt-8 p-4 bg-card border border-border rounded-lg">
                <p className="text-sm text-muted-foreground">
                  Use this button to download the latest CV.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="bg-card border-t border-border py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-12">Education</h2>

          <div className="space-y-6">
            <div className="border border-border rounded-xl p-8 hover:shadow-lg transition">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold">Bachelor of Technology</h3>
                  <p className="text-accent font-semibold">
                    Computer Science and Engineering
                  </p>
                </div>
                <span className="px-4 py-2 bg-secondary rounded-lg text-sm font-semibold">
                  Aug 2023 - Aug 2027
                </span>
              </div>
              <p className="text-muted-foreground">
                Lovely Professional University, Punjab, India. CGPA: 6.56.
              </p>
            </div>

            <div className="border border-border rounded-xl p-8 hover:shadow-lg transition">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold">Intermediate</h3>
                  <p className="text-accent font-semibold">Higher Secondary</p>
                </div>
                <span className="px-4 py-2 bg-secondary rounded-lg text-sm font-semibold">
                  Mar 2022 - Mar 2023
                </span>
              </div>
              <p className="text-muted-foreground">
                Saraswati Junior College Nanded, Maharashtra. Percentage:
                72.17%.
              </p>
            </div>

            <div className="border border-border rounded-xl p-8 hover:shadow-lg transition">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold">Matriculation</h3>
                  <p className="text-accent font-semibold">Secondary School</p>
                </div>
                <span className="px-4 py-2 bg-secondary rounded-lg text-sm font-semibold">
                  Mar 2020 - Mar 2021
                </span>
              </div>
              <p className="text-muted-foreground">
                Sadhana HighSchool Degloor, Maharashtra. Percentage: 92.80%.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
