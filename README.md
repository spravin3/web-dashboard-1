# Worldwide Inflation Dashboard

A simple, interactive web dashboard displaying worldwide inflation data from major economies.

## Features

- **Real-time Statistics**: View global average inflation, highest and lowest rates
- **Interactive Charts**:
  - Bar chart showing current inflation rates by country
  - Line chart displaying inflation trends over time (2023-2024)
- **Detailed Data Table**: Comprehensive country-by-country breakdown with status indicators
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI**: Clean, gradient-based design with smooth animations

## Technologies Used

- HTML5
- CSS3 (with gradients and animations)
- Vanilla JavaScript
- Chart.js for data visualization

## Getting Started

### Option 1: Direct Browser Access
Simply open `index.html` in your web browser.

### Option 2: Using a Local Server

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open your browser and navigate to `http://localhost:8080`

### Option 3: Using Python
```bash
python3 -m http.server 8080
```

## Build

To prepare for deployment:
```bash
npm run build
```

## Project Structure

```
web-dashboard-1/
├── index.html          # Main HTML file
├── styles.css          # Styling and layout
├── app.js             # Application logic and data
├── package.json       # Project dependencies
└── README.md         # Documentation
```

## Data

Currently uses sample data for demonstration purposes. The dashboard includes:
- 15 major economies
- Current and previous month inflation rates
- Historical trend data from 2023-2024

## Future Enhancements

- Integration with real-time inflation data APIs
- Additional countries and regions
- Export functionality (PDF, CSV)
- User preferences and customization
- Historical data comparison tools

## License

MIT
