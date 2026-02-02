import React, { useState, useEffect } from 'react';
import './FlightWidget.css';

// Bounding box for The Hague region (Netherlands)
// lamin: min latitude, lomin: min longitude, lamax: max latitude, lomax: max longitude
const API_URL = 'https://opensky-network.org/api/states/all?lamin=51.90&lomin=3.7&lamax=52.20&lomax=4.6';

const FlightWidget = ({ inModal = false }) => {
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);

  const fetchFlights = async () => {
    setError(null);

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error('Failed to fetch flight data');
      }

      const data = await response.json();

      // Parse the flight states
      // Field indices: 0=icao24, 1=callsign, 2=origin_country, 7=baro_altitude, 8=on_ground,
      // 9=velocity, 10=true_track, 11=vertical_rate
      const newFlights = (data.states || [])
        .filter(state => state[1]) // Filter out flights without callsigns
        .map((state, index) => ({
          id: state[0], // Use ICAO 24-bit address as ID
          icao24: state[0],
          callsign: state[1].trim(),
          origin_country: state[2],
          altitude: state[7], // meters
          on_ground: state[8],
          velocity: state[9], // m/s
          heading: state[10], // degrees
          vertical_rate: state[11], // m/s
        }))
        .sort((a, b) => {
          // Sort by: airborne first, then by altitude descending
          if (a.on_ground !== b.on_ground) {
            return a.on_ground ? 1 : -1;
          }
          return (b.altitude || 0) - (a.altitude || 0);
        });

      // Merge with existing flights to prevent flickering
      setFlights(prevFlights => {
        const flightMap = new Map(prevFlights.map(f => [f.id, f]));

        // Update existing flights and add new ones
        newFlights.forEach(flight => {
          flightMap.set(flight.id, flight);
        });

        // Remove flights that are no longer in the new data
        const newIds = new Set(newFlights.map(f => f.id));
        flightMap.forEach((_, id) => {
          if (!newIds.has(id)) {
            flightMap.delete(id);
          }
        });

        return Array.from(flightMap.values()).sort((a, b) => {
          if (a.on_ground !== b.on_ground) {
            return a.on_ground ? 1 : -1;
          }
          return (b.altitude || 0) - (a.altitude || 0);
        });
      });

      setLastUpdate(new Date());
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFlights();
    // Refresh every 60 seconds
    const interval = setInterval(fetchFlights, 60000);
    return () => clearInterval(interval);
  }, []);

  const displayedFlights = inModal ? flights : flights.slice(0, 2); // Show all in modal, 2 in card

  const formatAltitude = (meters) => {
    if (!meters) return 'N/A';
    const feet = Math.round(meters * 3.28084);
    return `${feet.toLocaleString()} ft`;
  };

  const formatVelocity = (ms) => {
    if (!ms) return 'N/A';
    const knots = Math.round(ms * 1.94384);
    return `${knots} kts`;
  };

  const getVerticalStatus = (verticalRate) => {
    if (!verticalRate || verticalRate === 0) return '';
    if (verticalRate > 1) return '↑ Climbing';
    if (verticalRate < -1) return '↓ Descending';
    return '';
  };

  const getHeadingArrow = (heading) => {
    if (!heading) return '—';
    const directions = ['↑', '↗', '→', '↘', '↓', '↙', '←', '↖'];
    const index = Math.round(heading / 45) % 8;
    return directions[index];
  };

  if (loading) return <div className="widget-loading">Loading flights...</div>;
  if (error) return <div className="widget-error">Error: {error}</div>;

  return (
    <div className="flight-widget">
      <div className="flight-header-info">
        <span className="flight-count">{flights.length} aircraft in area</span>
        {lastUpdate && (
          <span className="flight-update">
            Updated {lastUpdate.toLocaleTimeString()}
          </span>
        )}
      </div>

      <div className="flight-list">
        {flights.length === 0 ? (
          <div className="no-flights">No flights in the area</div>
        ) : (
          displayedFlights.map(flight => (
            <div key={flight.id} className="flight-item">
              <div className="flight-info">
                {inModal ? (
                  <a
                    href={`https://www.flightradar24.com/${flight.callsign}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flight-number-link"
                  >
                    {flight.callsign}
                  </a>
                ) : (
                  <span className="flight-number">{flight.callsign}</span>
                )}
                <span className={`flight-status ${flight.on_ground ? 'status-landed' : 'status-inflight'}`}>
                  {flight.on_ground ? 'On Ground' : 'Airborne'}
                </span>
              </div>

              {!flight.on_ground && (
                <>
                  <div className="flight-details">
                    <div className="flight-detail">
                      <span className="detail-label">Altitude</span>
                      <span className="detail-value">{formatAltitude(flight.altitude)}</span>
                    </div>
                    <div className="flight-detail">
                      <span className="detail-label">Speed</span>
                      <span className="detail-value">{formatVelocity(flight.velocity)}</span>
                    </div>
                    <div className="flight-detail">
                      <span className="detail-label">Heading</span>
                      <span className="detail-value">{getHeadingArrow(flight.heading)} {Math.round(flight.heading)}°</span>
                    </div>
                  </div>

                  {getVerticalStatus(flight.vertical_rate) && (
                    <div className="vertical-status">
                      {getVerticalStatus(flight.vertical_rate)}
                      {flight.vertical_rate && (
                        <span className="vertical-rate">
                          ({Math.abs(flight.vertical_rate).toFixed(1)} m/s)
                        </span>
                      )}
                    </div>
                  )}
                </>
              )}

              <div className="flight-meta">
                <span className="origin-country">{flight.origin_country}</span>
              </div>
            </div>
          ))
        )}
      </div>

      <button className="flight-refresh-button" onClick={fetchFlights} disabled={loading}>
        {loading ? '⏳' : '🔄'} Refresh
      </button>
    </div>
  );
};

export default FlightWidget;
