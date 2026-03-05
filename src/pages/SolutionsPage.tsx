import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronRight, Zap, Shield, Globe, BarChart3, Layers, Lock, Cpu, Database, Activity, Code, Target, TrendingUp } from 'lucide-react';
import { Button, Card, SectionTitle, MetricBlock } from '../components/Layout';
import { Page } from '../types';

// --- Solutions Overview Page ---

export const SolutionsPage = ({ onPageChange }: { onPageChange: (p: Page) => void }) => {
  const solutions = [
    {
      id: 'cloud',
      title: "Cloud Infrastructure & DevOps",
      problem: "Fragmented infrastructure leading to deployment bottlenecks and scaling failures.",
      approach: "Engineering resilient, automated cloud ecosystems using Infrastructure as Code (IaC).",
      tools: ["AWS", "Kubernetes", "Terraform", "GitHub Actions"],
      outcomes: "99.99% uptime, 4x faster deployment cycles."
    },
    {
      id: 'crm',
      title: "CRM & Automation Architecture",
      problem: "Disconnected customer data and manual sales/marketing workflows.",
      approach: "Unified customer lifecycle architecture with deep platform integrations.",
      tools: ["Salesforce", "HubSpot", "Segment", "Zapier"],
      outcomes: "35% increase in lead velocity, unified data source."
    },
    {
      id: 'dashboards',
      title: "Enterprise Dashboards",
      problem: "Critical business data trapped in static spreadsheets and siloed apps.",
      approach: "Real-time, unified business intelligence systems for executive decision making.",
      tools: ["Tableau", "Looker", "PowerBI", "Custom React"],
      outcomes: "Real-time visibility into all KPIs, 20+ hours saved weekly."
    },
    {
      id: 'product',
      title: "Product & SaaS Development",
      problem: "Slow time-to-market and technical debt in core product engineering.",
      approach: "High-performance full-stack engineering with scalable architecture.",
      tools: ["React", "Node.js", "PostgreSQL", "Redis"],
      outcomes: "Scalable product foundation, rapid feature iteration."
    },
    {
      id: 'cro',
      title: "Conversion Optimization Systems",
      problem: "Suboptimal user journeys leading to high churn and low LTV.",
      approach: "Data-driven behavioral architecture and automated optimization loops.",
      tools: ["Amplitude", "Mixpanel", "Optimizely", "Hotjar"],
      outcomes: "22% increase in conversion rate, improved user retention."
    },
    {
      id: 'data',
      title: "Data Engineering & Analytics",
      problem: "Inconsistent data quality and slow reporting pipelines.",
      approach: "Robust ETL/ELT pipelines and enterprise data warehousing.",
      tools: ["Snowflake", "dbt", "Airflow", "Fivetran"],
      outcomes: "Clean, reliable data for all stakeholders, automated reporting."
    }
  ];

  return (
    <main className="pt-32">
      <section className="py-24 border-b border-white/5">
        <div className="container-custom">
          <SectionTitle 
            subtitle="Our Capabilities"
            title="Integrated Systems. Not Disconnected Services."
            description="We engineer the technical foundations that allow enterprises to scale without friction."
          />
        </div>
      </section>

      {solutions.map((solution, i) => (
        <section key={solution.id} className={`section-padding ${i % 2 === 1 ? 'bg-surface/30' : ''}`}>
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
              <div className="lg:col-span-5">
                <h2 className="mb-8">{solution.title}</h2>
                <div className="space-y-8">
                  <div>
                    <h4 className="text-accent-blue text-sm font-bold uppercase tracking-widest mb-2">The Problem</h4>
                    <p className="text-sm">{solution.problem}</p>
                  </div>
                  <div>
                    <h4 className="text-accent-blue text-sm font-bold uppercase tracking-widest mb-2">Architecture Approach</h4>
                    <p className="text-sm">{solution.approach}</p>
                  </div>
                  <div>
                    <h4 className="text-accent-blue text-sm font-bold uppercase tracking-widest mb-2">Outcomes</h4>
                    <p className="text-sm font-semibold text-white">{solution.outcomes}</p>
                  </div>
                </div>
                <Button variant="primary" className="mt-12" onClick={() => onPageChange('audit')}>
                  Book Audit for this Solution
                </Button>
              </div>
              <div className="lg:col-span-7">
                <Card className="h-full flex flex-col justify-between">
                  <div className="mb-12">
                    <h4 className="text-sm font-bold uppercase tracking-widest mb-6 opacity-50">Tech Stack Used</h4>
                    <div className="flex flex-wrap gap-4">
                      {solution.tools.map(tool => (
                        <span key={tool} className="px-4 py-2 bg-white/5 rounded-lg text-sm border border-white/10">{tool}</span>
                      ))}
                    </div>
                  </div>
                  <div className="aspect-video bg-zinc-800 rounded-lg overflow-hidden relative">
                    <img 
                      src={`https://picsum.photos/seed/${solution.id}/800/450`} 
                      alt={solution.title} 
                      className="absolute inset-0 w-full h-full object-cover opacity-40"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Layers className="w-12 h-12 text-accent-blue opacity-50" />
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>
      ))}
    </main>
  );
};

// --- Industries Overview Page ---

export const IndustriesPage = ({ onPageChange }: { onPageChange: (p: Page) => void }) => {
  const industries = [
    { id: 'd2c', title: "D2C & Ecommerce", desc: "Scaling high-volume transaction systems and unified customer data." },
    { id: 'saas', title: "SaaS & Startups", desc: "Engineering the foundation for rapid growth and product-led scale." },
    { id: 'agencies', title: "Agencies", desc: "Automating delivery systems and multi-client reporting architecture." },
    { id: 'enterprise', title: "Enterprise Operations", desc: "Modernizing legacy systems and architecting global infrastructure." },
    { id: 'fintech', title: "FinTech", desc: "Secure, compliant, and high-performance financial systems architecture." },
    { id: 'healthtech', title: "HealthTech", desc: "HIPAA-compliant data ecosystems and patient experience systems." }
  ];

  return (
    <main className="pt-32">
      <section className="py-24">
        <div className="container-custom">
          <SectionTitle 
            subtitle="Vertical Expertise"
            title="Architected for High-Complexity Industries"
            description="We specialize in industries where system failure is not an option and complexity is a constant."
            centered
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry) => (
              <Card key={industry.id} className="group cursor-pointer" onClick={() => onPageChange('industry-detail')}>
                <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-6 group-hover:bg-accent-blue/20 transition-colors">
                  <Target className="w-6 h-6 text-accent-blue" />
                </div>
                <h3 className="text-xl mb-4">{industry.title}</h3>
                <p className="text-sm mb-8">{industry.desc}</p>
                <div className="flex items-center gap-2 text-accent-blue text-sm font-bold">
                  View Industry Model <ChevronRight className="w-4 h-4" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface/30">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <h2 className="mb-8">Why Industry Context Matters.</h2>
              <p className="mb-8">
                A SaaS architecture is fundamentally different from a FinTech ecosystem. We bring deep vertical knowledge to every project, ensuring your architecture meets specific regulatory, performance, and operational requirements.
              </p>
              <ul className="space-y-4">
                {[
                  "Regulatory Compliance (SOC2, HIPAA, GDPR)",
                  "Industry-Specific Data Models",
                  "Vertical-Specific Integration Patterns",
                  "Operational Workflow Alignment"
                ].map(item => (
                  <li key={item} className="flex items-center gap-3 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent-blue" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-card p-12">
              <MetricBlock value="15" suffix="+" label="Industries Served" />
              <div className="h-px bg-white/10 my-8" />
              <MetricBlock value="250" suffix="M+" label="Transaction Volume Managed" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
