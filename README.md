# College Admissions Data Visualization

An interactive React application showcasing data storytelling about how income, scores, and location shape access to elite colleges.

## Features

- **Interactive Visualizations**: Built with Recharts for beautiful, responsive charts
- **Modern UI/UX**: Clean, professional design with smooth animations using Framer Motion
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Data Storytelling**: Comprehensive narrative sections explaining each visualization
- **Navigation**: Easy-to-use section navigation for exploring different analyses

## Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Recharts** - Powerful charting library for React
- **Framer Motion** - Smooth animations and transitions
- **CSS3** - Custom styling with CSS variables

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
college-admissions-viz/
├── src/
│   ├── components/
│   │   ├── Introduction.jsx
│   │   ├── IncomeDistribution.jsx
│   │   ├── IncomeVsAttendance.jsx
│   │   ├── IvyPlusAnalysis.jsx
│   │   ├── ResidencyAnalysis.jsx
│   │   ├── SATAnalysis.jsx
│   │   ├── Conclusion.jsx
│   │   ├── Navigation.jsx
│   │   ├── Section.css
│   │   └── ChartSection.css
│   ├── data/
│   │   └── sampleData.js
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## Visualizations

1. **Income Distribution** - Bar chart showing student distribution across income brackets
2. **Income vs Attendance** - Multi-line chart showing attendance rates by income and college tier
3. **Ivy Plus Analysis** - Scatter plots analyzing income's influence on Ivy League attendance
4. **Residency Analysis** - Grouped bar charts comparing in-state vs out-of-state attendance
5. **SAT Analysis** - Boxplots and line charts examining SAT-based attendance patterns

## Customization

To use your actual data:

1. Replace the sample data in `src/data/sampleData.js` with your CSV data
2. You can use a CSV parser like `papaparse` to load data directly from a CSV file
3. Update the data processing functions to match your data structure

## Author

Zaina Saif

## License

This project was created for 36-315 Final project at CMU and is for educational and portfolio purposes.

