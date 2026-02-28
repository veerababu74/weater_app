import { motion } from 'framer-motion';
import { Sun, ShieldAlert } from 'lucide-react';
import { getUVLabel } from '../utils/helpers';
import './UVIndex.css';

const UVIndex = ({ value }) => {
  if (value === null || value === undefined) return null;

  const { label, color } = getUVLabel(value);
  const percentage = Math.min((value / 11) * 100, 100);

  const getAdvice = (uv) => {
    if (uv <= 2) return 'No protection needed. Enjoy the outdoors!';
    if (uv <= 5) return 'Wear sunscreen and sunglasses.';
    if (uv <= 7) return 'Reduce sun exposure between 10am-4pm.';
    if (uv <= 10) return 'Avoid sun exposure. Seek shade.';
    return 'Avoid all sun exposure if possible!';
  };

  return (
    <motion.div
      className="uv-index glass-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <h3 className="section-title">
        <Sun size={18} />
        UV Index
      </h3>

      <div className="uv-content">
        <motion.div
          className="uv-gauge"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.6, type: 'spring' }}
        >
          <div className="uv-arc">
            <svg viewBox="0 0 120 80" className="uv-svg">
              <defs>
                <linearGradient id="uvGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#4ade80" />
                  <stop offset="30%" stopColor="#facc15" />
                  <stop offset="60%" stopColor="#f97316" />
                  <stop offset="80%" stopColor="#ef4444" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
              </defs>
              <path
                d="M 15 70 A 45 45 0 0 1 105 70"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <motion.path
                d="M 15 70 A 45 45 0 0 1 105 70"
                fill="none"
                stroke="url(#uvGradient)"
                strokeWidth="8"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: percentage / 100 }}
                transition={{ delay: 0.7, duration: 1, ease: 'easeOut' }}
              />
            </svg>
          </div>
          <div className="uv-value-container">
            <span className="uv-value" style={{ color }}>{Math.round(value * 10) / 10}</span>
            <span className="uv-label" style={{ color }}>{label}</span>
          </div>
        </motion.div>

        <div className="uv-advice">
          <ShieldAlert size={16} />
          <span>{getAdvice(value)}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default UVIndex;
