import Navigation from "@/components/Navigation";
import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin, Mail, ExternalLink, Code, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-40">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          {/* Text Content */}
          <div className="space-y-8">
            {/* Main Hero */}
            <div>
              <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight tracking-tight">
                Hi, I'm{" "}
                <span className="text-accent inline-block relative">
                  Aditya Govindrao Ingle
                  <span className="absolute -inset-2 -z-10 opacity-20 blur-lg">
                    Aditya Govindrao Ingle
                  </span>
                </span>
              </h1>
              <p className="text-2xl text-muted-foreground mb-4 font-light">
                AI-Powered Product Builder and Data Analytics Enthusiast
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I build practical, data-driven solutions using Next.js, Node.js,
                Power BI, and generative AI. My recent work focuses on
                agriculture intelligence, analytics dashboards, and scalable
                full-stack apps.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-6">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 bg-accent text-primary px-8 py-4 rounded-lg font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                <Code className="w-5 h-5" />
                View Projects
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-secondary text-foreground px-8 py-4 rounded-lg font-semibold border-2 border-accent hover:bg-accent hover:text-primary transition-all duration-300"
              >
                <Mail className="w-5 h-5" />
                Contact Me
              </Link>
            </div>

            {/* Social Links */}
            <div className="flex gap-8 pt-8">
              <a
                href="https://github.com/aditya-ingle14"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors duration-300"
              >
                <Github className="w-6 h-6" />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/aditya-ingle-52320321b/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors duration-300"
              >
                <Linkedin className="w-6 h-6" />
                <span>LinkedIn</span>
              </a>
              <a
                href="mailto:adityaingle1420@gmail.com"
                className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors duration-300"
              >
                <Mail className="w-6 h-6" />
                <span>Email</span>
              </a>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex items-center md:justify-end">
            <div className="relative w-full max-w-md rounded-2xl overflow-hidden shadow-2xl flex flex-col items-center">
              <Image
                src="/profile.png"
                alt="Aditya Govindrao Ingle - AI and Data Analytics Enthusiast"
                width={400}
                height={550}
                priority
                quality={75}
                className="w-96 h-96 rounded-full object-cover mx-auto"
              />
              <div className="mt-5 text-center">
                <p className="font-semibold text-2xl">Aditya Govindrao Ingle</p>
                <p className="mt-1">Data Analytics Enthusiast</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards - Modern Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="group card-hover bg-card border border-border rounded-2xl p-8 overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10">
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <Zap className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-3">Full Stack Development</h3>
              <p className="text-muted-foreground leading-relaxed">
                Building end-to-end applications with Next.js, Node.js, MongoDB,
                and modern APIs.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group card-hover bg-card border border-border rounded-2xl p-8 overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10">
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <Code className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-3">Data Analytics and BI</h3>
              <p className="text-muted-foreground leading-relaxed">
                Creating decision-ready dashboards with Power BI, DAX, and
                strong data modeling practices.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="group card-hover bg-card border border-border rounded-2xl p-8 overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10">
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <ExternalLink className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-3">
                Hackathon and Innovation
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Finalist in WEB-A-THON 2.0 and top performer in CipherThon with
                impactful solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-32">
        <div className="card-hover bg-gradient-to-br from-card to-secondary border border-border rounded-2xl p-12 md:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full -mr-48 -mt-48 blur-3xl" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Let's Build Something Amazing
            </h2>
            <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
              Open to internships, collaborations, and data-driven product
              opportunities.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-accent text-primary px-8 py-4 rounded-lg font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              <Mail className="w-5 h-5" />
              Start a Conversation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
