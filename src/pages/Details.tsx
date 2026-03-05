import React from 'react';
import { ArrowLeft, CheckCircle2, Share2, Calendar, User, Tag, Linkedin } from 'lucide-react';
import { Button, Card, SectionTitle, MetricBlock } from '../components/Layout';
import { Page } from '../types';

export const CaseStudyDetail = ({ onPageChange }: { onPageChange: (p: Page) => void }) => (
  <main className="pt-32">
    <section className="py-24">
      <div className="container-custom">
        <button onClick={() => onPageChange('case-studies')} className="flex items-center gap-2 text-accent-blue mb-12 hover:gap-3 transition-all">
          <ArrowLeft className="w-4 h-4" /> Back to Case Studies
        </button>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-8">
            <span className="text-accent-blue text-sm font-bold uppercase tracking-widest mb-4 block">Logistics & Supply Chain</span>
            <h1 className="mb-8">Transforming Global Logistics for GlobalPort.</h1>
            <p className="text-xl mb-12 text-zinc-400">
              How we architected a unified digital ecosystem for a global logistics leader, resulting in a 42% efficiency gain and $12M in annual savings.
            </p>
            
            <div className="aspect-video bg-zinc-800 rounded-2xl mb-16 overflow-hidden">
              <img src="https://picsum.photos/seed/logistics/1200/800" alt="GlobalPort" className="w-full h-full object-cover opacity-60" referrerPolicy="no-referrer" />
            </div>

            <div className="space-y-12">
              <div>
                <h2 className="text-3xl mb-6">The Challenge</h2>
                <p className="mb-6">GlobalPort was struggling with a fragmented landscape of over 40 isolated software platforms. Data silos were preventing real-time visibility into the supply chain, leading to significant operational friction and missed revenue opportunities.</p>
              </div>
              <div>
                <h2 className="text-3xl mb-6">The Solution</h2>
                <p className="mb-6">We implemented the 5-Layer Digital Architecture Framework™, unifying their entire technical stack into a single, cohesive ecosystem. This included a custom cloud infrastructure, automated data pipelines, and a real-time executive dashboard.</p>
              </div>
              <div>
                <h2 className="text-3xl mb-6">Key Results</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <MetricBlock value="42" suffix="%" label="Efficiency Gain" />
                  <MetricBlock value="12" suffix="M" label="Annual Savings" />
                  <MetricBlock value="99.9" suffix="%" label="System Uptime" />
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-4">
            <div className="sticky top-40 space-y-8">
              <Card className="p-8">
                <h4 className="text-sm font-bold uppercase tracking-widest mb-6 opacity-50">Project Details</h4>
                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-500">Client</span>
                    <span className="font-bold">GlobalPort</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-500">Timeline</span>
                    <span className="font-bold">8 Months</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-500">Services</span>
                    <span className="font-bold">Cloud, Data, Automation</span>
                  </div>
                </div>
                <Button variant="primary" className="w-full mt-8" onClick={() => onPageChange('audit')}>Book Similar Audit</Button>
              </Card>
              
              <Card className="p-8">
                <h4 className="text-sm font-bold uppercase tracking-widest mb-6 opacity-50">Share</h4>
                <div className="flex gap-4">
                  <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent-blue/20 transition-colors"><Share2 className="w-4 h-4" /></button>
                  <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent-blue/20 transition-colors"><Linkedin className="w-4 h-4" /></button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
);

export const ArticleDetail = ({ onPageChange }: { onPageChange: (p: Page) => void }) => (
  <main className="pt-32">
    <section className="py-24">
      <div className="container-custom max-w-4xl">
        <button onClick={() => onPageChange('insights')} className="flex items-center gap-2 text-accent-blue mb-12 hover:gap-3 transition-all">
          <ArrowLeft className="w-4 h-4" /> Back to Insights
        </button>
        
        <div className="mb-12">
          <div className="flex items-center gap-6 mb-8 text-xs font-bold uppercase tracking-widest text-zinc-500">
            <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> Oct 12, 2025</span>
            <span className="flex items-center gap-2"><User className="w-4 h-4" /> By Marcus Thorne</span>
            <span className="flex items-center gap-2 text-accent-blue"><Tag className="w-4 h-4" /> Architecture</span>
          </div>
          <h1 className="mb-8">The Rise of Ecosystem Architecture: Why Features No Longer Matter.</h1>
          <p className="text-xl text-zinc-400 leading-relaxed">
            In the modern enterprise, the competitive advantage is no longer found in individual software features, but in the integrity and integration of the entire digital ecosystem.
          </p>
        </div>

        <div className="aspect-video bg-zinc-800 rounded-2xl mb-16 overflow-hidden">
          <img src="https://picsum.photos/seed/article0/1200/800" alt="Article" className="w-full h-full object-cover opacity-60" referrerPolicy="no-referrer" />
        </div>

        <article className="prose prose-invert prose-lg max-w-none">
          <p>The traditional approach to enterprise software has been one of accumulation. Organizations buy tools to solve specific problems, leading to what we call "Feature Bloat" and "System Sprawl."</p>
          <h2 className="text-2xl font-bold mt-12 mb-6 text-white">The Cost of Fragmentation</h2>
          <p>Every isolated tool added to an organization creates two new points of failure: the tool itself and the manual bridge required to connect it to the rest of the ecosystem.</p>
          <blockquote className="border-l-4 border-accent-blue pl-8 my-12 italic text-xl text-zinc-300">
            "The most expensive software is the one that doesn't talk to anything else."
          </blockquote>
          <h2 className="text-2xl font-bold mt-12 mb-6 text-white">The Architectural Shift</h2>
          <p>Leading enterprises are shifting their focus from "buying tools" to "engineering ecosystems." This requires a fundamental change in how we think about technical foundations.</p>
        </article>

        <div className="mt-24 pt-12 border-t border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-zinc-800 overflow-hidden">
                <img src="https://picsum.photos/seed/author/100/100" alt="Author" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div>
                <h4 className="font-bold">Marcus Thorne</h4>
                <p className="text-xs text-zinc-500">Chief Systems Architect, Kritvia</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Button variant="ghost" size="sm"><Share2 className="w-4 h-4" /> Share</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
);
