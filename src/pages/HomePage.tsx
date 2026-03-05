import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ChevronRight, Zap, Shield, Globe, BarChart3, Layers, Lock, Cpu, Database, Activity, Code } from 'lucide-react';
import { Button, Card, SectionTitle, MetricBlock, FrameworkStep } from '../components/Layout';
import { EcosystemDiagram } from '../components/EcosystemDiagram';
import { Page } from '../types';

export const HomePage = ({ onPageChange }: { onPageChange: (p: Page) => void }) => {
  const [activeStep, setActiveStep] = useState<number | null>(0);
  const heroRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);

  return (
    <main>
      {/* Hero Section */}
      <section ref={heroRef} className="relative pt-48 pb-32 overflow-hidden">
        {/* Parallax Background Image */}
        <motion.div 
          style={{ y }}
          className="absolute inset-0 -z-20 opacity-[0.03] pointer-events-none"
        >
          <img 
            src="https://picsum.photos/seed/architecture/1920/1080" 
            alt="Background Architecture" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-accent-blue/5 to-transparent -z-10" />
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7">
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-accent-blue font-display font-medium tracking-[0.2em] uppercase text-sm mb-6 block"
              >
                Systems Architect & Transformation Authority
              </motion.span>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mb-8"
              >
                Architecting the <br />
                <span className="gradient-text italic">Digital Ecosystem</span> <br />
                of Enterprise.
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl mb-12 max-w-xl"
              >
                We don't just build software. We engineer the integrated systems architecture that powers high-complexity digital organizations.
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-6"
              >
                <Button variant="primary" onClick={() => onPageChange('audit')}>
                  Book Architecture Audit <ArrowRight className="w-5 h-5" />
                </Button>
                <Button variant="secondary" onClick={() => onPageChange('solutions')}>
                  Explore Solutions
                </Button>
              </motion.div>
            </div>
            
            <div className="lg:col-span-5 relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="relative"
              >
                <div className="glass-card p-6 relative z-10 overflow-hidden">
                  <EcosystemDiagram />
                </div>
                {/* Decorative elements */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent-blue/20 blur-[80px] rounded-full" />
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent-indigo/20 blur-[80px] rounded-full" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Structural Inefficiencies */}
      <section className="section-padding bg-surface/30">
        <div className="container-custom">
          <SectionTitle 
            subtitle="The Problem"
            title="Disconnected systems are the silent killer of enterprise growth."
            description="Most organizations suffer from 'Tool Sprawl'—a fragmented landscape of isolated services that create data silos, operational friction, and technical debt."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Data Fragmentation", desc: "Critical business intelligence trapped in isolated silos across the organization." },
              { title: "Operational Friction", desc: "Manual processes bridging the gaps between disconnected software platforms." },
              { title: "Scale Paralysis", desc: "Infrastructure that breaks under the weight of increased complexity and volume." }
            ].map((item, i) => (
              <Card key={i}>
                <h3 className="text-xl mb-4">{item.title}</h3>
                <p className="text-sm">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 5-Layer Framework */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            <div>
              <SectionTitle 
                subtitle="Our Methodology"
                title="The 5-Layer Digital Architecture Framework™"
                description="A systematic approach to engineering high-performance digital ecosystems."
              />
              <div className="space-y-2">
                {[
                  { title: "Strategy Layer", content: "Defining the business objectives and mapping the technical requirements to achieve them." },
                  { title: "Experience Layer", content: "Engineering the interfaces where users interact with your digital ecosystem." },
                  { title: "Systems Layer", content: "The core infrastructure and platforms that power your operations." },
                  { title: "Automation Layer", content: "Eliminating manual friction through intelligent, cross-platform workflows." },
                  { title: "Optimization Layer", content: "Continuous data-driven refinement of the entire ecosystem performance." }
                ].map((step, i) => (
                  <FrameworkStep 
                    key={i}
                    number={`0${i + 1}`}
                    title={step.title}
                    content={step.content}
                    isOpen={activeStep === i}
                    onToggle={() => setActiveStep(activeStep === i ? null : i)}
                  />
                ))}
              </div>
            </div>
            <div className="hidden lg:flex items-center justify-center">
              <div className="relative w-full aspect-square max-w-md">
                <div className="absolute inset-0 border border-text-main/5 rounded-full animate-[spin_20s_linear_infinite]" />
                <div className="absolute inset-10 border border-text-main/10 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                <div className="absolute inset-20 border border-text-main/20 rounded-full animate-[spin_10s_linear_infinite]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Layers className="w-20 h-20 text-accent-blue" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="section-padding bg-surface/30">
        <div className="container-custom">
          <SectionTitle 
            subtitle="Core Solutions"
            title="Integrated Systems. Not Disconnected Services."
            centered
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <Cpu />, title: "Cloud Infrastructure", desc: "Scalable, resilient DevOps and cloud architecture." },
              { icon: <Activity />, title: "CRM & Automation", desc: "End-to-end customer lifecycle architecture." },
              { icon: <BarChart3 />, title: "Enterprise Dashboards", desc: "Unified business intelligence systems." },
              { icon: <Code />, title: "Product Development", desc: "High-performance SaaS and product engineering." },
              { icon: <Zap />, title: "Conversion Systems", desc: "Data-driven growth and optimization architecture." },
              { icon: <Database />, title: "Data Engineering", desc: "Enterprise data pipelines and analytics." }
            ].map((item, i) => (
              <Card key={i} className="group">
                <div className="w-12 h-12 rounded-lg bg-text-main/5 flex items-center justify-center mb-6 group-hover:bg-accent-blue/20 transition-colors">
                  {React.cloneElement(item.icon as React.ReactElement, { className: "w-6 h-6 text-accent-blue" })}
                </div>
                <h3 className="text-xl mb-4">{item.title}</h3>
                <p className="text-sm mb-6">{item.desc}</p>
                <button onClick={() => onPageChange('solutions')} className="text-accent-blue text-sm font-bold flex items-center gap-2 hover:gap-3 transition-all">
                  View Solution <ChevronRight className="w-4 h-4" />
                </button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Case Study */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="glass-card overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-12 md:p-16">
                <span className="text-accent-blue font-display font-medium tracking-widest uppercase text-sm mb-6 block">
                  Featured Case Study
                </span>
                <h2 className="mb-8">Transforming Global Logistics for GlobalPort.</h2>
                <div className="grid grid-cols-2 gap-8 mb-12">
                  <MetricBlock value="42" suffix="%" label="Efficiency Gain" />
                  <MetricBlock value="12" suffix="M" label="Annual Savings" />
                </div>
                <Button variant="primary" onClick={() => onPageChange('case-study-detail')}>
                  Read Full Case Study <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
              <div className="bg-zinc-800 relative min-h-[400px]">
                <img 
                  src="https://picsum.photos/seed/logistics/1200/800" 
                  alt="Case Study" 
                  className="absolute inset-0 w-full h-full object-cover opacity-60"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Governance */}
      <section className="section-padding bg-surface/30">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <SectionTitle 
                subtitle="Trust & Governance"
                title="Enterprise-grade security and stability."
                description="We adhere to the highest standards of data governance, security, and infrastructure stability."
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { icon: <Lock />, title: "SOC2 Compliant", desc: "Rigorous security standards." },
                  { icon: <Shield />, title: "99.99% SLA", desc: "Guaranteed uptime." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="text-accent-blue">{item.icon}</div>
                    <div>
                      <h4 className="font-bold mb-1">{item.title}</h4>
                      <p className="text-xs">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-8 opacity-30 grayscale">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-12 bg-text-main/10 rounded flex items-center justify-center font-bold text-xs uppercase tracking-widest">
                  Partner {i + 1}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="bg-gradient-to-br from-accent-blue to-accent-indigo rounded-[32px] p-12 md:p-24 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10">
              <h2 className="text-white text-4xl md:text-6xl mb-8 max-w-3xl mx-auto">
                Stop building features. Start architecting systems.
              </h2>
              <p className="text-white/80 text-xl mb-12 max-w-xl mx-auto">
                Get a comprehensive audit of your digital ecosystem and discover the structural inefficiencies holding you back.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                <Button variant="secondary" className="bg-black text-white border-none hover:bg-black/80" onClick={() => onPageChange('audit')}>
                  Book Architecture Audit
                </Button>
                <Button variant="ghost" className="border border-white/20 text-white hover:bg-white/10" onClick={() => onPageChange('contact')}>
                  Speak with an Architect
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
