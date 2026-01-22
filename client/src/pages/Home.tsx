import { Button } from "@/components/ui/button";
import { ArrowRight, Github, Linkedin, Mail, ExternalLink } from "lucide-react";

/**
 * Design Philosophy: Executive Minimalism
 * - Clean, serious aesthetic with intentional whitespace
 * - Focus on content hierarchy and readability
 * - Subtle depth through shadows and spacing
 * - Professional typography with clear visual distinction
 */

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">AI</span>
            </div>
            <span className="font-semibold text-lg hidden sm:inline">Portfolio</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#experience" className="text-sm hover:text-primary transition-colors">Experience</a>
            <a href="#case-study" className="text-sm hover:text-primary transition-colors">Case Study</a>
            <a href="#contact" className="text-sm hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent dark:from-blue-950/20 dark:to-transparent pointer-events-none" />
        
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400" />
              AI Director & Architect
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
              Building intelligent systems for regulated industries
            </h1>
            
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl">
              Specialized in AI governance, medical AI systems, and enterprise-scale architecture. 
              Director-level experience shipping production AI in healthcare, with deep expertise in 
              GenAI, edge computing, and compliance-first design.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="gap-2">
                View My Work <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline">
                Download CV
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 sm:py-32 border-t border-border">
        <div className="container">
          <div className="mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Experience</h2>
            <p className="text-muted-foreground">Director-level roles in AI systems and healthcare technology</p>
          </div>

          <div className="space-y-8">
            {/* Experience Item 1 */}
            <div className="group p-6 rounded-lg border border-border hover:border-primary/50 hover:bg-muted/50 transition-all">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-lg font-semibold">Director of AI Systems</h3>
                  <p className="text-sm text-muted-foreground">Healthcare Technology Company</p>
                </div>
                <span className="text-sm text-muted-foreground">2022 - Present</span>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground mb-4">
                Leading AI architecture for regulated medical systems. Oversee governance frameworks, 
                model validation, and enterprise deployment strategies. Shipped production medical AI 
                serving 500K+ patients.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded">Medical AI</span>
                <span className="px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded">Governance</span>
                <span className="px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded">Architecture</span>
              </div>
            </div>

            {/* Experience Item 2 */}
            <div className="group p-6 rounded-lg border border-border hover:border-primary/50 hover:bg-muted/50 transition-all">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-lg font-semibold">Senior AI Engineer</h3>
                  <p className="text-sm text-muted-foreground">Enterprise AI Platform</p>
                </div>
                <span className="text-sm text-muted-foreground">2020 - 2022</span>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground mb-4">
                Built scalable ML infrastructure and GenAI integrations. Designed edge AI deployment 
                systems for healthcare devices. Led cross-functional teams on compliance and security.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded">GenAI</span>
                <span className="px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded">Edge Computing</span>
                <span className="px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded">Infrastructure</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Section */}
      <section id="case-study" className="py-20 sm:py-32 border-t border-border bg-muted/30">
        <div className="container">
          <div className="mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Featured Case Study</h2>
            <p className="text-muted-foreground">Medical AI System Architecture</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium mb-6">
                <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400" />
                Production System
              </div>
              
              <h3 className="text-2xl sm:text-3xl font-bold mb-6">
                SESHA Medical AI Platform
              </h3>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Architected and deployed a production medical AI system serving healthcare providers 
                and patients. The platform combines real-time inference, governance compliance, and 
                edge deployment for clinical environments.
              </p>

              <div className="space-y-4 mb-8">
                <div>
                  <h4 className="font-semibold text-sm mb-2">Key Achievements</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex gap-2">
                      <span className="text-primary">→</span>
                      <span>500K+ patients served with 99.9% uptime SLA</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">→</span>
                      <span>FDA compliance framework and validation protocols</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">→</span>
                      <span>Multi-model ensemble with real-time monitoring</span>
                    </li>
                  </ul>
                </div>
              </div>

              <Button className="gap-2">
                Read Full Case Study <ExternalLink className="w-4 h-4" />
              </Button>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg p-8 text-white h-96 flex flex-col justify-between">
              <div>
                <h4 className="text-sm font-semibold opacity-80 mb-4">System Architecture</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-white/50" />
                    <span>Real-time inference engine</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-white/50" />
                    <span>Governance & audit layer</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-white/50" />
                    <span>Edge deployment framework</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-white/50" />
                    <span>Compliance monitoring</span>
                  </div>
                </div>
              </div>
              <div className="text-xs opacity-70">
                Production system • Healthcare • Regulated
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-20 sm:py-32 border-t border-border">
        <div className="container">
          <div className="mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Core Expertise</h2>
            <p className="text-muted-foreground">Deep specialization in AI systems for regulated industries</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-lg border border-border">
              <h3 className="font-semibold mb-3">Medical AI & Governance</h3>
              <p className="text-sm text-muted-foreground">
                FDA compliance, clinical validation, model governance, and healthcare-specific architecture patterns.
              </p>
            </div>
            <div className="p-6 rounded-lg border border-border">
              <h3 className="font-semibold mb-3">GenAI & LLMs</h3>
              <p className="text-sm text-muted-foreground">
                Enterprise LLM integration, fine-tuning strategies, prompt engineering, and responsible AI practices.
              </p>
            </div>
            <div className="p-6 rounded-lg border border-border">
              <h3 className="font-semibold mb-3">Edge & Distributed Systems</h3>
              <p className="text-sm text-muted-foreground">
                Edge inference, model optimization, distributed deployment, and real-time processing at scale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 sm:py-32 border-t border-border bg-muted/30">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Let's Connect</h2>
            <p className="text-muted-foreground mb-8">
              Open to discussions about AI governance, medical AI systems, and leadership opportunities.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button size="lg" className="gap-2">
                <Mail className="w-4 h-4" />
                Send Email
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <Github className="w-4 h-4" />
                GitHub
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © 2026 AI Portfolio. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Privacy</a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Terms</a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
