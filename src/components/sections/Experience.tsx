import { ScrollReveal } from "../ScrollReveal";

const experiences = [
  {
    role: "Junior Frontend Developer",
    company: "ATLABYTE",
    period: "Jan 2024 – Present",
    description: [
      "Built AtlaElectronic, a Next.js Server-Side Rendered (SSR) e-commerce catalog.",
      "Developed AtlaCashback, a web-based cashback platform using React and Zustand.",
      "Engineered cross-platform mobile applications for iOS & Android utilizing React Native (Expo).",
    ],
  },
  {
    role: "Freelance Frontend Developer",
    company: "Independent",
    period: "Oct 2024 – Feb 2025",
    description: [
      "Architected and built a CRM system from scratch using React, TypeScript, Redux Toolkit, and REST APIs.",
      "Collaborated directy with clients to translate business requirements into high-performing technical solutions.",
    ],
  },
  {
    role: "Intern Frontend Developer",
    company: "Megacom",
    period: "May 2024 – Aug 2024",
    description: [
      "Optimized rendering performance by 30-40% using React memoization techniques and advanced Redux selectors.",
      "Contributed to code refactoring and maintenance of legacy features to meet modern standards.",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24 border-t border-border">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="mb-20">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">Experience</h2>
            <p className="text-xl text-muted-foreground w-full md:w-2/3">
              My professional journey in building robust software solutions.
            </p>
          </div>
        </ScrollReveal>

        <div className="flex flex-col gap-16">
          {experiences.map((exp, index) => (
            <ScrollReveal key={index} delay={0.1}>
              <div className="flex flex-col md:flex-row gap-6 md:gap-16">
                <div className="md:w-1/3 shrink-0">
                  <h3 className="text-2xl font-bold">{exp.role}</h3>
                  <div className="text-xl text-muted-foreground mt-1 mb-2">
                    @ {exp.company}
                  </div>
                  <div className="text-sm uppercase tracking-wider font-semibold text-muted-foreground/70">
                    {exp.period}
                  </div>
                </div>
                <div className="md:w-2/3">
                  <ul className="flex flex-col gap-4">
                    {exp.description.map((item, i) => (
                      <li key={i} className="text-lg text-foreground/90 leading-relaxed flex items-start gap-4">
                        <span className="text-border mt-2 rounded-full w-2 h-2 bg-muted-foreground shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
