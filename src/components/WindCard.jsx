import { motion } from 'framer-motion';
import { Wind, Navigation } from 'lucide-react';
import { getWindDirection } from '../utils/helpers';
import './WindCard.css';

const WindCard = ({ speed, deg, gust, units }) => {
  const windUnit = units === 'metric' ? 'm/s' : 'mph';
  const direction = getWindDirection(deg);

  return (
    <motion.div
      className="wind-card glass-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <h3 className="section-title">
        <Wind size={18} />
        Wind
      </h3>

      <div className="wind-content">
        <motion.div
          className="wind-compass"
          initial={{ opacity: 0, rotate: -90 }}
          animate={{ opacity: 1, rotate: 0 }}
          transition={{ delay: 0.6, type: 'spring', stiffness: 60 }}
        >
          <div className="compass-ring">
            <span className="compass-dir north">N</span>
            <span className="compass-dir east">E</span>
            <span className="compass-dir south">S</span>
            <span className="compass-dir west">W</span>
            <motion.div
              className="compass-needle"
              animate={{ rotate: deg }}
              transition={{ type: 'spring', stiffness: 80, damping: 12 }}
            >
              <Navigation size={24} className="needle-icon" />
            </motion.div>
            <div className="compass-center">
              <span className="compass-speed">{Math.round(speed)}</span>
              <span className="compass-unit">{windUnit}</span>
            </div>
          </div>
        </motion.div>

        <div className="wind-stats">
          <div className="wind-stat">
            <span className="wind-stat-label">Speed</span>
            <span className="wind-stat-value">{speed} {windUnit}</span>
          </div>
          <div className="wind-stat">
            <span className="wind-stat-label">Direction</span>
            <span className="wind-stat-value">{direction} ({deg}°)</span>
          </div>
          {gust > 0 && (
            <div className="wind-stat">
              <span className="wind-stat-label">Gusts</span>
              <span className="wind-stat-value">{gust} {windUnit}</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default WindCard;
