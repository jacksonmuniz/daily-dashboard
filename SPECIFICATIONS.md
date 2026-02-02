# Dashboard Specifications

## Overview
A customizable React dashboard with 7 widget types, localStorage persistence, and real-time API integrations.

---

## Widget Specifications

### 1. Weather Widget
- **API:** WeatherAPI.com
- **Data Points:**
  - Temperature (°C/°F) - user selectable
  - "Feels like" temperature
  - Weather condition with icon
  - Humidity percentage
  - Wind speed & direction (km/h or mph, compass)
  - UV Index
  - Visibility (km or miles)
  - Pressure (mb or inches)
  - Wind gusts
  - Cloud cover percentage
  - Dew point
  - Precipitation (when present)
- **Features:**
  - City search in modal view
  - Dynamic title shows selected city name
  - Unit toggle: Metric/Imperial (saved in settings)
- **Card View:** Shows 4 data points (humidity, wind, direction, UV)
- **Modal View:** Shows all data points + city search

### 2. News Feed Widget
- **API:** NYTimes RSS via CORS proxy
- **Data Points:**
  - Article title
  - Source/Author
  - Publication date (relative time)
  - Article description
  - Link to full article
- **Features:**
  - Shows 5 articles
  - Card view: Title + metadata
  - Modal view: Title + metadata + description + link
- **Update:** Fetches on load

### 3. Flight Tracker Widget
- **API:** OpenSky Network (free public API)
- **Coverage:** The Hague region (bounding box: 51.90-52.20°N, 3.70-4.60°E)
- **Data Points:**
  - Callsign
  - Origin country
  - Status (Airborne/On Ground)
  - Altitude (feet)
  - Speed (knots)
  - Heading (degrees with arrow)
  - Vertical rate (climbing/descending)
- **Features:**
  - Auto-refresh every 60 seconds
  - Card view: 2 aircraft
  - Modal view: All aircraft with flightradar24.com links
  - Smart updates: No flicker (updates by ICAO ID)

### 4. Countdowns Widget
- **Data Points:**
  - Title
  - Target date/time
  - Time remaining (days:hours:mins:secs OR days only)
  - Color coding
- **Features:**
  - Add/delete countdowns
  - Toggle display mode per countdown (full timer or days-only)
  - Reorder with up/down buttons
  - Auto-refreshes every second
  - localStorage persistence

### 5. AI Summary Widget
- **Status:** UI ready, needs API integration
- **Planned:** OpenAI or Anthropic API
- **Features:**
  - Text input area
  - Generate summary button
  - Output display area
  - No modal (interactive widget)

### 6. Random Fact Widget
- **API:** uselessfacts.jsph.pl (public API)
- **Features:**
  - Auto-loads random fact on mount
  - Refresh button for new facts
  - No modal (interactive widget)

### 7. Quick Notes Widget
- **Features:**
  - Textarea for notes
  - Auto-save to localStorage (500ms debounce)
  - Character count
  - Clear button with confirmation
  - Syncs between card and modal view
  - No modal (interactive widget)
  - Grid span: 2 columns (larger)

---

## Dashboard Features

### Layout System
- **CSS Grid** with responsive breakpoints:
  - Desktop: Up to 4 columns
  - Tablet: Up to 2 columns
  - Mobile: 1 column
- **Widget Grid Span:** 1-4 columns per widget
- **Reordering:** Up/down buttons for each widget
- **Visibility Toggle:** Checkbox per widget

### Modal System
- **Opens on click** for most widgets
- **Exception:** AI Summary, Quick Notes, Random Fact (interactive widgets)
- **Features:**
  - Backdrop blur effect
  - Close on X, click outside, or Escape key
  - Full-screen overlay style
  - Shows expanded widget content

### Settings Panel
- **Button:** "Layout & Settings" in header
- **Options:**
  - Weather Units: Metric (°C, km/h) / Imperial (°F, mph)
  - Widget visibility toggles
  - Widget reordering (↑↓)
  - Widget size (1-4 columns)

### Data Persistence
- **localStorage keys:**
  - `dashboard_widgets` - Widget configuration
  - `countdowns_data` - Countdown data
  - `countdown_display_mode` - Per-countdown display settings
  - `quick_notes_data` - Notes content
  - `weather_units` - Metric/Imperial preference
  - `weather_city` - Last selected city

---

## Technical Stack

- **React 18** - UI library
- **Vite** - Build tool
- **React Context API** - State management
- **CSS Grid** - Layout system
- **localStorage** - Client-side persistence
- **Fetch API** - HTTP requests

---

## Widget Interaction Rules

### Click to Open Modal
- Weather
- News Feed
- Flight Tracker
- Countdowns

### No Modal (Interactive Widgets)
- AI Summary - typing in textarea
- Quick Notes - typing in textarea
- Random Fact - clicking refresh button

---

## API Keys Required

| API | Required | Key Name |
|-----|----------|----------|
| WeatherAPI.com | Yes | `VITE_WEATHER_API_KEY` |
| OpenSky Network | No (public) | - |
| NYTimes RSS | No (public) | - |
| uselessfacts.jsph.pl | No (public) | - |
| OpenAI (optional) | No | `VITE_OPENAI_API_KEY` |
| Anthropic (optional) | No | `VITE_ANTHROPIC_API_KEY` |

---

## File Structure

```
src/
├── components/
│   ├── Dashboard.jsx          # Main dashboard with widget cards
│   ├── Dashboard.css
│   ├── Modal.jsx              # Modal overlay component
│   ├── Modal.css
│   └── SettingsPanel.jsx      # Settings with layout controls
│       └── SettingsPanel.css
├── context/
│   └── WidgetContext.jsx      # Global state management
├── widgets/
│   ├── WeatherWidget.jsx
│   ├── WeatherWidget.css
│   ├── NewsWidget.jsx
│   ├── NewsWidget.css
│   ├── FlightWidget.jsx
│   ├── FlightWidget.css
│   ├── CountdownWidget.jsx
│   ├── CountdownWidget.css
│   ├── AISummaryWidget.jsx
│   ├── AISummaryWidget.css
│   ├── RandomFactWidget.jsx
│   ├── RandomFactWidget.css
│   ├── NotesWidget.jsx
│   └── NotesWidget.css
├── App.jsx
└── main.jsx
```

---

## Responsive Breakpoints

- **Desktop:** > 768px - Full grid (up to 4 columns)
- **Tablet:** 481-768px - 2 columns max
- **Mobile:** ≤ 480px - 1 column

---

## Color Scheme (Dark Mode)

- Background: `#18181b`
- Card background: `rgba(255, 255, 255, 0.03)`
- Border: `rgba(255, 255, 255, 0.06)`
- Text primary: `#e4e4e7`
- Text secondary: `#a1a1aa`
- Text muted: `#71717a`
- Accent blue: `#58a6ff` / `#3b82f6`
- Success green: `#22c55e`
- Warning yellow: `#eab308`
- Error red: `#ef4444`
