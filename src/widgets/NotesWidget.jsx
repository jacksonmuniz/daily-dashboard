import React, { useState, useEffect } from 'react';
import { useWidgets } from '../context/WidgetContext';
import './NotesWidget.css';

const NotesWidget = () => {
  const { notes, setNotes } = useWidgets();
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    setNotes(e.target.value);
    setSaved(false);
  };

  const handleClear = () => {
    if (confirm('Are you sure you want to clear all notes?')) {
      setNotes('');
    }
  };

  // Show saved indicator briefly when notes change externally
  useEffect(() => {
    setSaved(true);
    const timer = setTimeout(() => setSaved(false), 2000);
    return () => clearTimeout(timer);
  }, [notes]);

  return (
    <div className="notes-widget">
      <textarea
        className="notes-textarea"
        placeholder="Type your notes here... Auto-saves to browser storage."
        value={notes}
        onChange={handleChange}
      />
      <div className="notes-footer">
        <span className="notes-char-count">{notes.length} characters</span>
        <button className="notes-clear-button" onClick={handleClear}>
          🗑️ Clear
        </button>
      </div>
    </div>
  );
};

export default NotesWidget;
