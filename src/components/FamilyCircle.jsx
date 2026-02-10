import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import familyData from '../data/richardson_family_circle_data.json';
import './FamilyCircle.css';

/**
 * FamilyCircle Component
 * 
 * Renders a circular family tree visualization using D3.js
 * Each generation is represented as a concentric ring
 * People are positioned radially with wedge divisions
 */
const FamilyCircle = () => {
  const svgRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      const container = svgRef.current?.parentElement;
      if (container) {
        setDimensions({
          width: container.clientWidth,
          height: container.clientHeight
        });
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Render the circular family tree
  useEffect(() => {
    if (!svgRef.current || dimensions.width === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove(); // Clear previous render

    const width = dimensions.width;
    const height = dimensions.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 2 - 50;

    // Create main group centered in SVG
    const g = svg
      .append('g')
      .attr('transform', `translate(${centerX},${centerY})`);

    // TODO: Implement circular layout algorithm
    // For now, just show a placeholder

    // Draw center circle
    g.append('circle')
      .attr('cx', 0)
      .attr('cy', 0)
      .attr('r', 80)
      .attr('fill', 'none')
      .attr('stroke', '#000000')
      .attr('stroke-width', 2);

    // Add center text
    g.append('text')
      .attr('x', 0)
      .attr('y', -10)
      .attr('text-anchor', 'middle')
      .attr('font-size', '14px')
      .attr('font-weight', 'bold')
      .text('James Clement Richardson Jr.');

    g.append('text')
      .attr('x', 0)
      .attr('y', 10)
      .attr('text-anchor', 'middle')
      .attr('font-size', '14px')
      .attr('font-weight', 'bold')
      .text('Sarah Annis Withenbury');

    // Draw generation rings (placeholder)
    const generations = Object.keys(familyData.people_by_generation).length;
    const ringSpacing = (radius - 80) / generations;

    for (let i = 1; i <= generations; i++) {
      g.append('circle')
        .attr('cx', 0)
        .attr('cy', 0)
        .attr('r', 80 + i * ringSpacing)
        .attr('fill', 'none')
        .attr('stroke', '#cccccc')
        .attr('stroke-width', 1);
    }

    // Add development message
    g.append('text')
      .attr('x', 0)
      .attr('y', radius + 30)
      .attr('text-anchor', 'middle')
      .attr('font-size', '16px')
      .attr('fill', '#666666')
      .text('🚧 Visualization in development 🚧');

  }, [dimensions, familyData]);

  return (
    <div className="family-circle-container">
      <svg
        ref={svgRef}
        className="family-circle-svg"
        width={dimensions.width}
        height={dimensions.height}
      />
      <div className="family-stats">
        <h3>Family Statistics</h3>
        <p><strong>Total Descendants:</strong> {familyData.metadata.total_people}</p>
        <p><strong>Generations:</strong> {familyData.metadata.generations}</p>
        <p><strong>Root Couple:</strong> {familyData.metadata.root_couple.husband} & {familyData.metadata.root_couple.wife}</p>
      </div>
    </div>
  );
};

export default FamilyCircle;
