# Quick Reference Guide

## Essential Commands

```bash
# Install dependencies
npm install

# Start development server (http://localhost:3000)
npm start

# Build for production
npm run build

# Run tests
npm test
```

## Git Workflow

```bash
# Check status
git status

# Stage all changes
git add .

# Commit with message
git commit -m "Your message here"

# Push to GitHub
git push

# Pull latest changes
git pull

# Create new branch
git checkout -b feature-name

# Switch branches
git checkout main
```

## File Locations

| Purpose | Location |
|---------|----------|
| Main visualization | `src/components/FamilyCircle.jsx` |
| Layout algorithm | `src/utils/layoutAlgorithm.js` |
| Family data | `src/data/richardson_family_circle_data.json` |
| Tooltip component | `src/components/PersonTooltip.jsx` |
| Development guide | `docs/DEVELOPMENT.md` |
| Setup instructions | `docs/SETUP.md` |

## Key Data Fields

**Person Object:**
- `id` - Unique identifier
- `name` - Full name
- `generation` - Generation level (0-5)
- `birth_year` / `death_year` - Year strings
- `children` - Array of child IDs
- `num_children` - Count

**Tree Structure:**
```javascript
{
  id: "root",
  children: [
    {
      id: "2",
      name: "Roland Richardson",
      generation: 1,
      children: [...]
    }
  ]
}
```

## D3 Basics

```javascript
// Select and bind data
d3.select(ref.current)
  .selectAll('.item')
  .data(dataArray)
  .join('element-type')
  .attr('attribute', value)

// Arc generator
const arc = d3.arc()
  .innerRadius(d => d.innerR)
  .outerRadius(d => d.outerR)
  .startAngle(d => d.startAngle)
  .endAngle(d => d.endAngle)
```

## React + D3 Pattern

```javascript
const Component = () => {
  const ref = useRef(null);

  useEffect(() => {
    const svg = d3.select(ref.current);
    // D3 code here
  }, [dependencies]);

  return <svg ref={ref} />;
};
```

## Family Statistics

- **Total People**: 204
- **Generations**: 6 (Gen 0-5)
- **Distribution**: 2 → 4 → 15 → 52 → 99 → 32
- **Root Couple**: James Clement Richardson Jr. & Sarah Annis Withenbury

## Angles

- **D3 Convention**: Radians, starting at 3 o'clock (east), clockwise
- **Full Circle**: 2π radians (360°)
- **Convert**: `degrees * (Math.PI / 180)`

## Layout Algorithm Core

1. Count descendants for each person (recursive)
2. Allocate angular space proportionally
3. Formula: `child_angle = parent_angle * (child_descendants / sibling_total)`
4. Position text radially at midpoint angle

## Common Tasks

### Add a new component
```bash
# Create component file
touch src/components/NewComponent.jsx

# Create CSS file
touch src/components/NewComponent.css
```

### Import family data
```javascript
import familyData from '../data/richardson_family_circle_data.json';
```

### Use layout algorithm
```javascript
import { calculateCircularLayout } from '../utils/layoutAlgorithm';

const layout = calculateCircularLayout(familyData.tree, 80, 500);
```

## Debugging

```javascript
// Log data
console.log('Data:', data);

// Log in D3 chain
.each(d => console.log(d))

// Check angles
console.log('Angle:', angle * 180 / Math.PI, 'degrees');
```

## Browser DevTools

- **F12** - Open DevTools
- **Elements** - Inspect SVG elements
- **Console** - View console.log output
- **Sources** - Set breakpoints
- **Network** - Check data loading

## Performance Tips

- Use `selection.join()` for efficient updates
- Minimize re-renders with proper dependencies
- Use `useMemo` for expensive calculations
- Consider Canvas for >1000 elements

## Resources

- [D3 Documentation](https://d3js.org/)
- [React Docs](https://react.dev/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [D3 Gallery](https://observablehq.com/@d3/gallery)

## Project URLs

- **GitHub**: https://github.com/BenjaminBoughton/richardson-family-circle
- **Local Dev**: http://localhost:3000
- **Issues**: https://github.com/BenjaminBoughton/richardson-family-circle/issues

---

Keep this handy while developing!
