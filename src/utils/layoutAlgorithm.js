/**
 * Layout Algorithm for Circular Family Tree
 *
 * Calculates circular positioning for each person in the family tree
 * based on their generation and number of descendants.
 *
 * Key concepts:
 * - Each person gets an angular "wedge" radiating from center
 * - Wedge size is proportional to the number of descendants
 * - Children subdivide their parent's wedge proportionally
 * - Each generation occupies a concentric ring
 */

/**
 * Calculate the total number of descendants (recursive)
 */
export function countDescendants(node) {
  if (!node.children || node.children.length === 0) {
    return 1;
  }
  return 1 + node.children.reduce((sum, child) => sum + countDescendants(child), 0);
}

/**
 * Get the maximum generation depth in the tree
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
 * Calculate text rotation so names read outward from center.
 * Flips text that would be upside-down.
 */
export function calculateTextRotation(midAngle) {
  // Convert from our angle system (0 = top, clockwise) to degrees
  let degrees = (midAngle * 180) / Math.PI;
  // For radial text: rotate so text reads outward
  // Subtract 90 because text baseline is horizontal
  let rotation = degrees - 90;
  // Flip text in the bottom half so it's never upside down
  if (degrees > 90 && degrees < 270) {
    rotation += 180;
  }
  return rotation;
}

/**
 * Determine text-anchor based on angle (for flipped text)
 */
export function getTextAnchor(midAngle) {
  const degrees = (midAngle * 180) / Math.PI;
  if (degrees > 90 && degrees < 270) {
    return 'end';
  }
  return 'start';
}

/**
 * Format a person's name for display in a wedge.
 * Returns an array of lines for multi-line rendering.
 */
export function formatPersonLabel(person) {
  if (!person.name) return [''];
  return person.name;
}

/**
 * Calculate angular positions for all people in the tree
 */
export function calculateCircularLayout(tree, innerRadius = 80, outerRadius = 500) {
  const positions = [];
  const generations = {};

  const maxGeneration = getMaxGeneration(tree);
  const ringHeight = (outerRadius - innerRadius) / (maxGeneration + 1);

  /**
   * Recursive function to assign angular positions
   */
  function assignPositions(node, startAngle, endAngle, generation = 0) {
    const midAngle = startAngle + (endAngle - startAngle) / 2;
    const genInnerRadius = innerRadius + generation * ringHeight;
    const genOuterRadius = innerRadius + (generation + 1) * ringHeight;
    const labelRadius = (genInnerRadius + genOuterRadius) / 2;

    const position = {
      ...node,
      generation,
      startAngle,
      endAngle,
      midAngle,
      innerRadius: genInnerRadius,
      outerRadius: genOuterRadius,
      // Position for text label (midpoint of wedge)
      x: Math.cos(midAngle - Math.PI / 2) * labelRadius,
      y: Math.sin(midAngle - Math.PI / 2) * labelRadius,
      textRotation: calculateTextRotation(midAngle),
      textAnchor: getTextAnchor(midAngle),
    };

    positions.push(position);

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
        const childAngleSpan = (childWeights[i] / totalWeight) * (endAngle - startAngle);
        assignPositions(child, currentAngle, currentAngle + childAngleSpan, generation + 1);
        currentAngle += childAngleSpan;
      });
    }
  }

  // Start: divide the full circle among the root's children
  if (tree.children && tree.children.length > 0) {
    const childWeights = tree.children.map(child => countDescendants(child));
    const totalWeight = childWeights.reduce((a, b) => a + b, 0);

    let currentAngle = 0;
    tree.children.forEach((child, i) => {
      const childAngleSpan = (childWeights[i] / totalWeight) * (2 * Math.PI);
      assignPositions(child, currentAngle, currentAngle + childAngleSpan, 0);
      currentAngle += childAngleSpan;
    });
  }

  return { positions, generations, ringHeight, maxGeneration, innerRadius, outerRadius };
}
