import { ArrowDown } from "lucide-react";
import { ScrollReveal } from "../ScrollReveal";

export function Hero() {
  return (
    <section className="min-h-[90vh] flex flex-col justify-center relative pt-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl relative z-10">
          <ScrollReveal>
            <div className="inline-block px-4 py-1.5 rounded-full border border-accent/20 bg-accent/5 text-accent font-medium text-sm tracking-wide mb-6">
              Welcome to my portfolio
            </div>
          </ScrollReveal>
          
          <ScrollReveal delay={0.1}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.1] mb-8 text-foreground drop-shadow-sm">
              Frontend Engineer.
              <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-accent via-blue-400 to-purple-400">Building digital experiences.</span>
            </h1>
          </ScrollReveal>
          
          <ScrollReveal delay={0.2}>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed mb-10 font-medium">
              Based in Bishkek, Kyrgyzstan. I specialize in modern web and mobile applications
              with a focus on clean code, solid architecture, and high-quality user experiences.
            </p>
          </ScrollReveal>
          
          <ScrollReveal delay={0.3}>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a
                href="#projects"
                className="w-full sm:w-auto text-center bg-accent text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-600 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all duration-300"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="w-full sm:w-auto text-center px-8 py-4 rounded-full font-semibold border border-border hover:border-accent hover:text-accent transition-all duration-300 backdrop-blur-sm bg-background/30"
              >
                Let's Talk
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
      
      <ScrollReveal
        delay={0.6}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer opacity-70 hover:opacity-100 hover:text-accent transition-colors"
        yOffset={0}
      >
        <ArrowDown className="w-8 h-8" />
      </ScrollReveal>
    </section>
  );
}
