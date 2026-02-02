import React, { useState, useEffect } from 'react';
import { useWidgets } from '../context/WidgetContext';
import './CountdownWidget.css';

const CountdownWidget = ({ inModal = false }) => {
  const { countdowns, addCountdown, deleteCountdown, moveCountdownUp, moveCountdownDown, toggleCountdownDisplayMode, getCountdownDisplayMode } = useWidgets();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('12:00');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const calculateTimeRemaining = (target) => {
    const now = currentTime.getTime();
    const targetTime = new Date(target).getTime();
    const diff = targetTime - now;

    if (diff <= 0) return null;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    return { days, hours, minutes, seconds };
  };

  const handleAddCountdown = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDate) return;

    const [year, month, day] = newDate.split('-').map(Number);
    const [hours, minutes] = newTime.split(':').map(Number);

    addCountdown(newTitle.trim(), new Date(year, month - 1, day, hours, minutes));

    setNewTitle('');
    setNewDate('');
    setNewTime('12:00');
    setIsAdding(false);
  };

  const displayedCountdowns = inModal ? countdowns : countdowns.slice(0, 2);

  return (
    <div className="countdown-widget">
      <div className="countdown-list">
        {displayedCountdowns.map((countdown, index) => {
          const time = calculateTimeRemaining(countdown.target);
          const displayMode = getCountdownDisplayMode(countdown.id);

          return (
            <div key={countdown.id} className="countdown-item" style={{ borderLeftColor: countdown.color }}>
              <div className="countdown-item-header">
                <div className="countdown-title">{countdown.title}</div>
                <div className="countdown-actions">
                  <button
                    className="countdown-reorder"
                    onClick={() => moveCountdownUp(countdown.id)}
                    disabled={index === 0}
                    aria-label="Move up"
                    title="Move up"
                  >
                    ↑
                  </button>
                  <button
                    className="countdown-reorder"
                    onClick={() => moveCountdownDown(countdown.id)}
                    disabled={index === countdowns.length - 1}
                    aria-label="Move down"
                    title="Move down"
                  >
                    ↓
                  </button>
                  <button
                    className="countdown-mode-toggle"
                    onClick={() => toggleCountdownDisplayMode(countdown.id)}
                    aria-label="Toggle display mode"
                    title={displayMode === 'full' ? 'Show days only' : 'Show full timer'}
                  >
                    {displayMode === 'full' ? '⏱' : '📅'}
                  </button>
                  <button
                    className="countdown-delete"
                    onClick={() => deleteCountdown(countdown.id)}
                    aria-label="Delete countdown"
                  >
                    ×
                  </button>
                </div>
              </div>
              {time ? (
                displayMode === 'days' ? (
                  <div className="countdown-days-only">
                    <span className="days-value">{time.days}</span>
                    <span className="days-label">{time.days === 1 ? 'day' : 'days'} remaining</span>
                  </div>
                ) : (
                  <div className="countdown-timer">
                    <div className="time-unit">
                      <span className="time-value">{time.days}</span>
                      <span className="time-label">Days</span>
                    </div>
                    <div className="time-separator">:</div>
                    <div className="time-unit">
                      <span className="time-value">{time.hours}</span>
                      <span className="time-label">Hours</span>
                    </div>
                    <div className="time-separator">:</div>
                    <div className="time-unit">
                      <span className="time-value">{time.minutes}</span>
                      <span className="time-label">Mins</span>
                    </div>
                    <div className="time-separator">:</div>
                    <div className="time-unit">
                      <span className="time-value">{time.seconds}</span>
                      <span className="time-label">Secs</span>
                    </div>
                  </div>
                )
              ) : (
                <div className="countdown-complete">🎉 Completed!</div>
              )}
            </div>
          );
        })}
      </div>

      {isAdding ? (
        <form className="countdown-form" onSubmit={handleAddCountdown}>
          <input
            type="text"
            className="countdown-input"
            placeholder="Countdown title..."
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            autoFocus
          />
          <div className="countdown-datetime-inputs">
            <input
              type="date"
              className="countdown-date-input"
              value={newDate}
              onChange={(e) => setNewDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              required
            />
            <input
              type="time"
              className="countdown-time-input"
              value={newTime}
              onChange={(e) => setNewTime(e.target.value)}
              required
            />
          </div>
          <div className="countdown-form-actions">
            <button type="submit" className="countdown-submit">
              Add Countdown
            </button>
            <button
              type="button"
              className="countdown-cancel"
              onClick={() => {
                setIsAdding(false);
                setNewTitle('');
                setNewDate('');
                setNewTime('12:00');
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <button className="countdown-add-button" onClick={() => setIsAdding(true)}>
          + Add Countdown
        </button>
      )}
    </div>
  );
};

export default CountdownWidget;
