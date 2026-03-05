import { Page } from '../types';

export interface SearchResult {
  id: string;
  title: string;
  description: string;
  type: 'page' | 'article' | 'case-study' | 'service';
  page: Page;
  category?: string;
}

const SEARCH_INDEX: SearchResult[] = [
  {
    id: '1',
    title: 'Cloud & DevOps Architecture',
    description: 'Scalable infrastructure and automated deployment pipelines for enterprise systems.',
    type: 'service',
    page: 'solutions',
    category: 'Solutions'
  },
  {
    id: '2',
    title: 'CRM Ecosystem Integration',
    description: 'Connecting Salesforce, HubSpot, and custom CRM solutions into a unified data flow.',
    type: 'service',
    page: 'solutions',
    category: 'Solutions'
  },
  {
    id: '3',
    title: 'Data Engineering & Analytics',
    description: 'Building robust data pipelines and real-time analytics dashboards.',
    type: 'service',
    page: 'solutions',
    category: 'Solutions'
  },
  {
    id: '4',
    title: 'Financial Services Transformation',
    description: 'Modernizing legacy banking systems with secure, high-performance architecture.',
    type: 'case-study',
    page: 'case-studies',
    category: 'Industries'
  },
  {
    id: '5',
    title: 'The Future of Microservices',
    description: 'Why monolithic systems are making a comeback in specific enterprise contexts.',
    type: 'article',
    page: 'insights',
    category: 'Insights'
  },
  {
    id: '6',
    title: 'Architecture Audit Methodology',
    description: 'Our proprietary 4-step process for auditing complex digital ecosystems.',
    type: 'page',
    page: 'methodology',
    category: 'Process'
  },
  {
    id: '7',
    title: 'Retail Supply Chain Optimization',
    description: 'How we reduced latency in a global retail inventory system by 40%.',
    type: 'case-study',
    page: 'case-studies',
    category: 'Case Studies'
  },
  {
    id: '8',
    title: 'SaaS Platform Scalability',
    description: 'Architecting for 10x growth without compromising on reliability or security.',
    type: 'article',
    page: 'insights',
    category: 'Insights'
  }
];

export const searchContent = (query: string): SearchResult[] => {
  if (!query.trim()) return [];
  
  const lowerQuery = query.toLowerCase();
  return SEARCH_INDEX.filter(item => 
    item.title.toLowerCase().includes(lowerQuery) || 
    item.description.toLowerCase().includes(lowerQuery) ||
    item.category?.toLowerCase().includes(lowerQuery)
  );
};
