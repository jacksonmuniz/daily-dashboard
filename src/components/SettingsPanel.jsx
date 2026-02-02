import React from 'react';
import { useWidgets } from '../context/WidgetContext';
import './SettingsPanel.css';

const SettingsPanel = ({ isOpen, onClose }) => {
  const { widgets, toggleWidget, moveWidgetUp, moveWidgetDown, updateGridSpan, weatherUnits, setWeatherUnits, theme, setTheme } = useWidgets();

  if (!isOpen) return null;

  return (
    <div className="settings-overlay" onClick={onClose}>
      <div className="settings-panel" onClick={(e) => e.stopPropagation()}>
        <div className="settings-header">
          <h2>Layout & Settings</h2>
          <button className="close-button" onClick={onClose} aria-label="Close settings">
            ×
          </button>
        </div>

        <div className="settings-content">
          <p className="settings-description">
            Customize your dashboard layout and widget visibility.
          </p>

          <div className="settings-section">
            <h3 className="settings-section-title">Theme</h3>
            <div className="theme-selector">
              <button
                className={`theme-button ${theme === 'midnight' ? 'active' : ''}`}
                onClick={() => setTheme('midnight')}
                title="Midnight Dark - Deep blue-black with blue accents"
              >
                <span className="theme-icon">🌙</span>
                <span className="theme-name">Midnight</span>
              </button>
              <button
                className={`theme-button ${theme === 'light' ? 'active' : ''}`}
                onClick={() => setTheme('light')}
                title="Crisp Light - Clean whites with blue accents"
              >
                <span className="theme-icon">☀️</span>
                <span className="theme-name">Light</span>
              </button>
              <button
                className={`theme-button ${theme === 'purple' ? 'active' : ''}`}
                onClick={() => setTheme('purple')}
                title="Royal Purple - Dark purple with violet accents"
              >
                <span className="theme-icon">🔮</span>
                <span className="theme-name">Purple</span>
              </button>
              <button
                className={`theme-button ${theme === 'forest' ? 'active' : ''}`}
                onClick={() => setTheme('forest')}
                title="Forest Green - Dark nature with emerald accents"
              >
                <span className="theme-icon">🌲</span>
                <span className="theme-name">Forest</span>
              </button>
              <button
                className={`theme-button ${theme === 'ocean' ? 'active' : ''}`}
                onClick={() => setTheme('ocean')}
                title="Ocean Blue - Deep ocean with cyan accents"
              >
                <span className="theme-icon">🌊</span>
                <span className="theme-name">Ocean</span>
              </button>
            </div>
          </div>

          <div className="settings-section">
            <h3 className="settings-section-title">Weather Units</h3>
            <div className="weather-units-toggle">
              <button
                className={`units-button ${weatherUnits === 'metric' ? 'active' : ''}`}
                onClick={() => setWeatherUnits('metric')}
              >
                Metric (°C, km/h)
              </button>
              <button
                className={`units-button ${weatherUnits === 'imperial' ? 'active' : ''}`}
                onClick={() => setWeatherUnits('imperial')}
              >
                Imperial (°F, mph)
              </button>
            </div>
          </div>

          <div className="settings-section">
            <h3 className="settings-section-title">Widget Layout</h3>
          </div>

          <div className="widget-list">
            {widgets.map((widget, index) => (
              <div key={widget.id} className="widget-list-item">
                <div className="widget-controls">
                  <div className="widget-reorder">
                    <button
                      className="reorder-button"
                      onClick={() => moveWidgetUp(widget.id)}
                      disabled={index === 0}
                      aria-label="Move up"
                      title="Move up"
                    >
                      ↑
                    </button>
                    <button
                      className="reorder-button"
                      onClick={() => moveWidgetDown(widget.id)}
                      disabled={index === widgets.length - 1}
                      aria-label="Move down"
                      title="Move down"
                    >
                      ↓
                    </button>
                  </div>

                  <label className="widget-checkbox-label">
                    <input
                      type="checkbox"
                      checked={widget.active}
                      onChange={() => toggleWidget(widget.id)}
                      className="widget-checkbox"
                    />
                    <span className="widget-name">{widget.title}</span>
                    <span className={`widget-status ${widget.active ? 'active' : 'inactive'}`}>
                      {widget.active ? 'Visible' : 'Hidden'}
                    </span>
                  </label>

                  <div className="widget-span-control">
                    <span className="span-label">Size:</span>
                    <div className="span-buttons">
                      {[1, 2, 3, 4].map(span => (
                        <button
                          key={span}
                          className={`span-button ${widget.gridSpan === span ? 'active' : ''}`}
                          onClick={() => updateGridSpan(widget.id, span)}
                          aria-label={`Set span to ${span}`}
                        >
                          {span}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="settings-footer">
          <button className="reset-button" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
