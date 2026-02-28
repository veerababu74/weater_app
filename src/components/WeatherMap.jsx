import { useState } from 'react';
import { motion } from 'framer-motion';
import { Map, Layers } from 'lucide-react';
import './WeatherMap.css';

const WeatherMap = ({ lat, lon }) => {
  const [layer, setLayer] = useState('temp_new');
  const API_KEY = '4d8fb5b93d4af21d66a2948710284366';

  const layers = [
    { id: 'temp_new', label: 'Temperature' },
    { id: 'precipitation_new', label: 'Rain' },
    { id: 'clouds_new', label: 'Clouds' },
    { id: 'wind_new', label: 'Wind' },
    { id: 'pressure_new', label: 'Pressure' }
  ];

  if (!lat || !lon) return null;

  const zoom = 8;
  const tilesUrl = `https://tile.openweathermap.org/map/${layer}/{z}/{x}/{y}.png?appid=${API_KEY}`;

  return (
    <motion.div
      className="weather-map glass-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.55 }}
    >
      <div className="map-header">
        <h3 className="section-title">
          <Map size={18} />
          Weather Map
        </h3>
        <div className="map-layers">
          {layers.map(l => (
            <button
              key={l.id}
              className={`layer-btn ${layer === l.id ? 'active' : ''}`}
              onClick={() => setLayer(l.id)}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      <div className="map-container">
        <iframe
          title="Weather Map"
          className="map-iframe"
          src={`https://openweathermap.org/weathermap?basemap=map&cities=true&layer=${layer.replace('_new', '')}&lat=${lat}&lon=${lon}&zoom=${zoom}`}
          allowFullScreen
        />
      </div>
    </motion.div>
  );
};

export default WeatherMap;
