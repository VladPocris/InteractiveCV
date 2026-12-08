import { useEffect, useState, useRef } from "react";
import { ArrowDown } from "lucide-react";

const ExperienceSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [timelineProgress, setTimelineProgress] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const [visibleAchievements, setVisibleAchievements] = useState<Set<string>>(new Set());

  const experiences = [
    {
      title: "Frontend Developer (Independent Contractor)",
      company: "DOT (High Quality Digital SRL)",
      period: "Sep 2026 – Present",
      location: "Remote",
      type: "Contract",
      description: "Delivering React, Next.js and TypeScript features for a Shopify Partner agency across five live client storefronts.",
      achievements: [
        "Shipped 46 reviewed pull requests across five live storefronts, including 33 on VGR within three weeks.",
        "Authored 190+ Vitest tests across two production codebases and automated 2,300+ Shopify product-image uploads.",
        "Built accessible storefront interfaces, reusable filtering logic and GraphQL integrations, including price-filter fixes and media optimisation."
      ],
      technologies: ["React 19", "Next.js", "TypeScript", "GraphQL", "Shopify APIs", "Tailwind CSS", "Vitest", "Node.js"],
      icon: "⚛️"
    },
    {
      title: "Frontend Developer",
      company: "Compire",
      period: "Feb 2025 – Jun 2026",
      location: "Remote",
      type: "Full-time",
      description: "Built reusable React interfaces and integrated frontend workflows with Express.js REST APIs and serverless notification services.",
      achievements: [
        "Developed 30+ reusable React and JavaScript components across three application areas for responsive desktop and mobile use.",
        "Integrated 12+ Express.js REST API endpoints and standardised loading, validation, error and success states.",
        "Automated four notification workflows with AWS Lambda and SendGrid, connecting user interactions to reliable email delivery."
      ],
      technologies: ["React", "JavaScript", "TypeScript", "Express.js", "REST APIs", "AWS Lambda", "SendGrid"],
      icon: "💻"
    },
    {
      title: "Web Developer (Freelance)",
      company: "ItSpot Tallaght Computer Repairs",
      period: "Mar 2024 – Sep 2024",
      location: "Tallaght, Dublin, Ireland",
      type: "Freelance",
      description: "Designed and launched a responsive five-page Webflow CMS website for business services and updates.",
      achievements: [
        "Built a mobile-friendly Webflow CMS site with staff-editable content sections.",
        "Trained three staff members and documented CMS publishing workflows, removing their dependency on developer support.",
        "Structured the site around clear service information and easy-to-maintain reusable content patterns."
      ],
      technologies: ["Webflow", "CMS Collections", "Responsive Design", "Technical Documentation"],
      icon: "🌐"
    },
    {
      title: "Service Dispatcher",
      company: "DWSmart LLC",
      period: "Jun 2024 – Sep 2024",
      location: "Remote",
      type: "Contract",
      description: "Coordinated daily operations and client communication for a small trucking fleet in a fast-paced remote role.",
      achievements: [
        "Coordinated daily truck dispatch and kept clients informed throughout active workloads.",
        "Managed competing priorities and communicated schedule updates clearly to drivers and customers."
      ],
      technologies: ["Remote Coordination", "Client Communication", "Dispatch Operations", "Prioritisation"],
      icon: "🚚"
    },
    {
      title: "Student Intern",
      company: "Technological University Dublin",
      period: "Jun 2023 – Sep 2023",
      location: "Tallaght, Dublin, Ireland",
      type: "Internship",
      description: "Supported faculty reporting and documentation through reusable templates and repeatable CSV export workflows.",
      achievements: [
        "Standardised faculty reporting with four reusable data-tracking templates.",
        "Automated two CSV export workflows and documented the process for recurring reporting use."
      ],
      technologies: ["Reporting", "CSV Export", "Data Tracking", "Documentation"],
      icon: "🎓"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.querySelector("#experience");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  // Timeline progress based on scroll within section
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const total = rect.height + window.innerHeight;
      const passed = window.innerHeight - rect.top;
      const progress = Math.min(Math.max((passed / total) * 100, 0), 100);
      setTimelineProgress(progress);

      // Mark achievements as visible based on card position
      const cards = sectionRef.current.querySelectorAll(".exp-card");
      cards.forEach((card, idx) => {
        const cardRect = card.getBoundingClientRect();
        if (cardRect.top < window.innerHeight - 100) {
          // Stagger achievement visibility
          setTimeout(() => {
            setVisibleAchievements(prev => new Set(prev).add(`exp-${idx}`));
          }, idx * 100);
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="experience" className="relative min-h-screen py-20" ref={sectionRef}>
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Title */}
        <div className={`text-center mb-16 animate-slide-up ${isVisible ? "in-view" : ""}`}>
          <h2 className="gradient-text text-5xl lg:text-6xl font-bold mb-4">EXPERIENCE</h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line on desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 pointer-events-none">
            <div className="h-full w-full bg-white/10 rounded-full" />
            <div
              className="absolute top-0 left-0 w-full bg-gradient-primary transition-all duration-300 rounded-full"
              style={{ height: `${timelineProgress}%` }}
            />
          </div>

          <div className="space-y-8 lg:space-y-16">
            {experiences.map((experience, index) => (
              <div
                key={`${experience.company}-${experience.period}`}
                className={`exp-card relative animate-slide-up ${isVisible ? "in-view" : ""}`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="hidden lg:block absolute left-1/2 w-4 h-4 -translate-x-1/2 z-10">
                  <div className="w-4 h-4 bg-primary rounded-full border-4 border-background shadow-glow" />
                </div>

                <div className={`lg:w-5/12 ${index % 2 === 0 ? "lg:mr-auto lg:pr-8" : "lg:ml-auto lg:pl-8"}`}>
                  <div className="glass-card rounded-xl p-4 sm:p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-glow">
                    <div className={`flex items-start justify-between gap-3 mb-3 lg:mb-4 ${index % 2 === 0 ? "lg:flex-row-reverse" : ""}`}>
                      <div className={`flex items-start gap-3 flex-1 min-w-0 ${index % 2 === 0 ? "lg:flex-row-reverse lg:text-right" : ""}`}>
                        <span className="text-2xl lg:text-3xl shrink-0">{experience.icon}</span>
                        <div className="min-w-0">
                          <h3 className="gradient-text text-lg lg:text-xl font-bold">{experience.title}</h3>
                          <p className="text-primary font-semibold text-sm lg:text-base">{experience.company}</p>
                        </div>
                      </div>
                      <span className={`px-2 lg:px-3 py-1 bg-primary/20 text-primary text-xs rounded-full border border-primary/30 shrink-0 ${index % 2 === 0 ? "lg:ml-2" : "lg:mr-2"}`}>
                        {experience.type}
                      </span>
                    </div>

                    <div className="flex flex-col text-sm text-muted-foreground mb-3 lg:mb-4">
                      <span>📅 {experience.period}</span>
                      <span>📍 {experience.location}</span>
                    </div>

                    <p className="text-foreground text-sm leading-relaxed mb-4">{experience.description}</p>

                    <div className="mb-4">
                      <h4 className="text-primary font-semibold mb-2 text-sm">Key Achievements:</h4>
                      <ul className="text-sm text-foreground space-y-1">
                        {experience.achievements.map((achievement, achIndex) => (
                          <li
                            key={achIndex}
                            className={`flex items-start transition-all duration-300 ${
                              visibleAchievements.has(`exp-${index}`)
                                ? "opacity-100 translate-y-0"
                                : "opacity-0 translate-y-2"
                            }`}
                            style={{ transitionDelay: `${achIndex * 50}ms` }}
                          >
                            <span className="text-primary mr-2 shrink-0 lg:hidden">•</span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {experience.technologies.map((tech, techIndex) => (
                        <span key={techIndex} className="px-2 py-1 bg-secondary/50 text-foreground text-xs rounded border border-white/10">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className={`text-center mt-16 animate-fade-in ${isVisible ? "in-view" : ""}`}>
          <div className="glass-card rounded-xl p-8 max-w-lg mx-auto">
            <p className="text-foreground text-lg mb-4">Interested in working together?</p>
            <a
              href="#contact"
              className="btn-gradient px-8 py-3 text-lg rounded-lg font-medium transition-all duration-300 hover:scale-105 inline-flex items-center gap-2"
            >
              Get In Touch
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;