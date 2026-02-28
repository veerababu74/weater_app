import { motion } from 'framer-motion';
import { CloudSun, Moon, Sun, Thermometer } from 'lucide-react';
import './Header.css';

const Header = ({ units, onToggleUnits, theme, onToggleTheme }) => {
  return (
    <motion.header
      className="app-header"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="header-left">
        <CloudSun size={28} className="header-logo-icon" />
        <h1 className="header-title">WeatherScope</h1>
      </div>

      <div className="header-right">
        <motion.button
          className={`unit-toggle ${units === 'metric' ? 'metric-active' : 'imperial-active'}`}
          onClick={onToggleUnits}
          whileTap={{ scale: 0.95 }}
        >
          <span className={units === 'metric' ? 'active' : ''}>°C</span>
          <span className="unit-divider">/</span>
          <span className={units === 'imperial' ? 'active' : ''}>°F</span>
        </motion.button>

        <motion.button
          className="theme-toggle"
          onClick={onToggleTheme}
          whileTap={{ scale: 0.9, rotate: 180 }}
          whileHover={{ scale: 1.1 }}
          title="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </motion.button>
      </div>
    </motion.header>
  );
};

export default Header;
