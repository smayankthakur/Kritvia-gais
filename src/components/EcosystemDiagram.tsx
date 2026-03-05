import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { motion } from 'motion/react';

interface Node extends d3.SimulationNodeDatum {
  id: string;
  group: number;
  label: string;
  size: number;
}

interface Link extends d3.SimulationLinkDatum<Node> {
  value: number;
}

const DATA = {
  nodes: [
    { id: 'core', group: 1, label: 'Kritvia Core', size: 40 },
    // Layers
    { id: 'strategy', group: 2, label: 'Strategy Layer', size: 25 },
    { id: 'experience', group: 2, label: 'Experience Layer', size: 25 },
    { id: 'systems', group: 2, label: 'Systems Layer', size: 25 },
    { id: 'automation', group: 2, label: 'Automation Layer', size: 25 },
    { id: 'optimization', group: 2, label: 'Optimization Layer', size: 25 },
    // Services
    { id: 'cloud', group: 3, label: 'Cloud Infra', size: 15 },
    { id: 'crm', group: 3, label: 'CRM & Ops', size: 15 },
    { id: 'bi', group: 3, label: 'Unified BI', size: 15 },
    { id: 'saas', group: 3, label: 'SaaS Eng', size: 15 },
    { id: 'growth', group: 3, label: 'Growth Systems', size: 15 },
    { id: 'data', group: 3, label: 'Data Pipelines', size: 15 },
  ],
  links: [
    { source: 'core', target: 'strategy', value: 5 },
    { source: 'core', target: 'experience', value: 5 },
    { source: 'core', target: 'systems', value: 5 },
    { source: 'core', target: 'automation', value: 5 },
    { source: 'core', target: 'optimization', value: 5 },
    
    { source: 'strategy', target: 'experience', value: 2 },
    { source: 'experience', target: 'systems', value: 2 },
    { source: 'systems', target: 'automation', value: 2 },
    { source: 'automation', target: 'optimization', value: 2 },
    { source: 'optimization', target: 'strategy', value: 2 },

    { source: 'systems', target: 'cloud', value: 3 },
    { source: 'automation', target: 'crm', value: 3 },
    { source: 'optimization', target: 'bi', value: 3 },
    { source: 'experience', target: 'saas', value: 3 },
    { source: 'strategy', target: 'growth', value: 3 },
    { source: 'systems', target: 'data', value: 3 },
  ]
};

export const EcosystemDiagram: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 600, height: 600 });

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const { width } = containerRef.current.getBoundingClientRect();
        setDimensions({ width, height: width });
      }
    };

    updateDimensions();
    const observer = new ResizeObserver(updateDimensions);
    if (containerRef.current) observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!svgRef.current || dimensions.width === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const width = dimensions.width;
    const height = dimensions.height;

    const simulation = d3.forceSimulation<Node>(DATA.nodes as Node[])
      .force('link', d3.forceLink<Node, Link>(DATA.links as Link[]).id(d => d.id).distance(100))
      .force('charge', d3.forceManyBody().strength(-500))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide().radius(d => (d as Node).size + 10));

    const g = svg.append('g');

    // Add gradients
    const defs = svg.append('defs');
    const gradient = defs.append('radialGradient')
      .attr('id', 'node-gradient')
      .attr('cx', '50%')
      .attr('cy', '50%')
      .attr('r', '50%');
    
    gradient.append('stop')
      .attr('offset', '0%')
      .attr('stop-color', '#3b82f6');
    
    gradient.append('stop')
      .attr('offset', '100%')
      .attr('stop-color', '#1d4ed8');

    const link = g.append('g')
      .attr('stroke', 'currentColor')
      .attr('stroke-opacity', 0.2)
      .selectAll('line')
      .data(DATA.links)
      .join('line')
      .attr('stroke-width', d => Math.sqrt(d.value))
      .attr('class', 'text-accent-blue/30');

    const node = g.append('g')
      .selectAll('g')
      .data(DATA.nodes)
      .join('g')
      .call(d3.drag<SVGGElement, Node>()
        .on('start', dragstarted)
        .on('drag', dragged)
        .on('end', dragended) as any);

    node.append('circle')
      .attr('r', d => d.size)
      .attr('fill', d => d.group === 1 ? 'url(#node-gradient)' : d.group === 2 ? '#1e293b' : '#0f172a')
      .attr('stroke', d => d.group === 1 ? '#60a5fa' : '#334155')
      .attr('stroke-width', 2)
      .attr('class', 'cursor-pointer transition-all duration-300 hover:stroke-accent-blue');

    node.append('text')
      .text(d => d.label)
      .attr('x', 0)
      .attr('y', d => d.size + 15)
      .attr('text-anchor', 'middle')
      .attr('class', 'text-[10px] font-mono fill-text-main/60 pointer-events-none uppercase tracking-wider');

    // Add glow effect for core
    const coreNode = node.filter(d => d.id === 'core');
    coreNode.insert('circle', 'circle')
      .attr('r', 45)
      .attr('fill', '#3b82f6')
      .attr('opacity', 0.2)
      .attr('class', 'animate-pulse');

    simulation.on('tick', () => {
      link
        .attr('x1', d => (d.source as any).x)
        .attr('y1', d => (d.source as any).y)
        .attr('x2', d => (d.target as any).x)
        .attr('y2', d => (d.target as any).y);

      node
        .attr('transform', (d: any) => `translate(${d.x},${d.y})`);
    });

    function dragstarted(event: any) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      event.subject.fx = event.subject.x;
      event.subject.fy = event.subject.y;
    }

    function dragged(event: any) {
      event.subject.fx = event.x;
      event.subject.fy = event.y;
    }

    function dragended(event: any) {
      if (!event.active) simulation.alphaTarget(0);
      event.subject.fx = null;
      event.subject.fy = null;
    }

    // Zoom behavior
    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.5, 2])
      .on('zoom', (event) => {
        g.attr('transform', event.transform);
      });

    svg.call(zoom);

  }, [dimensions]);

  return (
    <div ref={containerRef} className="w-full aspect-square relative group">
      <div className="absolute inset-0 bg-accent-blue/5 rounded-full blur-3xl -z-10 group-hover:bg-accent-blue/10 transition-colors duration-700" />
      <svg
        ref={svgRef}
        width={dimensions.width}
        height={dimensions.height}
        className="w-full h-full"
        style={{ cursor: 'grab' }}
      />
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.2em] text-text-main/40 font-mono pointer-events-none">
        Interactive Ecosystem Architecture
      </div>
    </div>
  );
};
