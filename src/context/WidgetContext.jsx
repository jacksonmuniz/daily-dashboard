import React, { createContext, useContext, useState, useEffect } from 'react';
import WeatherWidget from '../widgets/WeatherWidget';
import NewsWidget from '../widgets/NewsWidget';
import FlightWidget from '../widgets/FlightWidget';
import CountdownWidget from '../widgets/CountdownWidget';
import AISummaryWidget from '../widgets/AISummaryWidget';
import RandomFactWidget from '../widgets/RandomFactWidget';
import NotesWidget from '../widgets/NotesWidget';

// Map component names to actual components
const widgetComponents = {
  WeatherWidget,
  NewsWidget,
  FlightWidget,
  CountdownWidget,
  AISummaryWidget,
  RandomFactWidget,
  NotesWidget,
};

// Default widget registry
const defaultWidgets = [
  { id: 1, title: 'Weather', active: true, component: 'WeatherWidget', gridSpan: 1 },
  { id: 2, title: 'News Feed', active: true, component: 'NewsWidget', gridSpan: 1 },
  { id: 3, title: 'Flight Tracker', active: true, component: 'FlightWidget', gridSpan: 1 },
  { id: 4, title: 'Countdowns', active: true, component: 'CountdownWidget', gridSpan: 1 },
  { id: 5, title: 'AI Summary', active: true, component: 'AISummaryWidget', gridSpan: 1 },
  { id: 6, title: 'Random Fact', active: true, component: 'RandomFactWidget', gridSpan: 1 },
  { id: 7, title: 'Quick Notes', active: true, component: 'NotesWidget', gridSpan: 2 },
];

// Default countdowns
const defaultCountdowns = [
  { id: 1, title: 'New Year', target: new Date(Date.UTC(2026, 0, 1)).toISOString(), color: '#58a6ff' },
  { id: 2, title: 'Product Launch', target: new Date(Date.UTC(2025, 5, 15)).toISOString(), color: '#3fb950' },
  { id: 3, title: 'Conference', target: new Date(Date.UTC(2025, 7, 20)).toISOString(), color: '#d29922' },
];

const COLORS = ['#58a6ff', '#3fb950', '#d29922', '#f85149', '#a371f7', '#ff7b72'];

// localStorage keys
const STORAGE_KEY = 'dashboard_widgets';
const COUNTDOWNS_STORAGE_KEY = 'countdowns_data';
const COUNTDOWN_DISPLAY_MODE_KEY = 'countdown_display_mode';
const NOTES_STORAGE_KEY = 'quick_notes_data';
const WEATHER_UNITS_KEY = 'weather_units'; // 'metric' or 'imperial'
const THEME_KEY = 'dashboard_theme'; // theme preference

// Create Context
const WidgetContext = createContext();

// Custom hook to use the Widget Context
export const useWidgets = () => {
  const context = useContext(WidgetContext);
  if (!context) {
    throw new Error('useWidgets must be used within a WidgetProvider');
  }
  return context;
};

// Provider Component
export const WidgetProvider = ({ children }) => {
  const [widgets, setWidgets] = useState(() => {
    // Load from localStorage on init
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const loaded = JSON.parse(saved);
      // Ensure gridSpan exists for legacy data
      return loaded.map(w => ({ ...w, gridSpan: w.gridSpan || 1 }));
    }
    return defaultWidgets;
  });

  // Countdowns state - shared across all CountdownWidget instances
  const [countdowns, setCountdowns] = useState(() => {
    const saved = localStorage.getItem(COUNTDOWNS_STORAGE_KEY);
    if (saved) {
      const loaded = JSON.parse(saved);
      // Convert date strings back to Date objects
      return loaded.map(c => ({ ...c, target: new Date(c.target) }));
    }
    return defaultCountdowns;
  });

  // Countdown display modes - maps countdown id to 'full' or 'days'
  const [countdownDisplayModes, setCountdownDisplayModes] = useState(() => {
    const saved = localStorage.getItem(COUNTDOWN_DISPLAY_MODE_KEY);
    return saved ? JSON.parse(saved) : {};
  });

  // Notes state - shared across all NotesWidget instances
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem(NOTES_STORAGE_KEY);
    return saved || '';
  });

  // Weather units preference - 'metric' (C, km/h, km) or 'imperial' (F, mph, miles)
  const [weatherUnits, setWeatherUnits] = useState(() => {
    const saved = localStorage.getItem(WEATHER_UNITS_KEY);
    return saved || 'metric';
  });

  // Weather data - shared for title updates
  const [weatherData, setWeatherData] = useState(null);

  // Theme preference
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem(THEME_KEY);
    return saved || 'midnight';
  });

  // Save widgets to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(widgets));
  }, [widgets]);

  // Save countdowns to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(COUNTDOWNS_STORAGE_KEY, JSON.stringify(countdowns));
  }, [countdowns]);

  // Save display modes to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(COUNTDOWN_DISPLAY_MODE_KEY, JSON.stringify(countdownDisplayModes));
  }, [countdownDisplayModes]);

  // Save notes to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(NOTES_STORAGE_KEY, notes);
  }, [notes]);

  // Save weather units to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(WEATHER_UNITS_KEY, weatherUnits);
  }, [weatherUnits]);

  // Apply theme to document and save to localStorage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  // Toggle widget active state
  const toggleWidget = (id) => {
    setWidgets(prevWidgets =>
      prevWidgets.map(widget =>
        widget.id === id
          ? { ...widget, active: !widget.active }
          : widget
      )
    );
  };

  // Reorder widgets - move widget to new position
  const reorderWidget = (fromIndex, toIndex) => {
    setWidgets(prevWidgets => {
      const newWidgets = [...prevWidgets];
      const [removed] = newWidgets.splice(fromIndex, 1);
      newWidgets.splice(toIndex, 0, removed);
      return newWidgets;
    });
  };

  // Move widget up
  const moveWidgetUp = (id) => {
    setWidgets(prevWidgets => {
      const index = prevWidgets.findIndex(w => w.id === id);
      if (index === 0) return prevWidgets;
      const newWidgets = [...prevWidgets];
      [newWidgets[index - 1], newWidgets[index]] = [newWidgets[index], newWidgets[index - 1]];
      return newWidgets;
    });
  };

  // Move widget down
  const moveWidgetDown = (id) => {
    setWidgets(prevWidgets => {
      const index = prevWidgets.findIndex(w => w.id === id);
      if (index === prevWidgets.length - 1) return prevWidgets;
      const newWidgets = [...prevWidgets];
      [newWidgets[index], newWidgets[index + 1]] = [newWidgets[index + 1], newWidgets[index]];
      return newWidgets;
    });
  };

  // Update widget grid span
  const updateGridSpan = (id, span) => {
    setWidgets(prevWidgets =>
      prevWidgets.map(widget =>
        widget.id === id
          ? { ...widget, gridSpan: Math.max(1, Math.min(4, span)) }
          : widget
      )
    );
  };

  // Countdown management functions
  const addCountdown = (title, target) => {
    const newCountdown = {
      id: Date.now(),
      title,
      target,
      color: COLORS[countdowns.length % COLORS.length],
    };
    setCountdowns([...countdowns, newCountdown]);
  };

  const deleteCountdown = (id) => {
    setCountdowns(countdowns.filter(c => c.id !== id));
  };

  const moveCountdownUp = (id) => {
    setCountdowns(prevCountdowns => {
      const index = prevCountdowns.findIndex(c => c.id === id);
      if (index === 0) return prevCountdowns;
      const newCountdowns = [...prevCountdowns];
      [newCountdowns[index - 1], newCountdowns[index]] = [newCountdowns[index], newCountdowns[index - 1]];
      return newCountdowns;
    });
  };

  const moveCountdownDown = (id) => {
    setCountdowns(prevCountdowns => {
      const index = prevCountdowns.findIndex(c => c.id === id);
      if (index === prevCountdowns.length - 1) return prevCountdowns;
      const newCountdowns = [...prevCountdowns];
      [newCountdowns[index], newCountdowns[index + 1]] = [newCountdowns[index + 1], newCountdowns[index]];
      return newCountdowns;
    });
  };

  const toggleCountdownDisplayMode = (id) => {
    setCountdownDisplayModes(prev => ({
      ...prev,
      [id]: prev[id] === 'days' ? 'full' : 'days'
    }));
  };

  const getCountdownDisplayMode = (id) => {
    return countdownDisplayModes[id] || 'full';
  };

  // Get active widgets
  const getActiveWidgets = () => widgets.filter(widget => widget.active);

  // Get component by name
  const getWidgetComponent = (componentName) => {
    return widgetComponents[componentName];
  };

  const value = {
    widgets,
    setWidgets,
    countdowns,
    notes,
    setNotes,
    weatherUnits,
    setWeatherUnits,
    weatherData,
    setWeatherData,
    theme,
    setTheme,
    addCountdown,
    deleteCountdown,
    moveCountdownUp,
    moveCountdownDown,
    toggleCountdownDisplayMode,
    getCountdownDisplayMode,
    toggleWidget,
    reorderWidget,
    moveWidgetUp,
    moveWidgetDown,
    updateGridSpan,
    getActiveWidgets,
    getWidgetComponent,
    widgetComponents,
  };

  return (
    <WidgetContext.Provider value={value}>
      {children}
    </WidgetContext.Provider>
  );
};

export default WidgetContext;
