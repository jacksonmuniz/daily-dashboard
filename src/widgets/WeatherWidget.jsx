import React, { useState, useEffect } from 'react';
import { useWidgets } from '../context/WidgetContext';
import './WeatherWidget.css';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY || '';

const getWindDirection = (degrees) => {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round(degrees / 22.5) % 16;
  return directions[index];
};

const WeatherWidget = ({ inModal = false }) => {
  const { weatherData, setWeatherData, weatherUnits, setWeatherUnits, addWeatherWidgetCity, updateWeatherWidgetTitle } = useWidgets();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [city, setCity] = useState('The Hague');
  const [searchCity, setSearchCity] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  // Update widget title when city changes
  useEffect(() => {
    if (weatherData && updateWeatherWidgetTitle) {
      updateWeatherWidgetTitle(weatherData.location.name);
    }
  }, [weatherData]);

  const fetchWeather = async (location) => {
    if (!API_KEY) {
      setError('Weather API key not configured. Please add VITE_WEATHER_API_KEY to your .env file.');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(location)}&aqi=no`
      );

      if (!response.ok) {
        throw new Error('City not found');
      }

      const data = await response.json();
      setWeatherData(data);
      setCity(data.location.name);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const savedCity = localStorage.getItem('weather_city');
    if (savedCity) {
      setCity(savedCity);
      fetchWeather(savedCity);
    } else {
      fetchWeather(city);
    }
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchCity.trim()) {
      fetchWeather(searchCity.trim());
      localStorage.setItem('weather_city', searchCity.trim());
      setSearchCity('');
      setIsSearching(false);
    }
  };

  if (loading) return <div className="widget-loading">Loading weather...</div>;
  if (error) return <div className="widget-error">Error: {error}</div>;
  if (!weatherData) return null;

  const { location, current } = weatherData;
  const windDir = getWindDirection(current.wind_degree);
  const isMetric = weatherUnits === 'metric';

  const formatTemp = (celsius) => {
    if (isMetric) return `${Math.round(celsius)}°C`;
    const fahrenheit = (celsius * 9/5) + 32;
    return `${Math.round(fahrenheit)}°F`;
  };

  const formatSpeed = (kmh) => {
    if (isMetric) return `${kmh} km/h`;
    const mph = kmh * 0.621371;
    return `${Math.round(mph)} mph`;
  };

  const formatDistance = (km) => {
    if (isMetric) return `${km} km`;
    const miles = km * 0.621371;
    return `${(miles).toFixed(1)} mi`;
  };

  const formatPressure = (mb) => {
    if (isMetric) return `${mb} mb`;
    const inches = mb * 0.02953;
    return `${inches.toFixed(2)} in`;
  };

  const formatAltitude = (meters) => {
    if (isMetric) return `${Math.round(meters)} m`;
    const feet = meters * 3.28084;
    return `${Math.round(feet)} ft`;
  };

  return (
    <div className="weather-widget">
      {inModal && (
        <form className="weather-search" onSubmit={handleSearch}>
          {isSearching ? (
            <div className="weather-search-form">
              <input
                type="text"
                className="weather-search-input"
                placeholder="Enter city name..."
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                autoFocus
              />
              <div className="weather-search-actions">
                <button type="submit" className="weather-search-submit">Search</button>
                <button
                  type="button"
                  className="weather-search-cancel"
                  onClick={() => {
                    setIsSearching(false);
                    setSearchCity('');
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              className="weather-search-toggle"
              onClick={() => setIsSearching(true)}
            >
              🔍 Change City
            </button>
          )}
        </form>
      )}

      <div className="weather-header">
        <img
          src={`https:${current.condition.icon}`}
          alt={current.condition.text}
          className="weather-icon"
        />
        <div className="weather-location">
          <h3>{location.name}, {location.country}</h3>
          <p className="weather-date">
            {new Date(location.localtime).toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric'
            })}
            {inModal && ` • ${new Date(location.localtime).toLocaleTimeString('en-US', {
              hour: '2-digit',
              minute: '2-digit'
            })}`}
          </p>
        </div>
      </div>

      <div className="weather-main">
        <div className="temperature">
          <span className="temp-value">{formatTemp(current.temp_c)}</span>
        </div>
        <div className="weather-description">{current.condition.text}</div>
        <div className="feels-like">Feels like {formatTemp(current.feelslike_c)}</div>
      </div>

      {/* Basic details - always shown */}
      <div className="weather-details">
        <div className="weather-detail">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{current.humidity}%</span>
        </div>
        <div className="weather-detail">
          <span className="detail-label">Wind</span>
          <span className="detail-value">{formatSpeed(current.wind_kph)}</span>
        </div>
        <div className="weather-detail">
          <span className="detail-label">Dir</span>
          <span className="detail-value">{windDir}</span>
        </div>
        <div className="weather-detail">
          <span className="detail-label">UV</span>
          <span className="detail-value">{current.uv}</span>
        </div>
      </div>

      {/* Extended details - only shown in modal */}
      {inModal && (
        <div className="weather-extended">
          <div className="weather-detail-row">
            <div className="weather-detail">
              <span className="detail-label">Visibility</span>
              <span className="detail-value">{formatDistance(current.vis_km)}</span>
            </div>
            <div className="weather-detail">
              <span className="detail-label">Pressure</span>
              <span className="detail-value">{formatPressure(current.pressure_mb)}</span>
            </div>
          </div>
          <div className="weather-detail-row">
            <div className="weather-detail">
              <span className="detail-label">Wind Dir</span>
              <span className="detail-value">{windDir} ({current.wind_degree}°)</span>
            </div>
            <div className="weather-detail">
              <span className="detail-label">Gusts</span>
              <span className="detail-value">{formatSpeed(current.gust_kph)}</span>
            </div>
          </div>
          <div className="weather-detail-row">
            <div className="weather-detail">
              <span className="detail-label">Cloud</span>
              <span className="detail-value">{current.cloud}%</span>
            </div>
            <div className="weather-detail">
              <span className="detail-label">Dew Point</span>
              <span className="detail-value">{formatAltitude(current.dewpoint_c)}</span>
            </div>
          </div>
          {current.precip_mm > 0 && (
            <div className="weather-detail-row">
              <div className="weather-detail">
                <span className="detail-label">Precip</span>
                <span className="detail-value">{(current.precip_mm * (isMetric ? 1 : 0.03937)).toFixed(2)} {isMetric ? 'mm' : 'in'}</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default WeatherWidget;
