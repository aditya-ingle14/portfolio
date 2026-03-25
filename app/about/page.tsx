import Navigation from "@/components/Navigation";
import Image from "next/image";
import { MapPin, GraduationCap, Briefcase } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20 items-start">
          {/* Profile Image */}
          <div className="flex justify-center md:justify-start">
            <div className="relative w-full max-w-md rounded-2xl overflow-hidden">
              <Image
                src="/profile.png"
                alt="Aditya Govindrao Ingle"
                width={500}
                height={500}
                priority
                quality={75}
                className="w-96 h-96 rounded-full object-cover"
              />
            </div>
          </div>

          {/* About Text */}
          <div>
            <h1 className="text-6xl md:text-7xl font-bold mb-6">About Me</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              A passionate developer on a mission to build beautiful, impactful
              web experiences.
            </p>
          </div>
        </div>

        {/* Key Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          <div className="group card-hover bg-card border border-border rounded-2xl p-8 overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10">
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <Briefcase className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-3">Current Role</h3>
              <p className="text-muted-foreground leading-relaxed">
                B.Tech CSE student building AI-powered and analytics-driven
                solutions through projects and hackathons.
              </p>
            </div>
          </div>

          <div className="group card-hover bg-card border border-border rounded-2xl p-8 overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10">
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <GraduationCap className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-3">Education</h3>
              <p className="text-muted-foreground leading-relaxed">
                B.Tech in Computer Science and Engineering at Lovely
                Professional University (CGPA: 6.56)
              </p>
            </div>
          </div>

          <div className="group card-hover bg-card border border-border rounded-2xl p-8 overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10">
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <MapPin className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-3">Location</h3>
              <p className="text-muted-foreground leading-relaxed">
                Punjab, India (Originally from Maharashtra)
              </p>
            </div>
          </div>
        </div>

        {/* Story Section */}
        <div className="card-hover bg-card border border-border rounded-2xl p-12 md:p-16 mb-20 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full -mr-48 -mt-48 blur-3xl" />
          <div className="relative z-10">
            <h2 className="text-4xl font-bold mb-8">My Story</h2>
            <div className="space-y-6 text-lg leading-relaxed text-muted-foreground max-w-4xl">
              <p>
                I am a computer science student who loves solving practical
                problems with technology. My focus is on combining programming,
                analytics, and AI to build solutions that create measurable
                impact.
              </p>

              <p>
                At Lovely Professional University, I have developed strong
                fundamentals in programming, data handling, and software design
                while continuously building real-world projects.
              </p>

              <p>
                My project FarmAI is an AI-powered personal farming assistant
                that integrates weather data, crop intelligence, disease
                detection, multilingual voice support, and interactive
                dashboards.
              </p>

              <p>
                I also developed a Retail Sales Analysis Dashboard in Power BI
                to analyze revenue, profitability, and sales behavior through
                DAX KPIs and interactive visual reports.
              </p>

              <p>
                Along the way, I completed intensive C++ summer training at
                CipherSchools and achieved strong hackathon results, including
                WEB-A-THON 2.0 finalist and 5th rank in CipherThon.
              </p>
            </div>
          </div>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card-hover bg-card border border-border rounded-2xl p-8 overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-8">What I Love</h3>
              <ul className="space-y-4">
                {[
                  "AI-powered product building",
                  "Data storytelling with dashboards",
                  "Solving real-world problems in agriculture",
                  "Writing clean and modular code",
                  "Continuous learning and experimentation",
                  "Collaborating in hackathons and teams",
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-accent/10 text-accent font-bold text-sm">
                      ✓
                    </span>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="card-hover bg-card border border-border rounded-2xl p-8 overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-8">Achievements</h3>
              <ul className="space-y-4">
                {[
                  "Finalist - WEB-A-THON 2.0 National Hackathon (Feb 2026)",
                  "5th Rank - CipherThon Hackathon among 140+ teams (Aug 2024)",
                  "Built FarmAI with AI, weather intelligence, and voice support",
                  "Built Power BI dashboard for retail sales and profitability",
                  "Completed 70-hour C++ OOP summer training at CipherSchools",
                  "Earned multiple NPTEL and Infosys Springboard certifications",
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-accent/10 text-accent text-sm">
                      ⭐
                    </span>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
