import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Droplets, Wind } from 'lucide-react';
import { getWeatherIconUrl, formatDay, formatFullDay } from '../utils/helpers';
import './DailyForecast.css';

const DailyForecast = ({ data, units }) => {
  const [expandedDay, setExpandedDay] = useState(null);

  if (!data || data.length === 0) return null;

  const unitSymbol = units === 'metric' ? '°' : '°F';
  const windUnit = units === 'metric' ? 'm/s' : 'mph';

  // Find global temp range for the progress bars
  const allTemps = data.flatMap(d => [d.tempMin, d.tempMax]);
  const globalMin = Math.min(...allTemps);
  const globalMax = Math.max(...allTemps);
  const range = globalMax - globalMin || 1;

  const toggleExpand = (dt) => {
    setExpandedDay(expandedDay === dt ? null : dt);
  };

  return (
    <motion.div
      className="daily-forecast glass-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <h3 className="section-title">7-Day Forecast</h3>

      <div className="daily-list">
        {data.map((day, i) => (
          <motion.div
            key={day.dt}
            className={`daily-item ${expandedDay === day.dt ? 'expanded' : ''}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + i * 0.05 }}
            onClick={() => toggleExpand(day.dt)}
          >
            <div className="daily-main">
              <div className="daily-day-col">
                <span className="daily-day">{formatDay(day.dt)}</span>
                <span className="daily-date-sub">{formatFullDay(day.dt)}</span>
              </div>

              <div className="daily-icon-col">
                <img
                  src={getWeatherIconUrl(day.weather.icon)}
                  alt={day.weather.description}
                  className="daily-icon"
                />
                <span className="daily-pop">
                  {day.pop > 0 && (
                    <>
                      <Droplets size={12} />
                      {day.pop}%
                    </>
                  )}
                </span>
              </div>

              <div className="daily-temp-col">
                <span className="daily-temp-min">{day.tempMin}{unitSymbol}</span>
                <div className="daily-temp-bar">
                  <div 
                    className="daily-temp-fill"
                    style={{
                      left: `${((day.tempMin - globalMin) / range) * 100}%`,
                      right: `${100 - ((day.tempMax - globalMin) / range) * 100}%`
                    }}
                  />
                </div>
                <span className="daily-temp-max">{day.tempMax}{unitSymbol}</span>
              </div>

              <ChevronDown
                size={16}
                className={`daily-expand-icon ${expandedDay === day.dt ? 'rotated' : ''}`}
              />
            </div>

            <AnimatePresence>
              {expandedDay === day.dt && (
                <motion.div
                  className="daily-detail"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="daily-detail-grid">
                    <div className="daily-detail-item">
                      <span className="detail-label">Condition</span>
                      <span className="detail-value">{day.weather.description}</span>
                    </div>
                    <div className="daily-detail-item">
                      <span className="detail-label">Humidity</span>
                      <span className="detail-value">{day.humidity}%</span>
                    </div>
                    <div className="daily-detail-item">
                      <span className="detail-label">Wind</span>
                      <span className="detail-value">{day.windSpeed} {windUnit}</span>
                    </div>
                    <div className="daily-detail-item">
                      <span className="detail-label">Rain Chance</span>
                      <span className="detail-value">{day.pop}%</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default DailyForecast;
