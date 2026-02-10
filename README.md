# The Richardson Family Circle

An interactive circular family tree visualization for the Richardson Family, featuring James Clement Richardson Jr. and Sarah Annis Withenbury as the root ancestors.

![Project Status](https://img.shields.io/badge/status-in%20development-yellow)

## 📊 Project Overview

This web application creates a beautiful circular (radial) family tree visualization with:
- **Concentric rings** representing each generation
- **Radial wedge layout** where each person's descendants branch outward
- **Interactive tooltips** with biographical information and photos
- **Clean black-and-white aesthetic** inspired by traditional genealogical charts

### Family Statistics
- **Root Couple**: James Clement Richardson Jr. & Sarah Annis Withenbury
- **Total Descendants**: 204 people
- **Generations**: 6 (Generation 0 through Generation 5)
- **Distribution**: 2 → 4 → 15 → 52 → 99 → 32 people per generation

## 🛠️ Technology Stack

- **React 18** - UI framework
- **D3.js v7** - Data visualization and circular layout algorithm
- **Create React App** - Build tooling
- **RootsMagic Database** - Original genealogical data source

## 📁 Project Structure

```
richardson-family-circle/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── FamilyCircle.js      # Main visualization component
│   │   └── FamilyCircle.css
│   ├── data/
│   │   └── richardson_family_circle_data.json
│   ├── utils/                    # (To be created)
│   │   ├── circularLayout.js    # D3 layout algorithm
│   │   └── genealogyHelpers.js  # Helper functions
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/BenjaminBoughton/richardson-family-circle.git
cd richardson-family-circle
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📋 Development Roadmap

### ✅ Phase 1: Data Preparation (COMPLETE)
- [x] Extract data from RootsMagic database
- [x] Structure genealogical relationships
- [x] Calculate generation levels
- [x] Create hierarchical tree structure
- [x] Export to JSON format

### 🚧 Phase 2: Layout Algorithm (IN PROGRESS)
- [ ] Implement circular space allocation algorithm
- [ ] Calculate wedge sizes based on descendant counts
- [ ] Position people within generation rings
- [ ] Handle text rotation for radial orientation

### 📅 Phase 3: Visualization (UPCOMING)
- [ ] Render SVG circles for generation rings
- [ ] Draw radial lines for family connections
- [ ] Add person cells with names and dates
- [ ] Implement responsive sizing

### 📅 Phase 4: Interactivity (UPCOMING)
- [ ] Add hover tooltips
- [ ] Click to expand biographical details
- [ ] Include family photos
- [ ] Add search/filter functionality
- [ ] Implement zoom/pan controls

## 🎨 Design Specifications

Based on the original Richardson Family Circle print:
- **Center**: Root couple with photo and names
- **Rings**: Each generation gets one concentric ring
- **Wedges**: Each person occupies a radial wedge
- **Subdivisions**: Children inherit subdivided wedges from parents
- **Style**: Black lines on white background, radially-oriented text
- **Cell Content**: Name, birth year, death year

## 🤝 Contributing

This is a personal family project, but suggestions and improvements are welcome!

## 📄 License

Private family project - All rights reserved

## 👨‍💻 Author

**Benjamin Boughton**
- GitHub: [@BenjaminBoughton](https://github.com/BenjaminBoughton)

## 🙏 Acknowledgments

- Original chart design inspired by RootsMagic genealogy software
- Family genealogical research by the Richardson family
- Data sourced from RootsMagic database (.rmgb format)

---

**Note**: This project is currently in active development. The circular layout algorithm and interactive features are being implemented.

## 📚 Additional Documentation

- **QUICKSTART.md** - Fast setup instructions
- **SETUP_GUIDE.md** - Detailed setup and troubleshooting
- **CLAUDE_CODE_GUIDE.md** - Comprehensive guide for AI-assisted development
