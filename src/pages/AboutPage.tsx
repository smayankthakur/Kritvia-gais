import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronRight, Zap, Shield, Globe, BarChart3, Layers, Lock, Cpu, Database, Activity, Code, Target, TrendingUp, Mail, Linkedin, MapPin } from 'lucide-react';
import { Button, Card, SectionTitle, MetricBlock } from '../components/Layout';
import { Page } from '../types';

// --- About Page ---

export const AboutPage = ({ onPageChange }: { onPageChange: (p: Page) => void }) => (
  <main className="pt-32">
    <section className="py-24">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <SectionTitle 
              subtitle="Our Mission"
              title="Engineering the systems that power the future of enterprise."
              description="Kritvia was founded on a simple premise: complexity is the greatest obstacle to scale. We exist to eliminate that complexity through superior digital architecture."
            />
            <div className="space-y-8">
              <div>
                <h4 className="text-xl font-bold mb-4">Engineering Principles</h4>
                <p className="text-sm">We believe in modularity, resilience, and automation. Every system we architect is built to be self-healing, infinitely scalable, and deeply integrated.</p>
              </div>
              <Button variant="primary" onClick={() => onPageChange('contact')}>Join the Team</Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-6">
              <div className="aspect-[3/4] bg-zinc-800 rounded-2xl overflow-hidden">
                <img src="https://picsum.photos/seed/team1/600/800" alt="Team" className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
              </div>
              <div className="aspect-square bg-accent-blue/20 rounded-2xl flex items-center justify-center">
                <Layers className="w-12 h-12 text-accent-blue" />
              </div>
            </div>
            <div className="space-y-6 pt-12">
              <div className="aspect-square bg-zinc-800 rounded-2xl overflow-hidden">
                <img src="https://picsum.photos/seed/team2/600/600" alt="Team" className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
              </div>
              <div className="aspect-[3/4] bg-zinc-800 rounded-2xl overflow-hidden">
                <img src="https://picsum.photos/seed/office/600/800" alt="Office" className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
);

// --- Contact Page ---

export const ContactPage = () => (
  <main className="pt-32">
    <section className="py-24">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div>
            <SectionTitle 
              subtitle="Contact Us"
              title="Speak with a Systems Architect."
              description="Ready to transform your digital ecosystem? Let's discuss your current challenges and architectural goals."
            />
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-accent-blue">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold">Email</h4>
                  <p className="text-sm">architecture@kritvia.com</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-accent-blue">
                  <Linkedin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold">LinkedIn</h4>
                  <p className="text-sm">linkedin.com/company/kritvia</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-accent-blue">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold">Global Headquarters</h4>
                  <p className="text-sm">San Francisco, CA | London, UK</p>
                </div>
              </div>
            </div>
          </div>
          
          <Card className="p-12">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest mb-2 text-zinc-500">First Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent-blue" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest mb-2 text-zinc-500">Last Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent-blue" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest mb-2 text-zinc-500">Business Email</label>
                <input type="email" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent-blue" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest mb-2 text-zinc-500">Message</label>
                <textarea className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent-blue h-32"></textarea>
              </div>
              <Button variant="primary" className="w-full">Send Message</Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  </main>
);

// --- Insights Page ---

export const InsightsPage = ({ onPageChange }: { onPageChange: (p: Page) => void }) => (
  <main className="pt-32">
    <section className="py-24">
      <div className="container-custom">
        <SectionTitle 
          subtitle="Knowledge Hub"
          title="Insights on Ecosystem Architecture"
          description="Deep dives into the technical strategies and systems engineering powering modern enterprise."
        />
        
        <div className="flex gap-4 mb-12 overflow-x-auto pb-4 scrollbar-hide">
          {['All', 'Cloud', 'CRM', 'DevOps', 'Architecture', 'Automation'].map(filter => (
            <button key={filter} className="px-6 py-2 rounded-full border border-white/10 text-sm font-medium hover:bg-white/5 transition-colors whitespace-nowrap">
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "The Rise of Ecosystem Architecture", category: "Architecture", date: "Oct 12, 2025" },
            { title: "Scaling DevOps in Multi-Cloud Environments", category: "DevOps", date: "Sep 28, 2025" },
            { title: "Unified CRM: Beyond the API", category: "CRM", date: "Sep 15, 2025" },
            { title: "Data Engineering for Real-time Insights", category: "Architecture", date: "Aug 30, 2025" },
            { title: "Automating Enterprise Workflows", category: "Automation", date: "Aug 12, 2025" },
            { title: "The Future of Serverless Architecture", category: "Cloud", date: "Jul 24, 2025" }
          ].map((article, i) => (
            <Card key={i} className="group cursor-pointer" onClick={() => onPageChange('article')}>
              <div className="aspect-video bg-zinc-800 rounded-lg mb-6 overflow-hidden">
                <img src={`https://picsum.photos/seed/article${i}/600/400`} alt={article.title} className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
              </div>
              <span className="text-accent-blue text-xs font-bold uppercase tracking-widest mb-3 block">{article.category}</span>
              <h3 className="text-xl mb-4 group-hover:text-accent-blue transition-colors">{article.title}</h3>
              <div className="flex justify-between items-center text-xs text-zinc-500">
                <span>{article.date}</span>
                <span className="flex items-center gap-1">Read More <ChevronRight className="w-3 h-3" /></span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  </main>
);

// --- Case Studies Page ---

export const CaseStudiesPage = ({ onPageChange }: { onPageChange: (p: Page) => void }) => (
  <main className="pt-32">
    <section className="py-24">
      <div className="container-custom">
        <SectionTitle 
          subtitle="Success Stories"
          title="Proven Architectural Impact."
          description="Explore how we've transformed high-complexity digital ecosystems for global organizations."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { client: "GlobalPort", industry: "Logistics", metrics: "42% Efficiency Gain", image: "logistics" },
            { client: "FinStream", industry: "FinTech", metrics: "99.99% Uptime Achieved", image: "finance" },
            { client: "HealthHub", industry: "HealthTech", metrics: "HIPAA Compliance Secured", image: "health" },
            { client: "CloudScale", industry: "SaaS", metrics: "3x Faster Deployment", image: "tech" }
          ].map((study, i) => (
            <Card key={i} className="cursor-pointer overflow-hidden p-0" onClick={() => onPageChange('case-study-detail')}>
              <div className="grid grid-cols-1 md:grid-cols-2 h-full">
                <div className="p-10 flex flex-col justify-between relative z-10">
                  <div>
                    <span className="text-accent-blue text-xs font-bold uppercase tracking-widest mb-3 block">{study.industry}</span>
                    <h3 className="text-2xl md:text-3xl mb-4 group-hover:text-accent-blue transition-colors duration-300">{study.client}</h3>
                    <p className="text-sm text-text-muted mb-6 line-clamp-2">Complete ecosystem overhaul and cloud transformation for optimized performance.</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-xl font-display font-bold text-white">{study.metrics}</div>
                    <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-accent-blue group-hover:border-accent-blue transition-all duration-300">
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>
                <div className="bg-zinc-900 relative min-h-[240px] overflow-hidden">
                  <img src={`https://picsum.photos/seed/${study.image}/800/800`} alt={study.client} className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-110 group-hover:opacity-60 transition-all duration-700" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-l from-accent-blue/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  </main>
);
