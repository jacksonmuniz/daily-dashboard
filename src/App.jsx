import React from 'react';
import Dashboard from './components/Dashboard';
import { WidgetProvider } from './context/WidgetContext';
import './App.css';

function App() {
  return (
    <WidgetProvider>
      <Dashboard />
    </WidgetProvider>
  );
}

export default App;
