import React, { useState } from 'react';
import { useWidgets } from '../context/WidgetContext';
import SettingsPanel from './SettingsPanel';
import Modal from './Modal';
import './Dashboard.css';

// Widget icons mapping
const widgetIcons = {
  WeatherWidget: '☀️',
  NewsWidget: '📰',
  FlightWidget: '✈️',
  CountdownWidget: '⏱️',
  AISummaryWidget: '🤖',
  RandomFactWidget: '💡',
  NotesWidget: '📝',
};

// Individual Widget Card Component
const WidgetCard = ({ widget, onClick }) => {
  const { getWidgetComponent } = useWidgets();
  const icon = widgetIcons[widget.component] || '📦';
  const WidgetComponent = getWidgetComponent(widget.component);
  const gridSpan = widget.gridSpan || 1;

  // Widgets that should prevent modal opening when clicking content (interactive widgets)
  const interactiveWidgets = ['AISummaryWidget', 'NotesWidget', 'RandomFactWidget'];
  const isInteractive = interactiveWidgets.includes(widget.component);

  return (
    <div
      className={`widget-card ${gridSpan > 1 ? `span-${gridSpan}` : ''}`}
      style={{ gridColumn: `span ${gridSpan}` }}
      onClick={isInteractive ? undefined : () => onClick(widget)}
      role={isInteractive ? undefined : "button"}
      tabIndex={isInteractive ? undefined : 0}
      aria-label={isInteractive ? undefined : `Open ${widget.title} widget`}
      onKeyDown={isInteractive ? undefined : (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick(widget);
        }
      }}
    >
      <div className="widget-card-header">
        <span className="widget-icon">{icon}</span>
        <h3 className="widget-title">{widget.title}</h3>
      </div>
      <div className="widget-content">
        {WidgetComponent ? (
          <div className="widget-preview">
            <WidgetComponent inModal={false} />
          </div>
        ) : (
          <div className="placeholder-container">
            <span className="placeholder-icon">{icon}</span>
            <p className="placeholder-text">Component not found</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Widget expanded content component
const WidgetExpandedContent = ({ widget }) => {
  const { getWidgetComponent } = useWidgets();
  const WidgetComponent = getWidgetComponent(widget.component);

  if (!WidgetComponent) {
    return (
      <div className="widget-error-state">
        <span className="error-icon">⚠️</span>
        <p>Component <strong>{widget.component}</strong> not found.</p>
      </div>
    );
  }

  return (
    <div className="widget-expanded">
      <WidgetComponent inModal={true} />
    </div>
  );
};

// Main Dashboard Component
const Dashboard = () => {
  const { getActiveWidgets, weatherData, widgets } = useWidgets();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [selectedWidget, setSelectedWidget] = useState(null);

  // Filter and render only active widgets, with dynamic titles
  const activeWidgets = getActiveWidgets().map(widget => {
    // Update Weather widget title to show city name
    if (widget.component === 'WeatherWidget' && weatherData?.location?.name) {
      return { ...widget, title: weatherData.location.name };
    }
    return widget;
  });

  const handleWidgetClick = (widget) => {
    setSelectedWidget(widget);
  };

  const handleCloseModal = () => {
    setSelectedWidget(null);
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Dashboard</h1>
          <p className="header-subtitle">Manage your widgets</p>
        </div>
        <button
          className="settings-button"
          onClick={() => setIsSettingsOpen(true)}
          aria-label="Open settings"
        >
          <span className="settings-icon">⚙️</span>
          <span>Layout & Settings</span>
        </button>
      </header>

      <div className="widget-grid">
        {activeWidgets.map(widget => (
          <WidgetCard
            key={widget.id}
            widget={widget}
            onClick={handleWidgetClick}
          />
        ))}
      </div>

      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

      <Modal
        isOpen={selectedWidget !== null}
        onClose={handleCloseModal}
        title={selectedWidget?.title}
      >
        {selectedWidget && <WidgetExpandedContent widget={selectedWidget} />}
      </Modal>
    </div>
  );
};

export default Dashboard;
