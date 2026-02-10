/**
 * Layout Algorithm for Circular Family Tree
 * 
 * This module calculates the circular positioning for each person
 * in the family tree based on their generation and number of descendants.
 * 
 * Key concepts:
 * - Each person gets an angular "wedge" that radiates from center
 * - Wedge size is proportional to the number of descendants
 * - Children subdivide their parent's wedge equally
 * - Each generation occupies a concentric ring
 */

/**
 * Calculate the total number of descendants (recursive)
 * @param {Object} node - Person node with children array
 * @returns {number} Total descendants including the person
 */
export function countDescendants(node) {
  if (!node.children || node.children.length === 0) {
    return 1;
  }
  
  return 1 + node.children.reduce((sum, child) => {
    return sum + countDescendants(child);
  }, 0);
}

/**
 * Calculate angular positions for all people in the tree
 * @param {Object} tree - Hierarchical tree structure
 * @param {number} innerRadius - Radius of center circle
 * @param {number} outerRadius - Maximum radius
 * @returns {Array} Array of positioned nodes with angular coordinates
 */
export function calculateCircularLayout(tree, innerRadius = 80, outerRadius = 500) {
  const positions = [];
  const generations = {};
  
  // Calculate generation ring radii
  const maxGeneration = getMaxGeneration(tree);
  const ringHeight = (outerRadius - innerRadius) / (maxGeneration + 1);
  
  /**
   * Recursive function to assign angular positions
   * @param {Object} node - Current node
   * @param {number} startAngle - Starting angle (radians)
   * @param {number} endAngle - Ending angle (radians)
   * @param {number} generation - Generation level
   */
  function assignPositions(node, startAngle, endAngle, generation = 0) {
    const angleSpan = endAngle - startAngle;
    const midAngle = startAngle + angleSpan / 2;
    const radius = innerRadius + (generation + 1) * ringHeight;
    
    // Position for this node
    const position = {
      ...node,
      generation,
      startAngle,
      endAngle,
      midAngle,
      innerRadius: generation === 0 ? 0 : innerRadius + generation * ringHeight,
      outerRadius: radius,
      x: Math.cos(midAngle - Math.PI / 2) * radius,
      y: Math.sin(midAngle - Math.PI / 2) * radius
    };
    
    positions.push(position);
    
    // Track generation
    if (!generations[generation]) {
      generations[generation] = [];
    }
    generations[generation].push(position);
    
    // Recursively position children
    if (node.children && node.children.length > 0) {
      const childWeights = node.children.map(child => countDescendants(child));
      const totalWeight = childWeights.reduce((a, b) => a + b, 0);
      
      let currentAngle = startAngle;
      node.children.forEach((child, i) => {
        const childAngleSpan = (childWeights[i] / totalWeight) * angleSpan;
        const childEndAngle = currentAngle + childAngleSpan;
        
        assignPositions(child, currentAngle, childEndAngle, generation + 1);
        
        currentAngle = childEndAngle;
      });
    }
  }
  
  // Start with full circle (0 to 2π)
  if (tree.children && tree.children.length > 0) {
    const childWeights = tree.children.map(child => countDescendants(child));
    const totalWeight = childWeights.reduce((a, b) => a + b, 0);
    
    let currentAngle = 0;
    tree.children.forEach((child, i) => {
      const childAngleSpan = (childWeights[i] / totalWeight) * (2 * Math.PI);
      const childEndAngle = currentAngle + childAngleSpan;
      
      assignPositions(child, currentAngle, childEndAngle, 0);
      
      currentAngle = childEndAngle;
    });
  }
  
  return { positions, generations };
}

/**
 * Get the maximum generation depth in the tree
 * @param {Object} node - Root node
 * @returns {number} Maximum generation depth
 */
function getMaxGeneration(node, currentDepth = 0) {
  if (!node.children || node.children.length === 0) {
    return currentDepth;
  }
  
  return Math.max(
    ...node.children.map(child => getMaxGeneration(child, currentDepth + 1))
  );
}

/**
 * TODO: Implement these additional helper functions:
 * 
 * - calculateTextRotation(angle) - Calculate proper text rotation for radial orientation
 * - getWedgePath(innerR, outerR, startAngle, endAngle) - Generate SVG path for wedge
 * - isAngleInRange(angle, start, end) - Check if angle is within range
 * - formatPersonLabel(person) - Format person name/dates for display
 */
