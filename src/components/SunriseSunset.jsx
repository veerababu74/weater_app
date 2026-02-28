import { motion } from 'framer-motion';
import { Sunrise, Sunset } from 'lucide-react';
import { formatTime } from '../utils/helpers';
import './SunriseSunset.css';

const SunriseSunset = ({ sunrise, sunset, currentTime, timezone }) => {
  if (!sunrise || !sunset) return null;

  const sunriseTime = formatTime(sunrise, timezone);
  const sunsetTime = formatTime(sunset, timezone);

  const dayLength = sunset - sunrise;
  const current = currentTime - sunrise;
  const progress = Math.max(0, Math.min(current / dayLength, 1));
  const isDay = currentTime >= sunrise && currentTime <= sunset;

  const dayHours = Math.floor(dayLength / 3600);
  const dayMinutes = Math.floor((dayLength % 3600) / 60);

  // Calculate sun position on arc
  const angle = progress * Math.PI;
  const sunX = 10 + progress * 80;
  const sunY = 60 - Math.sin(angle) * 45;

  return (
    <motion.div
      className="sunrise-sunset glass-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.45 }}
    >
      <h3 className="section-title">
        {isDay ? <Sunrise size={18} /> : <Sunset size={18} />}
        Sunrise & Sunset
      </h3>

      <div className="ss-content">
        <div className="ss-arc-container">
          <svg viewBox="0 0 100 70" className="ss-svg">
            {/* Background arc */}
            <path
              d="M 10 60 Q 50 -5 90 60"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="1.5"
              strokeDasharray="3,3"
            />
            
            {/* Progress arc */}
            <motion.path
              d="M 10 60 Q 50 -5 90 60"
              fill="none"
              stroke="url(#sunGradient)"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: progress }}
              transition={{ delay: 0.6, duration: 1.2, ease: 'easeOut' }}
            />

            <defs>
              <linearGradient id="sunGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f97316" />
                <stop offset="50%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#f97316" />
              </linearGradient>
              <radialGradient id="sunGlow">
                <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Sun indicator */}
            {isDay && (
              <>
                <circle cx={sunX} cy={sunY} r="8" fill="url(#sunGlow)" />
                <motion.circle
                  cx={sunX}
                  cy={sunY}
                  r="3.5"
                  fill="#fbbf24"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1, type: 'spring' }}
                />
              </>
            )}

            {/* Horizon line */}
            <line x1="5" y1="60" x2="95" y2="60" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />
          </svg>
        </div>

        <div className="ss-times">
          <div className="ss-time-item">
            <Sunrise size={18} className="ss-icon sunrise-glow" />
            <div className="ss-time-info">
              <span className="ss-time-label">Sunrise</span>
              <span className="ss-time-value">{sunriseTime}</span>
            </div>
          </div>
          <div className="ss-duration">
            <span className="ss-duration-label">Day Length</span>
            <span className="ss-duration-value">{dayHours}h {dayMinutes}m</span>
          </div>
          <div className="ss-time-item">
            <Sunset size={18} className="ss-icon sunset-glow" />
            <div className="ss-time-info">
              <span className="ss-time-label">Sunset</span>
              <span className="ss-time-value">{sunsetTime}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SunriseSunset;
