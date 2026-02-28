import { motion } from 'framer-motion';
import { Shield, Wind as WindIcon } from 'lucide-react';
import './AirQuality.css';

const AirQuality = ({ data }) => {
  if (!data) return null;

  const aqiPercentage = (data.aqi / 5) * 100;

  const pollutants = [
    { name: 'PM2.5', value: data.pm25, unit: 'μg/m³', max: 75 },
    { name: 'PM10', value: data.pm10, unit: 'μg/m³', max: 150 },
    { name: 'O₃', value: data.o3, unit: 'μg/m³', max: 180 },
    { name: 'NO₂', value: data.no2, unit: 'μg/m³', max: 200 },
    { name: 'SO₂', value: data.so2, unit: 'μg/m³', max: 350 },
    { name: 'CO', value: (data.co / 1000).toFixed(1), unit: 'mg/m³', max: 15 }
  ];

  return (
    <motion.div
      className="air-quality glass-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <h3 className="section-title">
        <Shield size={18} />
        Air Quality Index
      </h3>

      <div className="aqi-main">
        <div className="aqi-indicator">
          <motion.div
            className="aqi-circle"
            style={{ borderColor: data.color }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: 'spring' }}
          >
            <span className="aqi-number" style={{ color: data.color }}>{data.aqi}</span>
            <span className="aqi-label" style={{ color: data.color }}>{data.label}</span>
          </motion.div>
        </div>

        <div className="aqi-bar-container">
          <div className="aqi-bar">
            <motion.div
              className="aqi-bar-fill"
              initial={{ width: 0 }}
              animate={{ width: `${aqiPercentage}%` }}
              transition={{ delay: 0.6, duration: 0.8 }}
              style={{ background: data.color }}
            />
            <div className="aqi-bar-markers">
              <span>Good</span>
              <span>Fair</span>
              <span>Moderate</span>
              <span>Poor</span>
              <span>Very Poor</span>
            </div>
          </div>
        </div>
      </div>

      <div className="pollutants-grid">
        {pollutants.map((p, i) => (
          <motion.div
            key={p.name}
            className="pollutant-item"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.05 }}
          >
            <span className="pollutant-name">{p.name}</span>
            <span className="pollutant-value">{typeof p.value === 'number' ? p.value.toFixed(1) : p.value}</span>
            <span className="pollutant-unit">{p.unit}</span>
            <div className="pollutant-bar">
              <motion.div
                className="pollutant-fill"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min((typeof p.value === 'string' ? parseFloat(p.value) : p.value) / p.max * 100, 100)}%` }}
                transition={{ delay: 0.6 + i * 0.05, duration: 0.5 }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default AirQuality;
