/**
 * Data Helper Utilities
 * 
 * Functions to help manipulate and query the family tree data
 */

/**
 * Find a person by ID in the tree
 * @param {Object} tree - Hierarchical tree structure
 * @param {string} personId - Person ID to find
 * @returns {Object|null} Person object or null if not found
 */
export function findPersonById(tree, personId) {
  function search(node) {
    if (node.id === personId) {
      return node;
    }
    
    if (node.children) {
      for (const child of node.children) {
        const found = search(child);
        if (found) return found;
      }
    }
    
    return null;
  }
  
  return search(tree);
}

/**
 * Get all ancestors of a person (path from root to person)
 * @param {Object} tree - Hierarchical tree structure
 * @param {string} personId - Person ID
 * @returns {Array} Array of person IDs from root to target
 */
export function getAncestors(tree, personId) {
  const path = [];
  
  function search(node, currentPath) {
    const newPath = [...currentPath, node.id];
    
    if (node.id === personId) {
      return newPath;
    }
    
    if (node.children) {
      for (const child of node.children) {
        const found = search(child, newPath);
        if (found) return found;
      }
    }
    
    return null;
  }
  
  return search(tree, []) || [];
}

/**
 * Get all descendants of a person
 * @param {Object} person - Person node
 * @returns {Array} Array of all descendant person objects
 */
export function getAllDescendants(person) {
  const descendants = [];
  
  function collect(node) {
    if (node.children) {
      node.children.forEach(child => {
        descendants.push(child);
        collect(child);
      });
    }
  }
  
  collect(person);
  return descendants;
}

/**
 * Count people by generation
 * @param {Object} tree - Hierarchical tree structure
 * @returns {Object} Object with generation numbers as keys and counts as values
 */
export function countByGeneration(tree) {
  const counts = {};
  
  function count(node, generation = 0) {
    counts[generation] = (counts[generation] || 0) + 1;
    
    if (node.children) {
      node.children.forEach(child => count(child, generation + 1));
    }
  }
  
  if (tree.children) {
    tree.children.forEach(child => count(child, 0));
  }
  
  return counts;
}

/**
 * Format a person's life span for display
 * @param {Object} person - Person object
 * @returns {string} Formatted life span (e.g., "1920-1995")
 */
export function formatLifeSpan(person) {
  const birth = person.birth_year || '?';
  const death = person.living ? 'present' : (person.death_year || '?');
  return `${birth}-${death}`;
}

/**
 * Search for people by name
 * @param {Object} data - Full family data object
 * @param {string} query - Search query
 * @returns {Array} Array of matching person objects
 */
export function searchPeople(data, query) {
  const results = [];
  const lowerQuery = query.toLowerCase();
  
  Object.values(data.all_people).forEach(person => {
    if (person.generation === null) return; // Skip unconnected people
    
    const fullName = person.full_name.toLowerCase();
    const givenName = (person.given_name || '').toLowerCase();
    const surname = (person.surname || '').toLowerCase();
    
    if (fullName.includes(lowerQuery) || 
        givenName.includes(lowerQuery) || 
        surname.includes(lowerQuery)) {
      results.push(person);
    }
  });
  
  return results;
}

/**
 * Get statistics about the family tree
 * @param {Object} tree - Hierarchical tree structure
 * @returns {Object} Statistics object
 */
export function getTreeStatistics(tree) {
  let totalPeople = 0;
  let totalWithBirthDates = 0;
  let totalWithDeathDates = 0;
  let totalLiving = 0;
  const generationCounts = {};
  
  function analyze(node, generation = 0) {
    totalPeople++;
    generationCounts[generation] = (generationCounts[generation] || 0) + 1;
    
    if (node.birth_year) totalWithBirthDates++;
    if (node.death_year) totalWithDeathDates++;
    if (node.living) totalLiving++;
    
    if (node.children) {
      node.children.forEach(child => analyze(child, generation + 1));
    }
  }
  
  if (tree.children) {
    tree.children.forEach(child => analyze(child, 0));
  }
  
  return {
    totalPeople,
    totalWithBirthDates,
    totalWithDeathDates,
    totalLiving,
    generationCounts,
    maxGeneration: Math.max(...Object.keys(generationCounts).map(Number))
  };
}
