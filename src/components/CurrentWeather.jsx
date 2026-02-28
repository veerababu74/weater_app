import { motion } from 'framer-motion';
import { 
  Thermometer, Droplets, Wind, Eye, Gauge, Sunrise, Sunset, CloudRain
} from 'lucide-react';
import { getWeatherIconUrl, formatTime, getWindDirection } from '../utils/helpers';
import './CurrentWeather.css';

const CurrentWeather = ({ data, units, timezone }) => {
  if (!data) return null;

  const isNight = data.dt < data.sunrise || data.dt > data.sunset;
  const unitSymbol = units === 'metric' ? '°C' : '°F';
  const windUnit = units === 'metric' ? 'm/s' : 'mph';

  return (
    <motion.div
      className="current-weather"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="cw-main">
        <div className="cw-left">
          <motion.div
            className="cw-location"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="cw-city">{data.name}</h1>
            <span className="cw-country">{data.country}</span>
          </motion.div>

          <motion.div
            className="cw-temp-group"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 100 }}
          >
            <span className="cw-temp">{data.temp}</span>
            <span className="cw-unit">{unitSymbol}</span>
          </motion.div>

          <motion.div
            className="cw-details-text"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <p className="cw-description">{data.weather.description}</p>
            <p className="cw-feels">Feels like {data.feelsLike}{unitSymbol}</p>
            <p className="cw-minmax">
              H: {data.tempMax}{unitSymbol} &nbsp;·&nbsp; L: {data.tempMin}{unitSymbol}
            </p>
          </motion.div>
        </div>

        <motion.div
          className="cw-right"
          initial={{ opacity: 0, scale: 0.5, rotate: -30 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 80 }}
        >
          <img
            src={getWeatherIconUrl(data.weather.icon, '4x')}
            alt={data.weather.description}
            className="cw-icon"
          />
        </motion.div>
      </div>

      <motion.div
        className="cw-grid"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <div className="cw-grid-item">
          <Thermometer size={20} className="grid-icon" />
          <div className="grid-info">
            <span className="grid-label">Feels Like</span>
            <span className="grid-value">{data.feelsLike}{unitSymbol}</span>
          </div>
        </div>

        <div className="cw-grid-item">
          <Droplets size={20} className="grid-icon" />
          <div className="grid-info">
            <span className="grid-label">Humidity</span>
            <span className="grid-value">{data.humidity}%</span>
          </div>
        </div>

        <div className="cw-grid-item">
          <Wind size={20} className="grid-icon" />
          <div className="grid-info">
            <span className="grid-label">Wind</span>
            <span className="grid-value">
              {data.windSpeed} {windUnit} {getWindDirection(data.windDeg)}
            </span>
          </div>
        </div>

        <div className="cw-grid-item">
          <Eye size={20} className="grid-icon" />
          <div className="grid-info">
            <span className="grid-label">Visibility</span>
            <span className="grid-value">{(data.visibility / 1000).toFixed(1)} km</span>
          </div>
        </div>

        <div className="cw-grid-item">
          <Gauge size={20} className="grid-icon" />
          <div className="grid-info">
            <span className="grid-label">Pressure</span>
            <span className="grid-value">{data.pressure} hPa</span>
          </div>
        </div>

        <div className="cw-grid-item">
          <CloudRain size={20} className="grid-icon" />
          <div className="grid-info">
            <span className="grid-label">Cloudiness</span>
            <span className="grid-value">{data.clouds}%</span>
          </div>
        </div>

        <div className="cw-grid-item">
          <Sunrise size={20} className="grid-icon sunrise-icon" />
          <div className="grid-info">
            <span className="grid-label">Sunrise</span>
            <span className="grid-value">{formatTime(data.sunrise, timezone)}</span>
          </div>
        </div>

        <div className="cw-grid-item">
          <Sunset size={20} className="grid-icon sunset-icon" />
          <div className="grid-info">
            <span className="grid-label">Sunset</span>
            <span className="grid-value">{formatTime(data.sunset, timezone)}</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CurrentWeather;
