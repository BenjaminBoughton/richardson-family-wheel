import React, { useEffect, useRef } from 'react';
import './FamilyCircle.css';
import familyData from '../data/richardson_family_circle_data.json';

/**
 * FamilyCircle Component
 * 
 * Main component for rendering the circular family tree visualization.
 * This will use D3.js to create a radial layout with concentric rings
 * for each generation.
 */
const FamilyCircle = () => {
  const svgRef = useRef(null);

  useEffect(() => {
    // TODO: Implement D3 circular layout algorithm here
    // This is where we'll build the visualization
    
    console.log('Family data loaded:', familyData.metadata);
    console.log('Total people:', familyData.metadata.total_people);
    console.log('Generations:', familyData.metadata.generations);
  }, []);

  return (
    <div className="family-circle-container">
      <div className="family-circle-info">
        <h2>{familyData.metadata.title}</h2>
        <p>
          {familyData.metadata.root_couple.husband} & {familyData.metadata.root_couple.wife}
        </p>
        <p className="stats">
          {familyData.metadata.total_people} descendants across {familyData.metadata.generations} generations
        </p>
      </div>
      
      <div className="visualization-wrapper">
        <svg ref={svgRef} className="family-circle-svg">
          {/* D3 will render the visualization here */}
          <text x="50%" y="50%" textAnchor="middle" dy=".3em" fontSize="24" fill="#999">
            Visualization Coming Soon
          </text>
          <text x="50%" y="55%" textAnchor="middle" dy=".3em" fontSize="14" fill="#999">
            (D3 layout algorithm will be implemented here)
          </text>
        </svg>
      </div>
    </div>
  );
};

export default FamilyCircle;
