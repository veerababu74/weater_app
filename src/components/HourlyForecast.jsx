import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Droplets, Wind } from 'lucide-react';
import { getWeatherIconUrl, formatHour } from '../utils/helpers';
import './HourlyForecast.css';

const HourlyForecast = ({ data, units, timezone }) => {
  const scrollRef = useRef(null);

  if (!data || data.length === 0) return null;

  const unitSymbol = units === 'metric' ? '°' : '°F';

  const scroll = (direction) => {
    if (scrollRef.current) {
      const amount = direction === 'left' ? -240 : 240;
      scrollRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  return (
    <motion.div
      className="hourly-forecast glass-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="hourly-header">
        <h3 className="section-title">Hourly Forecast</h3>
        <div className="scroll-controls">
          <button className="scroll-btn" onClick={() => scroll('left')}>
            <ChevronLeft size={18} />
          </button>
          <button className="scroll-btn" onClick={() => scroll('right')}>
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="hourly-scroll" ref={scrollRef}>
        {data.map((hour, i) => (
          <motion.div
            key={hour.dt}
            className="hourly-item"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.04 }}
            whileHover={{ scale: 1.04, y: -4 }}
          >
            <span className="hourly-time">
              {i === 0 ? 'Now' : formatHour(hour.dt, timezone)}
            </span>
            <img
              src={getWeatherIconUrl(hour.weather.icon)}
              alt={hour.weather.description}
              className="hourly-icon"
            />
            <span className="hourly-temp">{hour.temp}{unitSymbol}</span>
            <div className="hourly-extra">
              <span className="hourly-rain" title="Chance of rain">
                <Droplets size={12} />
                {hour.pop}%
              </span>
              <span className="hourly-wind" title="Wind speed">
                <Wind size={12} />
                {Math.round(hour.windSpeed)}{units === 'metric' ? 'm/s' : 'mph'}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default HourlyForecast;
