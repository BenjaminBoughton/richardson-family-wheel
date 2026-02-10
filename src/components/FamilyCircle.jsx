import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import familyData from '../data/richardson_family_circle_data.json';
import { calculateCircularLayout } from '../utils/layoutAlgorithm';
import './FamilyCircle.css';

const FamilyCircle = () => {
  const svgRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 900, height: 900 });

  useEffect(() => {
    const handleResize = () => {
      const container = svgRef.current?.parentElement;
      if (container) {
        const size = Math.min(container.clientWidth, window.innerHeight - 150);
        setDimensions({ width: Math.max(size, 600), height: Math.max(size, 600) });
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!svgRef.current || dimensions.width === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const { width, height } = dimensions;
    const centerX = width / 2;
    const centerY = height / 2;
    const outerRadius = Math.min(width, height) / 2 - 30;
    const innerRadius = 70;

    // Calculate layout
    const layout = calculateCircularLayout(familyData.tree, innerRadius, outerRadius);

    // Main centered group
    const g = svg.append('g')
      .attr('transform', `translate(${centerX},${centerY})`);

    // D3 arc generator for wedges
    const arcGen = d3.arc()
      .innerRadius(d => d.innerRadius)
      .outerRadius(d => d.outerRadius)
      .startAngle(d => d.startAngle)
      .endAngle(d => d.endAngle);

    // --- Draw generation ring borders ---
    for (let gen = 0; gen <= layout.maxGeneration; gen++) {
      const r = innerRadius + (gen + 1) * layout.ringHeight;
      g.append('circle')
        .attr('r', r)
        .attr('fill', 'none')
        .attr('stroke', '#000')
        .attr('stroke-width', 1);
    }

    // --- Draw wedges (cell borders) ---
    g.selectAll('.wedge')
      .data(layout.positions)
      .join('path')
      .attr('class', 'wedge')
      .attr('d', arcGen)
      .attr('fill', 'none')
      .attr('stroke', '#000')
      .attr('stroke-width', 0.5);

    // --- Draw radial dividing lines ---
    // For each person, draw a line at their startAngle from inner to outer radius
    layout.positions.forEach(d => {
      const x1 = Math.cos(d.startAngle - Math.PI / 2) * d.innerRadius;
      const y1 = Math.sin(d.startAngle - Math.PI / 2) * d.innerRadius;
      const x2 = Math.cos(d.startAngle - Math.PI / 2) * d.outerRadius;
      const y2 = Math.sin(d.startAngle - Math.PI / 2) * d.outerRadius;
      g.append('line')
        .attr('x1', x1).attr('y1', y1)
        .attr('x2', x2).attr('y2', y2)
        .attr('stroke', '#000')
        .attr('stroke-width', 0.5);
    });

    // --- Draw person names ---
    g.selectAll('.person-label')
      .data(layout.positions)
      .join('text')
      .attr('class', 'person-label')
      .attr('transform', d => {
        return `translate(${d.x},${d.y}) rotate(${d.textRotation})`;
      })
      .attr('text-anchor', d => d.textAnchor)
      .attr('dominant-baseline', 'central')
      .attr('font-size', d => {
        // Scale font size based on generation (outer = smaller)
        const sizes = [11, 9, 7.5, 6.5, 5.5, 5];
        return `${sizes[Math.min(d.generation, sizes.length - 1)]}px`;
      })
      .attr('font-family', 'Georgia, serif')
      .text(d => d.name || '');

    // --- Center circle with root couple ---
    g.append('circle')
      .attr('r', innerRadius)
      .attr('fill', '#fff')
      .attr('stroke', '#000')
      .attr('stroke-width', 2);

    // Root couple names - curved along arc
    const coupleNames = [
      { text: familyData.metadata.root_couple.husband, dy: -12 },
      { text: familyData.metadata.root_couple.wife, dy: 12 },
    ];

    coupleNames.forEach(({ text, dy }) => {
      g.append('text')
        .attr('x', 0)
        .attr('y', dy)
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'central')
        .attr('font-size', '11px')
        .attr('font-weight', 'bold')
        .attr('font-family', 'Georgia, serif')
        .text(text);
    });

  }, [dimensions]);

  return (
    <div className="family-circle-container">
      <svg
        ref={svgRef}
        className="family-circle-svg"
        width={dimensions.width}
        height={dimensions.height}
        viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
      />
    </div>
  );
};

export default FamilyCircle;
