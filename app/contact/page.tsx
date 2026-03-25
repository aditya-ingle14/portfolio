"use client";

import React from "react";

import Navigation from "@/components/Navigation";
import { Mail, Phone, MapPin, Linkedin, Github, Send } from "lucide-react";
import { FormEvent, useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In a real app, you would send this to a backend
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", subject: "", message: "" });
      setSubmitted(false);
    }, 3000);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "adityaingle1420@gmail.com",
      href: "mailto:adityaingle1420@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91-7249514625",
      href: "tel:+917249514625",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "India",
      href: "#",
    },
  ];

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      url: "https://github.com/aditya-ingle14",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/aditya-ingle-52320321b/",
    },
    {
      icon: Mail,
      label: "Email",
      url: "mailto:adityaingle1420@gmail.com",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex items-center gap-4 mb-4">
            <Mail className="w-8 h-8 text-accent" />
            <h1 className="text-4xl md:text-5xl font-bold">Get In Touch</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Open to internships, collaborations, and impactful AI or analytics
            projects.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-6">Contact Information</h2>

              {contactInfo.map((info) => {
                const Icon = info.icon;
                return (
                  <a
                    key={info.label}
                    href={info.href}
                    className="flex items-start gap-4 p-6 bg-card border border-border rounded-xl hover:shadow-lg transition mb-4 group"
                  >
                    <div className="flex-shrink-0">
                      <Icon className="w-6 h-6 text-accent group-hover:scale-110 transition" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-muted-foreground">
                        {info.label}
                      </p>
                      <p className="text-lg font-semibold group-hover:text-accent transition">
                        {info.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-xl font-bold mb-4">Follow Me</h3>
              <div className="grid grid-cols-3 gap-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-12 h-12 bg-secondary border border-border rounded-lg hover:bg-accent hover:text-primary transition"
                      aria-label={social.label}
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Business Hours */}
            <div className="p-6 bg-card border border-border rounded-xl">
              <h3 className="font-bold mb-3">Response Time</h3>
              <p className="text-sm text-muted-foreground">
                I typically respond within 24 hours. Feel free to reach out
                anytime.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border rounded-xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold mb-8">Send Me a Message</h2>

              {submitted ? (
                <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-8 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500/20 rounded-full mb-4">
                    <Send className="w-8 h-8 text-green-500" />
                  </div>
                  <h3 className="text-xl font-bold text-green-500 mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-muted-foreground">
                    Thank you for reaching out. I'll get back to you soon!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-semibold mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-semibold mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-semibold mb-2"
                    >
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition"
                      placeholder="What is this about?"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition resize-none"
                      placeholder="Your message here..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-accent text-primary px-6 py-4 rounded-lg font-semibold hover:opacity-90 transition flex items-center justify-center gap-2 text-lg"
                  >
                    <Send className="w-5 h-5" />
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Additional Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-bold mb-2 text-accent">
                  Freelance Available
                </h3>
                <p className="text-sm text-muted-foreground">
                  Open to short-term projects in data analytics and full-stack
                  development.
                </p>
              </div>

              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-bold mb-2 text-accent">
                  Full-Time Opportunities
                </h3>
                <p className="text-sm text-muted-foreground">
                  Actively exploring internship and entry-level software roles.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-card border-t border-border py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-12">
            Frequently Asked Questions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-bold mb-3">
                What's your average response time?
              </h3>
              <p className="text-muted-foreground">
                I aim to respond to all inquiries within 24 hours during
                weekdays. I'll get back to you as soon as possible!
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-3">
                Do you take on contract work?
              </h3>
              <p className="text-muted-foreground">
                Yes, I'm available for freelance projects, contract work, and
                full-time opportunities. Let's discuss your requirements!
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-3">
                What's your tech stack?
              </h3>
              <p className="text-muted-foreground">
                I work with C++, Java, SQL, Python, Next.js, Node.js, MongoDB,
                Power BI, and data science libraries such as NumPy and Pandas.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-3">
                Can you help with existing projects?
              </h3>
              <p className="text-muted-foreground">
                Yes. I can help improve data workflows, dashboards, and
                full-stack application features based on your existing codebase.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
