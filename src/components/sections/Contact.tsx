import { ScrollReveal } from "../ScrollReveal";

const contacts = [
  { label: "EMAIL", value: "abakirovbayastan@gmail.com", href: "mailto:abakirovbayastan@gmail.com" },
  { label: "TELEGRAM", value: "@bayastan", href: "https://t.me/bayastan67" },
  { label: "LINKEDIN", value: "linkedin.com/in/bayastan", href: "https://www.linkedin.com/in/bayastan-abakirov-70387a27a" },
  { label: "GITHUB", value: "github.com/bayastan", href: "https://github.com/bayastan123456" },
];

export function Contact() {
  return (
    <section id="contact" className="py-32 relative"> 
      <div className="absolute inset-0 bg-linear-to-b from-transparent to-accent/5 pointer-events-none" />
      <div className="container mx-auto px-6 relative z-10">
        <ScrollReveal>
          <div className="mb-16">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-foreground text-left">
              Контакты
            </h2>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-2 border border-border/50 bg-background/50 backdrop-blur-sm">
            {contacts.map((contact, index) => (
              <a
                key={contact.label}
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex flex-col p-8 md:p-10 group hover:bg-muted/10 transition-colors
                  ${index < 2 ? "border-b border-border/50" : ""}
                  ${index % 2 === 0 ? "md:border-r border-border/50" : ""}
                `}
              >
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground/70 mb-4">
                  {contact.label}
                </span>
                <span className="text-lg md:text-xl font-mono font-medium text-cyan-400 group-hover:text-cyan-300 drop-shadow-[0_0_8px_rgba(34,211,238,0.2)] transition-colors">
                  {contact.value}
                </span>
              </a>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
