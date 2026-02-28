import { motion } from 'framer-motion';
import './LoadingScreen.css';

const LoadingScreen = () => {
  return (
    <div className="loading-screen">
      <motion.div
        className="loading-content"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="loading-icon">
          <motion.div
            className="loading-sun"
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          >
            <svg viewBox="0 0 64 64" width="64" height="64">
              <circle cx="32" cy="32" r="12" fill="#fbbf24" />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                <motion.line
                  key={angle}
                  x1="32"
                  y1="6"
                  x2="32"
                  y2="14"
                  stroke="#fbbf24"
                  strokeWidth="3"
                  strokeLinecap="round"
                  transform={`rotate(${angle}, 32, 32)`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ delay: i * 0.1, duration: 1.5, repeat: Infinity }}
                />
              ))}
            </svg>
          </motion.div>
          <motion.div
            className="loading-cloud"
            animate={{ x: [0, 10, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <svg viewBox="0 0 64 40" width="48" height="30">
              <path
                d="M48 32H14a10 10 0 0 1-1-20 14 14 0 0 1 27-3 8 8 0 0 1 8 11 8 8 0 0 1 0 12Z"
                fill="rgba(255,255,255,0.9)"
              />
            </svg>
          </motion.div>
        </div>

        <motion.h2
          className="loading-title"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          WeatherScope
        </motion.h2>
        <p className="loading-text">Loading weather data...</p>

        <div className="loading-dots">
          {[0, 1, 2].map(i => (
            <motion.span
              key={i}
              className="loading-dot"
              animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
              transition={{ delay: i * 0.2, duration: 1, repeat: Infinity }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default LoadingScreen;
