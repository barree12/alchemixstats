import { Chart as ChartJS } from 'chart.js';

// Chart.js draws on a canvas and cannot read the CSS variables in App.css, so
// this is the chart copy of the same two themes. Series colours are ordered:
// the accent first, then steps that stay at least 3:1 against the card.
const themes = {
  dark: {
    ink: '#fafafa',
    muted: '#a1a1a1',
    grid: 'rgba(255, 255, 255, 0.1)',
    popover: '#242f38',
    popoverBorder: 'rgba(255, 255, 255, 0.1)',
    series: ['#F5C09A', '#8FB2DE', '#9CA3AF', '#FEE3CF', '#5E86BD', '#D9D9D9'],
  },
  light: {
    ink: '#0a0a0a',
    muted: '#6c6c6c',
    grid: '#e5e5e5',
    popover: '#f8f8f8',
    popoverBorder: '#e5e5e5',
    series: ['#0A3F65', '#4A7DB8', '#6B7280', '#B8743F', '#34698C', '#858B95'],
  },
};

let theme = themes.dark;

// Called from App's render before any chart renders, so a theme toggle
// reaches every chart in the same pass.
export function applyChartTheme(isDarkMode) {
  theme = isDarkMode ? themes.dark : themes.light;

  ChartJS.defaults.color = theme.muted;
  ChartJS.defaults.borderColor = theme.grid;
  ChartJS.defaults.font.family = '"Montserrat", "Montserrat Fallback", ui-sans-serif, system-ui, sans-serif';
  ChartJS.defaults.font.size = 12;

  const tooltip = ChartJS.defaults.plugins.tooltip;
  tooltip.backgroundColor = theme.popover;
  tooltip.titleColor = theme.ink;
  tooltip.bodyColor = theme.ink;
  tooltip.borderColor = theme.popoverBorder;
  tooltip.borderWidth = 1;
  tooltip.padding = 10;
}

function withAlpha(hex, alpha) {
  const channel = (start) => parseInt(hex.slice(start, start + 2), 16);
  return `rgba(${channel(1)}, ${channel(3)}, ${channel(5)}, ${alpha})`;
}

export function seriesLine(index) {
  return theme.series[index % theme.series.length];
}

// Area under a line: the series colour, light enough for the line to lead.
export function seriesFill(index) {
  return withAlpha(seriesLine(index), 0.18);
}

export function seriesBar(index) {
  return withAlpha(seriesLine(index), 0.9);
}

export function chartMuted() {
  return theme.muted;
}
