import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "../ScrollReveal";

const projects = [
  {
    title: "CRM BSmart",
    type: "Business Software",
    description: "Современная CRM-система для управления покупками и продажами. Интеграция с ГНС, учет клиентов и товаров, полный контроль над сделками.",
    tech: ["React", "React-query", "Antd", "FSD", "TypeScript", "Chart.js"],
    link: "https://apps.bsmart.kg/auth",
  },
  {
    title: "🍷 Wine Catalog",
    type: "Pet Project",
    description: "Разработал полноценный e-commerce каталог с нуля. Реализовал авторизацию через Firebase Auth, корзину с управлением состоянием через Redux Toolkit, фильтрацию по каталогу, REST API через json-server. Адаптивный интерфейс на MUI + Styled-components.",
    tech: ["React", "Redux Toolkit", "Firebase", "Axios", "MUI", "Styled-components", "React Router"],
    link: "https://bayastan123456.github.io/vine2/",
  },
  {
    title: "Seleim Trade",
    type: "Business Software",
    description: "Разработал корпоративный лендинг для официального представителя DOORHAN — производственно-монтажной компании по продаже и установке ворот, рольставней, шлагбаумов и жалюзи. SSR через Next.js для быстрой загрузки и SEO.",
    tech: ["Next.js", "TypeScript", "Ant Design", "SASS", "Styled-components"],
    link: "https://avtovorota.kg/about/",
  },
  {
    title: "AtlaElectronic",
    type: "E-Commerce Platform",
    description: "A robust Server-Side Rendered (SSR) catalog application scaling for thousands of products, delivering optimized SEO and performance.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    link: "https://github.com/atlabyte/altairelectronics", 
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="absolute inset-0 bg-linear-to-t from-transparent to-accent/5 pointer-events-none" />
      <div className="container mx-auto px-6 relative z-10">
        <ScrollReveal>
          <div className="mb-20">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">Projects</h2>
            <p className="text-xl text-muted-foreground w-full md:w-2/3">
              Selected works demonstrating scalable architecture and precise UX implementation.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ScrollReveal key={project.title} delay={index * 0.1}>
              <div className="group border border-border bg-slate-900/40 backdrop-blur-sm p-8 h-full flex flex-col justify-between hover:bg-slate-800/60 transition-all duration-500 relative overflow-hidden rounded-2xl hover:border-accent/60 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]">
                
                {/* Glow Orb inside card top right */}
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-accent/20 rounded-full blur-2xl group-hover:bg-accent/40 transition-colors duration-500" />
                
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-6">
                    <div className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs uppercase tracking-wider font-bold mb-4">{project.type}</div>
                    <ArrowUpRight className="w-6 h-6 text-muted-foreground group-hover:text-accent group-hover:scale-110 transition-all transform duration-300" />
                  </div>
                  <h3 className="text-3xl font-bold mb-4 text-foreground group-hover:text-white transition-colors">{project.title}</h3>
                  <p className="text-lg text-foreground/70 leading-relaxed max-w-md">
                    {project.description}
                  </p>
                </div>
                
                <div className="mt-12 flex flex-wrap gap-2 relative z-10">
                  {project.tech.map((tech) => (
                    <span key={tech} className="text-xs font-semibold px-3 py-1.5 bg-background/80 border border-border/50 text-muted-foreground rounded-full group-hover:border-accent/30 transition-colors">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="absolute inset-0 z-20" aria-label={`View ${project.title} details`} />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
