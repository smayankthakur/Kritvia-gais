import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ChevronRight, Zap, Shield, Globe, BarChart3, Layers, Lock, Cpu, Database, Activity, Code, Target, TrendingUp, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button, Card, SectionTitle, MetricBlock, FrameworkStep } from '../components/Layout';
import { Page } from '../types';

// --- Methodology Page ---

export const MethodologyPage = ({ onPageChange }: { onPageChange: (p: Page) => void }) => {
  const [activeStep, setActiveStep] = useState<number | null>(0);

  const layers = [
    {
      title: "Strategy Layer",
      purpose: "Aligning technical architecture with business growth objectives.",
      tools: ["Business Model Canvas", "System Mapping", "ROI Projection"],
      deliverables: "Architecture Roadmap, Technical Specification Document."
    },
    {
      title: "Experience Layer",
      purpose: "Optimizing the user-system interface for maximum efficiency.",
      tools: ["React", "Framer Motion", "Tailwind CSS"],
      deliverables: "High-Performance UI/UX, Design System, Component Library."
    },
    {
      title: "Systems Layer",
      purpose: "Engineering the core infrastructure and platform foundations.",
      tools: ["AWS/GCP", "Kubernetes", "PostgreSQL"],
      deliverables: "Cloud Infrastructure, Database Architecture, API Ecosystem."
    },
    {
      title: "Automation Layer",
      purpose: "Eliminating operational friction through intelligent workflows.",
      tools: ["n8n", "Zapier", "Custom Microservices"],
      deliverables: "Automated Workflows, Cross-Platform Sync, Event-Driven Logic."
    },
    {
      title: "Optimization Layer",
      purpose: "Continuous data-driven refinement of ecosystem performance.",
      tools: ["Amplitude", "Mixpanel", "Custom Analytics"],
      deliverables: "Performance Dashboards, A/B Testing Framework, Growth Loops."
    }
  ];

  return (
    <main className="pt-32">
      <section className="py-24 border-b border-white/5">
        <div className="container-custom">
          <SectionTitle 
            subtitle="The Kritvia Way"
            title="The 5-Layer Digital Architecture Framework™"
            description="Our proprietary methodology for engineering high-complexity digital ecosystems that scale."
          />
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
            <div className="lg:col-span-7">
              <div className="space-y-4">
                {layers.map((layer, i) => (
                  <FrameworkStep 
                    key={i}
                    number={`0${i + 1}`}
                    title={layer.title}
                    content={layer.purpose}
                    isOpen={activeStep === i}
                    onToggle={() => setActiveStep(activeStep === i ? null : i)}
                  />
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                {activeStep !== null && (
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="glass-card p-12 sticky top-40"
                  >
                    <h3 className="text-3xl mb-8">{layers[activeStep].title}</h3>
                    <div className="space-y-8">
                      <div>
                        <h4 className="text-accent-blue text-sm font-bold uppercase tracking-widest mb-4">Tools & Technologies</h4>
                        <div className="flex flex-wrap gap-3">
                          {layers[activeStep].tools.map(tool => (
                            <span key={tool} className="px-3 py-1 bg-white/5 rounded-md text-xs border border-white/10">{tool}</span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-accent-blue text-sm font-bold uppercase tracking-widest mb-4">Key Deliverables</h4>
                        <p className="text-sm text-zinc-400">{layers[activeStep].deliverables}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

// --- Architecture Audit Page ---

export const AuditPage = ({ onPageChange }: { onPageChange: (p: Page) => void }) => {
  const [step, setStep] = useState(1);

  return (
    <main className="pt-32">
      <section className="py-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
            <div className="lg:col-span-5">
              <SectionTitle 
                subtitle="Architecture Audit"
                title="Identify the structural inefficiencies holding you back."
                description="In 30 minutes, we'll map your current ecosystem and identify the critical bottlenecks preventing your next stage of growth."
              />
              <ul className="space-y-6">
                {[
                  "Full System Map & Silo Identification",
                  "Technical Debt Assessment",
                  "Scalability Bottleneck Analysis",
                  "ROI-Focused Transformation Roadmap"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-accent-blue shrink-0" />
                    <span className="text-lg font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="lg:col-span-7">
              <Card className="p-12">
                <div className="flex justify-between mb-12">
                  {[1, 2, 3].map(s => (
                    <div key={s} className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${step >= s ? 'bg-accent-blue text-white' : 'bg-white/5 text-zinc-600'}`}>
                        {s}
                      </div>
                      <span className={`text-xs font-bold uppercase tracking-widest ${step >= s ? 'text-white' : 'text-zinc-600'}`}>
                        {s === 1 ? 'Context' : s === 2 ? 'Infrastructure' : 'Timeline'}
                      </span>
                    </div>
                  ))}
                </div>

                {step === 1 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <h3 className="text-2xl mb-8">Tell us about your organization</h3>
                    <div className="space-y-6">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-widest mb-2 text-zinc-500">Company Name</label>
                        <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent-blue" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-widest mb-2 text-zinc-500">Annual Revenue</label>
                        <select className="w-full bg-white/10 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent-blue">
                          <option>$1M - $10M</option>
                          <option>$10M - $50M</option>
                          <option>$50M - $250M</option>
                          <option>$250M+</option>
                        </select>
                      </div>
                      <Button variant="primary" className="w-full" onClick={() => setStep(2)}>Next Step</Button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <h3 className="text-2xl mb-8">Your current infrastructure</h3>
                    <div className="space-y-6">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-widest mb-2 text-zinc-500">Primary Cloud Provider</label>
                        <select className="w-full bg-white/10 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent-blue">
                          <option>AWS</option>
                          <option>GCP</option>
                          <option>Azure</option>
                          <option>On-Premise / Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-widest mb-2 text-zinc-500">Team Size (Engineering)</label>
                        <input type="number" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent-blue" />
                      </div>
                      <div className="flex gap-4">
                        <Button variant="secondary" className="flex-1" onClick={() => setStep(1)}>Back</Button>
                        <Button variant="primary" className="flex-2" onClick={() => setStep(3)}>Next Step</Button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <h3 className="text-2xl mb-8">Final Details</h3>
                    <div className="space-y-6">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-widest mb-2 text-zinc-500">Desired Timeline</label>
                        <select className="w-full bg-white/10 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent-blue">
                          <option>Immediate (Next 30 days)</option>
                          <option>Q1 / Q2</option>
                          <option>Planning for next year</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-widest mb-2 text-zinc-500">Primary Challenge</label>
                        <textarea className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent-blue h-32" placeholder="Describe your biggest technical bottleneck..."></textarea>
                      </div>
                      <Button variant="primary" className="w-full" onClick={() => alert('Audit Request Submitted.')}>Submit Audit Request</Button>
                    </div>
                  </motion.div>
                )}
              </Card>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

// --- Trust & Governance Page ---

export const TrustPage = () => (
  <main className="pt-32">
    <section className="py-24 border-b border-white/5">
      <div className="container-custom">
        <SectionTitle 
          subtitle="Enterprise Standards"
          title="Trust & Governance"
          description="We engineer for stability, security, and long-term operational excellence."
        />
      </div>
    </section>

    <section className="section-padding">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {[
            { title: "SLA & Infrastructure Stability", desc: "We provide a 99.99% uptime guarantee for all architected systems, backed by robust monitoring and automated failover protocols." },
            { title: "Security Standards", desc: "Our architectures adhere to SOC2, HIPAA, and GDPR standards by default. Security is not a layer; it is the foundation." },
            { title: "Data Governance", desc: "Clear data ownership, lineage, and compliance frameworks to ensure your most valuable asset remains secure and usable." },
            { title: "Deployment Methodology", desc: "Rigorous CI/CD pipelines with automated testing, staging environments, and blue-green deployment strategies." }
          ].map((item, i) => (
            <Card key={i}>
              <h3 className="text-2xl mb-6">{item.title}</h3>
              <p className="text-zinc-400">{item.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  </main>
);
