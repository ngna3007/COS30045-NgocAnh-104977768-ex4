# Exercise 4 - D3.js Visualizations

This folder contains all exercises for Week 4, covering SVG shapes and D3.js data visualizations.

## Files Structure

```
Exercise 4/
├── exercise4.1.html          # Exercise 4.1 - SVG shapes (house and garden)
├── exercise4.2.html          # Exercise 4.2 - D3 manipulation
├── exercise4.2.js            # JavaScript for Exercise 4.2
├── exercise4.3-4.7.html      # Exercise 4.3-4.7 - Complete D3 bar chart
├── exercise4.3-4.7.js        # JavaScript for D3 bar chart
├── style.css                 # Styling for exercises
├── data/
│   └── tvBrandCount.csv      # TV brand count data (generated from main dataset)
└── README.md                 # This file
```

## Exercise Descriptions

### Exercise 4.1 - SVG Shapes
**File:** `exercise4.1.html`

Creates a house and garden scene using SVG primitives:
- `<rect>` - House, door, windows, ground, chimney
- `<circle>` - Sun, tree foliage, flowers
- `<ellipse>` - Clouds
- `<polygon>` - Roof
- `<line>` - Tree trunk, window frames
- `<path>` - Garden path
- `<g>` - Grouping windows, flowers, fence
- `<text>` - Labels

Demonstrates understanding of SVG coordinate system and grouping elements.

### Exercise 4.2 - D3 Manipulation
**Files:** `exercise4.2.html`, `exercise4.2.js`

Demonstrates D3.js basics:
- Selecting and styling HTML elements
- Appending new elements to the DOM
- Creating SVG rectangles with D3
- Setting attributes and styles dynamically

### Exercise 4.3-4.7 - D3 Bar Chart
**Files:** `exercise4.3-4.7.html`, `exercise4.3-4.7.js`, `style.css`

Complete D3 bar chart implementation covering:

#### Exercise 4.3 - D3 Setup
- Creating responsive SVG with viewBox
- Setting up container structure

#### Exercise 4.4 - Loading Data
- Loading CSV data with `d3.csv()`
- Data type conversion
- Sorting data
- Console logging for debugging

#### Exercise 4.5 - Data Binding
- Binding data to DOM elements
- Using `.data()` and `.join()`
- Creating rectangles from data

#### Exercise 4.6 - Scaling
- Linear scale (`d3.scaleLinear`) for continuous data
- Band scale (`d3.scaleBand`) for categorical data
- Domain and range mapping
- Padding between bars

#### Exercise 4.7 - Labels
- Grouping bars and labels with `<g>`
- Adding brand names
- Adding count values
- Text positioning and styling

## How to Run

### Prerequisites
You **MUST** use a local web server to run these exercises (for CSV loading to work).

**Option 1: VS Code Live Server (Recommended)**
1. Install "Live Server" extension in VS Code
2. Right-click on any HTML file
3. Select "Open with Live Server"

**Option 2: Python HTTP Server**
```bash
# Navigate to Exercise 4 folder
cd "Exercise 4"

# Python 3
python -m http.server 8000

# Then open http://localhost:8000 in your browser
```

**Option 3: Node.js HTTP Server**
```bash
npx http-server -p 8000
```

### Viewing the Exercises

1. **Exercise 4.1 (SVG Shapes):**
   - Open `exercise4.1.html` in browser (can open directly)
   - View the house and garden scene
   - Check coordinate annotations

2. **Exercise 4.2 (D3 Manipulation):**
   - Open `exercise4.2.html` with Live Server
   - See D3-modified elements and dynamically added content
   - Open browser console to see D3 in action

3. **Exercise 4.3-4.7 (D3 Bar Chart):**
   - Open `exercise4.3-4.7.html` with Live Server
   - See interactive bar chart of TV brands
   - Hover over bars for effects
   - Open browser console to see data loading logs

## Data Source

The `data/tvBrandCount.csv` file was created from the main TV energy consumption dataset (`../data/tv_2025_09_14.csv`) using pandas to aggregate TV counts by brand.

Top 8 brands by count:
1. SAMSUNG ELECTRONICS - 859
2. LG - 682
3. Kogan - 344
4. HISENSE - 291
5. KOGAN - 263
6. SAMSUNG - 243
7. EKO - 190
8. PHILIPS - 132

## Key D3 Concepts Demonstrated

- **Selections:** `d3.select()`, `d3.selectAll()`
- **Data Loading:** `d3.csv()`
- **Data Binding:** `.data()`, `.join()`
- **Scales:** `d3.scaleLinear()`, `d3.scaleBand()`
- **Attributes:** `.attr()`
- **Styles:** `.style()`
- **Text:** Adding labels and values
- **Groups:** Using `<g>` for organization
- **Interactivity:** Mouse events and transitions
- **Responsive Design:** ViewBox for scalability

## Notes

- All exercises use D3.js v7 (latest version)
- SVG coordinate system: (0,0) is top-left, x increases right, y increases down
- Band scale padding creates spacing between bars
- Transform/translate used for positioning grouped elements

## For Demonstration 3

Show:
- **Exercise 4.1** - SVG understanding
- **Exercise 4.3-4.7** - Complete D3 bar chart

## Generated with AI Assistance

Code and structure created with assistance from Claude Code (Anthropic).
