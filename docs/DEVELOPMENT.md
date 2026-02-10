# Richardson Family Circle - Development Guide

## Project Overview

This is a React + D3.js web application that visualizes the Richardson Family genealogy as a circular descendant chart. The design replicates a printed family circle chart where ancestors appear in the center, with each concentric ring representing successive generations radiating outward.

## Project Status

### ✅ Completed
- **Phase 1: Data Extraction** - Successfully extracted 204 descendants across 6 generations from RootsMagic database
- **Phase 1: Data Structure** - Created hierarchical JSON with all relationships, biographical data, and generation levels
- **Phase 1: Project Setup** - React project scaffolding with proper directory structure

### 🚧 In Progress
- **Phase 2: Layout Algorithm** - Need to implement the circular positioning algorithm
- **Phase 3: Visualization** - Need to complete the D3 rendering

### 📋 To Do
- **Phase 4: Interactivity** - Hover tooltips, click interactions
- **Phase 5: Polish** - Responsive design, performance optimization, deployment

---

## Data Structure

### Main Data File
**Location:** `src/data/richardson_family_circle_data.json`

**Structure:**
```json
{
  "metadata": {
    "title": "The Richardson Family Circle",
    "root_couple": {
      "husband": "James Clement Richardson Jr.",
      "wife": "Sarah Annis Withenbury",
      "husband_id": "12",
      "wife_id": "1"
    },
    "total_people": 204,
    "generations": 6,
    "generation_counts": { "0": 2, "1": 4, "2": 15, ... }
  },
  "tree": {
    "id": "root",
    "name": "James Clement Richardson Jr. & Sarah Annis Withenbury",
    "children": [
      {
        "id": "2",
        "name": "Roland Richardson",
        "generation": 1,
        "birth_year": "",
        "death_year": "",
        "children": [...]
      },
      ...
    ]
  },
  "people_by_generation": {
    "0": [...],
    "1": [...],
    ...
  },
  "all_people": {
    "1": { id, name, birth_year, death_year, ... },
    ...
  }
}
```

### Person Object Fields
- `id` - Unique identifier
- `name` / `given_name` / `surname` - Name components
- `sex` - "M" or "F"
- `generation` - Generation level (0 = root couple's generation)
- `birth_year` / `death_year` - Years as strings
- `birth_date` / `death_date` - Full dates
- `birth_place` / `death_place` - Location strings
- `living` - Boolean
- `life_span` - Formatted string (e.g., "1920-1995")
- `children` - Array of child IDs
- `num_children` - Count of children

---

## Visual Design Requirements

### Reference Design
The visualization should replicate the printed chart with these characteristics:

**Layout:**
- Concentric circles for each generation
- Root couple in center circle with photo
- Each person occupies a wedge that radiates outward
- Children subdivide their parent's wedge proportionally
- 6 generation rings total (Gen 0 through Gen 5)

**Visual Style:**
- Clean black-and-white aesthetic
- Black lines for all cell boundaries
- Names oriented radially (reading outward from center)
- Small text fitting within wedges
- Minimalist, technical drawing quality

**Spacing:**
- Inner circle radius: ~80px for root couple
- Ring spacing: calculated based on total radius and number of generations
- Angular space: allocated proportionally based on descendant count

### Angular Space Allocation Algorithm

This is the **MOST CRITICAL** part of the layout. Here's the logic:

1. **For each person, calculate their total descendant count** (including themselves)
2. **At each generation level**, divide the parent's angular span among children proportionally
3. **Formula**: `child_angle_span = parent_angle_span * (child_descendants / total_sibling_descendants)`

**Example:**
- Parent has angle span of 90° (π/2 radians)
- Parent has 3 children with 10, 20, and 30 descendants respectively (total = 60)
- Child 1 gets: 90° * (10/60) = 15°
- Child 2 gets: 90° * (20/60) = 30°
- Child 3 gets: 90° * (30/60) = 45°

This ensures people with more descendants get more angular space, creating the characteristic wedge pattern.

---

## Implementation Guide

### Phase 2: Complete the Layout Algorithm

**File:** `src/utils/layoutAlgorithm.js`

**Current Status:** Skeleton functions exist, need completion

**Tasks:**
1. **Complete `calculateCircularLayout()` function**
   - This function already has the basic structure
   - Verify the recursive angular allocation is correct
   - Test with the actual family data
   - Return positions array with all necessary fields

2. **Implement missing helper functions:**
   ```javascript
   // Calculate proper text rotation for radial text
   function calculateTextRotation(angle) {
     // Text should read "outward" from center
     // Flip text for angles in the "upside down" range
     let rotation = (angle * 180 / Math.PI) - 90;
     if (rotation > 90 && rotation < 270) {
       rotation += 180;
     }
     return rotation;
   }
   
   // Generate SVG path for a wedge
   function getWedgePath(innerR, outerR, startAngle, endAngle) {
     // Use D3's arc generator or calculate manually
     // Return SVG path string "M x,y A r,r ..."
   }
   ```

3. **Add layout validation**
   - Verify all angles sum to 2π
   - Check for overlapping wedges
   - Ensure no gaps in the circle

### Phase 3: Complete the D3 Visualization

**File:** `src/components/FamilyCircle.jsx`

**Current Status:** Placeholder with basic circles

**Tasks:**

1. **Import and use the layout algorithm:**
   ```javascript
   import { calculateCircularLayout } from '../utils/layoutAlgorithm';
   
   const layout = calculateCircularLayout(
     familyData.tree, 
     80,  // inner radius
     Math.min(width, height) / 2 - 50  // outer radius
   );
   ```

2. **Render wedges for each person:**
   ```javascript
   // For each position in layout.positions
   g.selectAll('.person-wedge')
     .data(layout.positions)
     .join('path')
     .attr('class', 'person-wedge')
     .attr('d', d => {
       // Use D3's arc generator or custom path
       const arc = d3.arc()
         .innerRadius(d.innerRadius)
         .outerRadius(d.outerRadius)
         .startAngle(d.startAngle)
         .endAngle(d.endAngle);
       return arc();
     })
     .attr('fill', 'none')
     .attr('stroke', '#000000')
     .attr('stroke-width', 1);
   ```

3. **Add radial dividing lines:**
   ```javascript
   // Draw lines between siblings at each generation
   // These create the wedge boundaries
   ```

4. **Add person names:**
   ```javascript
   g.selectAll('.person-label')
     .data(layout.positions)
     .join('text')
     .attr('class', 'person-label')
     .attr('x', d => d.x)  // or calculate position on arc
     .attr('y', d => d.y)
     .attr('transform', d => `rotate(${calculateTextRotation(d.midAngle)} ${d.x} ${d.y})`)
     .attr('text-anchor', 'middle')
     .attr('font-size', '8px')
     .text(d => d.name);
   ```

5. **Add hover interactions:**
   ```javascript
   .on('mouseenter', (event, d) => {
     // Show tooltip with person details
     // Highlight the wedge
   })
   .on('mouseleave', (event, d) => {
     // Hide tooltip
     // Remove highlight
   });
   ```

### Phase 4: Add Tooltip Functionality

**File:** `src/components/PersonTooltip.jsx`

**Current Status:** Component exists but not integrated

**Tasks:**
1. Add state for tooltip visibility and content in FamilyCircle
2. Position tooltip near cursor on hover
3. Display person details, photo (when available), biographical info
4. Style to match the clean black-and-white aesthetic

### Phase 5: Polish and Features

**Optional Enhancements:**
- Search functionality to highlight specific people
- Zoom and pan for large trees
- Click to expand/collapse branches
- Export as SVG or PNG
- Print-friendly styling
- Responsive design for mobile
- Add photos to center and tooltips

---

## Technical Notes

### D3 Arc Generator
For drawing wedges, use D3's built-in arc generator:
```javascript
const arc = d3.arc()
  .innerRadius(d => d.innerRadius)
  .outerRadius(d => d.outerRadius)
  .startAngle(d => d.startAngle)
  .endAngle(d => d.endAngle);

// Then use it:
.attr('d', arc)
```

### Angle Conventions
- D3 uses radians, starting from 3 o'clock (east), going clockwise
- 0° = East, 90° = South, 180° = West, 270° = North
- For "12 o'clock start", subtract π/2 from all angles

### Text Along Arcs
For text that follows the arc path:
```javascript
// Create a path for each text to follow
const textPath = g.append('path')
  .attr('id', d => `textpath-${d.id}`)
  .attr('d', /* arc path */)
  .style('display', 'none');

// Then use textPath for the text
text.append('textPath')
  .attr('xlink:href', d => `#textpath-${d.id}`)
  .text(d => d.name);
```

### Performance Considerations
With 204 people, performance should be fine. But if you expand the tree:
- Use `selection.join()` instead of enter/update/exit pattern
- Consider Canvas rendering for trees >1000 people
- Implement virtual scrolling for very large datasets

---

## Testing Strategy

### Unit Tests
1. Test `countDescendants()` with known subtrees
2. Test `calculateCircularLayout()` with small test trees
3. Verify angular spans sum to 2π
4. Test edge cases (single child, no children, etc.)

### Visual Tests
1. Compare rendered output to reference image
2. Check that text is readable
3. Verify no overlapping wedges
4. Test hover interactions
5. Test on different screen sizes

### Data Validation
1. Verify all 204 people are rendered
2. Check generation counts match expectations
3. Ensure parent-child relationships are correct

---

## Deployment

### Build for Production
```bash
npm run build
```

### Deploy Options
- **GitHub Pages**: Free hosting for static sites
- **Netlify**: Easy deployment with continuous integration
- **Vercel**: Similar to Netlify with good React support
- **AWS S3**: Static website hosting

### GitHub Pages Setup
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json:
   ```json
   "homepage": "https://BenjaminBoughton.github.io/richardson-family-circle",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
   }
   ```
3. Deploy: `npm run deploy`

---

## Common Issues and Solutions

### Issue: Text is upside down
**Solution:** Implement text rotation logic to flip text in the 180°-360° range

### Issue: Wedges don't align with parent wedges
**Solution:** Ensure child angles are calculated within parent's angle range

### Issue: Too many people in outer rings
**Solution:** Make outer rings taller, or implement text overflow handling

### Issue: Performance is slow
**Solution:** Use `transform` for positioning instead of recalculating paths

---

## Next Steps

1. **Implement layout algorithm** - Focus on getting angular allocation correct
2. **Render basic wedges** - Get the visual structure working
3. **Add names** - Position and rotate text properly
4. **Add interactivity** - Tooltips and hover effects
5. **Polish** - Styling, responsiveness, edge cases

---

## Resources

- **D3.js Documentation**: https://d3js.org/
- **D3 Arc Generator**: https://github.com/d3/d3-shape#arcs
- **React + D3 Patterns**: https://2019.wattenberger.com/blog/react-and-d3
- **Radial Tree Layouts**: https://observablehq.com/@d3/radial-tree

---

## Questions for Claude Code

When working with Claude Code, you can ask:

1. "Implement the missing helper functions in layoutAlgorithm.js"
2. "Complete the D3 rendering in FamilyCircle.jsx to show wedges and names"
3. "Add hover tooltips that show person details"
4. "Fix the text rotation so names are readable in all directions"
5. "Make the visualization responsive to window resizing"
6. "Add a search feature to find and highlight specific people"

---

## Development Checklist

- [ ] Complete `calculateCircularLayout()` function
- [ ] Implement `getWedgePath()` helper
- [ ] Implement `calculateTextRotation()` helper  
- [ ] Render wedges in D3
- [ ] Add radial dividing lines
- [ ] Position and rotate person names
- [ ] Integrate PersonTooltip component
- [ ] Add hover interactions
- [ ] Test with full dataset (204 people)
- [ ] Make responsive
- [ ] Add search functionality (optional)
- [ ] Deploy to GitHub Pages

---

## File Structure Reference

```
richardson-family-circle/
├── package.json              # Dependencies and scripts
├── README.md                 # Project overview
├── .gitignore               # Git ignore rules
├── public/
│   └── index.html           # HTML template
├── src/
│   ├── index.js             # React entry point
│   ├── index.css            # Global styles
│   ├── App.jsx              # Main app component
│   ├── App.css              # App styles
│   ├── components/
│   │   ├── FamilyCircle.jsx     # ⚠️ Main visualization (needs completion)
│   │   ├── FamilyCircle.css
│   │   ├── PersonTooltip.jsx    # Tooltip component
│   │   └── PersonTooltip.css
│   ├── utils/
│   │   ├── layoutAlgorithm.js   # ⚠️ Layout calculations (needs completion)
│   │   └── dataHelpers.js       # Data utilities (complete)
│   └── data/
│       └── richardson_family_circle_data.json  # Family data
└── docs/
    └── DEVELOPMENT.md       # This file
```

**⚠️ = Needs Implementation**

---

Good luck with the development! The data structure is solid and the project is well-organized. The main work ahead is implementing the circular layout algorithm and connecting it to the D3 visualization.
