import React from 'react';
import './PersonTooltip.css';

/**
 * PersonTooltip Component
 * 
 * Displays detailed information about a person when hovering
 * or clicking on their wedge in the circular chart
 */
const PersonTooltip = ({ person, position }) => {
  if (!person) return null;

  return (
    <div 
      className="person-tooltip"
      style={{
        left: position.x,
        top: position.y
      }}
    >
      <div className="tooltip-header">
        <h3>{person.name}</h3>
      </div>
      <div className="tooltip-body">
        {person.life_span && (
          <p className="life-span">{person.life_span}</p>
        )}
        {person.birth_place && (
          <p className="detail">
            <strong>Born:</strong> {person.birth_place}
          </p>
        )}
        {person.death_place && (
          <p className="detail">
            <strong>Died:</strong> {person.death_place}
          </p>
        )}
        {person.num_children > 0 && (
          <p className="detail">
            <strong>Children:</strong> {person.num_children}
          </p>
        )}
      </div>
    </div>
  );
};

export default PersonTooltip;
