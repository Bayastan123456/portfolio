import { ScrollReveal } from "../ScrollReveal";

const skillCategories = [
  {
    category: "Frontend",
    skills: "JavaScript (ES6+), TypeScript, React, Next.js",
  },
  {
    category: "State / Data",
    skills: "Redux Toolkit, Zustand, React Query, Axios",
  },
  {
    category: "Styling",
    skills: "Tailwind CSS, Material UI, Ant Design, SCSS/Sass, Styled-components, Framer Motion",
  },
  {
    category: "Backend",
    skills: "Node.js, Express, PostgreSQL, MongoDB, Prisma, REST API",
  },
  {
    category: "Mobile",
    skills: "React Native (Expo / CLI)",
  },
  {
    category: "DevOps / Tools",
    skills: "Git, GitHub, CI/CD, Vite",
  },
  {
    category: "Methodologies",
    skills: "Agile, Scrum, Kanban, Waterfall, Taiga",
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="absolute inset-0 bg-linear-to-b from-transparent to-accent/5 pointer-events-none" />
      <div className="container mx-auto px-6 relative z-10">
        <ScrollReveal>
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">Tech Stack</h2>
            <p className="text-xl text-muted-foreground w-full md:w-2/3">
              Technologies and tools I use to build scalable, high-performance applications.
            </p>
          </div>
        </ScrollReveal>
        
        <div className="flex flex-col gap-6 max-w-4xl">
          {skillCategories.map((item, index) => (
            <ScrollReveal key={item.category} delay={index * 0.05} yOffset={10}>
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-8 py-4 border-b border-border/50 hover:bg-muted/20 px-4 -mx-4 rounded-lg transition-colors group">
                <div className="sm:w-48 shrink-0">
                  <h3 className="text-lg font-bold text-accent group-hover:text-blue-400 transition-colors">
                    {item.category}
                  </h3>
                </div>
                <div className="flex-1">
                  <p className="text-lg text-foreground/90 leading-relaxed font-medium">
                    {item.skills}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
