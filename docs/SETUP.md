# Setup Instructions

## Quick Start Guide

Follow these steps to get the Richardson Family Circle project running on your machine and pushed to GitHub.

---

## Step 1: Extract the Project Files

1. **Download the ZIP file** provided (richardson-family-circle.zip)
2. **Extract** it to your desired location
3. **Navigate** to the extracted folder in your terminal:
   ```bash
   cd path/to/richardson-family-circle
   ```

---

## Step 2: Install Dependencies

Make sure you have Node.js installed (version 16 or higher).

```bash
# Install all project dependencies
npm install
```

This will install:
- React 18.2.0
- React DOM 18.2.0
- D3.js 7.8.5
- React Scripts 5.0.1

Expected installation time: 2-3 minutes

---

## Step 3: Test the Application Locally

Start the development server:

```bash
npm start
```

This will:
- Start a development server at http://localhost:3000
- Open your browser automatically
- Show the family circle visualization (currently a placeholder)
- Enable hot-reloading (changes auto-refresh)

You should see:
- Header: "The Richardson Family Circle"
- Placeholder circular chart with concentric rings
- Family statistics showing 204 descendants across 6 generations

**Press Ctrl+C to stop the server**

---

## Step 4: Initialize Git Repository

In the project directory:

```bash
# Initialize git
git init

# Add all files to staging
git add .

# Create initial commit
git commit -m "Initial commit: Project structure and data extraction complete"
```

---

## Step 5: Create GitHub Repository

### Option A: Using GitHub Web Interface (Recommended)

1. Go to https://github.com/BenjaminBoughton
2. Click the **"+"** button (top right) → **"New repository"**
3. Repository name: `richardson-family-circle`
4. Description: `Circular family tree visualization for the Richardson Family`
5. **Leave "Public" selected** (or choose Private if you prefer)
6. **Do NOT initialize** with README, .gitignore, or license (we already have these)
7. Click **"Create repository"**

### Option B: Using GitHub CLI (if installed)

```bash
gh repo create richardson-family-circle --public --source=. --remote=origin
```

---

## Step 6: Push to GitHub

After creating the repository, GitHub will show you commands. Use these:

```bash
# Add GitHub as remote origin
git remote add origin https://github.com/BenjaminBoughton/richardson-family-circle.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

**Enter your GitHub credentials when prompted**

---

## Step 7: Verify on GitHub

1. Go to https://github.com/BenjaminBoughton/richardson-family-circle
2. You should see all your files
3. README.md should display with project overview

---

## Step 8: Open in Cursor IDE

1. **Open Cursor**
2. **File** → **Open Folder**
3. Select the `richardson-family-circle` folder
4. The project structure will appear in the sidebar

---

## Step 9: Use Claude Code for Development

Now you can use Claude Code in Cursor to continue development:

### Example prompts:

```
"Read docs/DEVELOPMENT.md and help me implement the circular layout algorithm"
```

```
"Complete the FamilyCircle.jsx component to render wedges using D3"
```

```
"Add hover tooltips that show person details when hovering over wedges"
```

---

## Project Structure

```
richardson-family-circle/
├── README.md                 ← Project overview
├── package.json              ← Dependencies
├── .gitignore                ← Git ignore rules
├── public/
│   └── index.html
├── src/
│   ├── index.js              ← React entry point
│   ├── App.jsx               ← Main app component
│   ├── components/
│   │   ├── FamilyCircle.jsx      ← Main visualization (needs work)
│   │   └── PersonTooltip.jsx     ← Tooltip component
│   ├── utils/
│   │   ├── layoutAlgorithm.js    ← Layout calculations (needs completion)
│   │   └── dataHelpers.js        ← Data utilities
│   └── data/
│       └── richardson_family_circle_data.json  ← Family data
└── docs/
    ├── DEVELOPMENT.md        ← Comprehensive dev guide
    └── SETUP.md              ← This file
```

---

## Development Workflow

### Making Changes

1. **Make your changes** in Cursor/your IDE
2. **Test locally**: `npm start`
3. **Stage changes**: `git add .`
4. **Commit**: `git commit -m "Description of changes"`
5. **Push**: `git push`

### Common Commands

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Check for errors
npm run build
```

---

## Next Development Steps

The project is set up but needs implementation:

1. **Phase 2: Layout Algorithm** (Priority)
   - Complete `src/utils/layoutAlgorithm.js`
   - Implement angular space allocation
   - Test with family data

2. **Phase 3: D3 Visualization**
   - Complete `src/components/FamilyCircle.jsx`
   - Render wedges and names
   - Add radial text orientation

3. **Phase 4: Interactivity**
   - Integrate tooltip component
   - Add hover effects
   - Implement click interactions

See `docs/DEVELOPMENT.md` for detailed implementation guide.

---

## Troubleshooting

### Issue: `npm install` fails
**Solution:** 
- Make sure Node.js is installed: `node --version`
- Update npm: `npm install -g npm@latest`
- Delete `node_modules` and try again: `rm -rf node_modules && npm install`

### Issue: Port 3000 is already in use
**Solution:**
- Kill the process using port 3000
- Or specify a different port: `PORT=3001 npm start`

### Issue: Git push requires authentication
**Solution:**
- Use Personal Access Token instead of password
- Or set up SSH keys: https://docs.github.com/en/authentication

### Issue: Changes not showing in browser
**Solution:**
- Hard refresh: Ctrl+Shift+R (Windows/Linux) or Cmd+Shift+R (Mac)
- Clear browser cache
- Check terminal for compilation errors

---

## Getting Help

- **Development Guide**: Read `docs/DEVELOPMENT.md`
- **GitHub Issues**: Create issues at https://github.com/BenjaminBoughton/richardson-family-circle/issues
- **React Docs**: https://react.dev/
- **D3.js Docs**: https://d3js.org/

---

## Success Checklist

- [ ] Extracted project files
- [ ] Ran `npm install` successfully
- [ ] Ran `npm start` and saw the app at localhost:3000
- [ ] Initialized git repository
- [ ] Created GitHub repository
- [ ] Pushed code to GitHub
- [ ] Opened project in Cursor
- [ ] Ready to continue development!

---

**You're all set!** The foundation is complete. Now you can work with Claude Code to implement the visualization logic.
