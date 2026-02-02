# Personal Dashboard

A customizable React dashboard with widget-based layout, local storage persistence, and API integrations.

## Features

- **7 Widget Types:** Weather, News Feed, Flight Tracker, Countdowns, AI Summary, Random Fact, Quick Notes
- **Responsive Grid Layout:** Configure widget size (1-4 columns) and reordering
- **Modal System:** Expand widgets for full interaction
- **localStorage Persistence:** All settings and data saved automatically
- **Modern Dark Mode:** Sleek glassmorphism design

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure API Keys:**

   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

   Add your API keys to `.env`:

   ```env
   # WeatherAPI.com (required for Weather widget)
   # Get free key at https://www.weatherapi.com/
   VITE_WEATHER_API_KEY=your_key_here

   # OpenAI (optional, for AI Summary)
   VITE_OPENAI_API_KEY=your_key_here

   # Anthropic (optional, alternative for AI Summary)
   VITE_ANTHROPIC_API_KEY=your_key_here

   # News API (optional, for News Feed)
   VITE_NEWS_API_KEY=your_key_here

   # AviationStack (optional, for Flight Tracker)
   VITE_AVIATION_API_KEY=your_key_here
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## Widget Status

| Widget | Status | API Required |
|--------|--------|--------------|
| Weather | ✅ Complete | WeatherAPI.com |
| Random Fact | ✅ Complete | None (public API) |
| Countdowns | ✅ Complete | None |
| Quick Notes | ✅ Complete | None |
| AI Summary | ⏳ Ready | OpenAI/Anthropic |
| News Feed | ⏳ Ready | News API |
| Flight Tracker | ⏳ Ready | AviationStack |

## Widget Features

### Weather
- Current conditions with icon
- Temperature (°C/°F)
- Humidity, wind speed, UV index
- City search (click widget to change)

### Countdowns
- Add/delete countdowns
- Toggle display mode (full timer or days-only)
- Reorder with up/down buttons
- Color-coded items

### Quick Notes
- Auto-saves to localStorage
- Character count
- Clear button with confirmation

### Random Fact
- Fetches from uselessfacts.jsph.pl
- Refresh for new fact

## Customization

### Widget Layout
1. Click "Layout & Settings" button
2. Use checkboxes to toggle widgets
3. Use ↑↓ buttons to reorder
4. Use Size buttons (1-4) to set grid span

### Grid System
- Desktop: Up to 4 columns
- Tablet: Up to 2 columns
- Mobile: 1 column

## Tech Stack

- React 18
- Vite
- CSS Grid
- localStorage
- Fetch API
