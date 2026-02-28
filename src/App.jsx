import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import HourlyForecast from './components/HourlyForecast';
import DailyForecast from './components/DailyForecast';
import AirQuality from './components/AirQuality';
import UVIndex from './components/UVIndex';
import SunriseSunset from './components/SunriseSunset';
import WindCard from './components/WindCard';
import WeatherMap from './components/WeatherMap';
import LoadingScreen from './components/LoadingScreen';
import { getCurrentWeather, getForecast, getAirQuality, getUVIndex } from './services/weatherApi';
import { getAnimatedBackground } from './utils/helpers';
import './App.css';

const App = () => {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [airQuality, setAirQuality] = useState(null);
  const [uvIndex, setUvIndex] = useState(null);
  const [units, setUnits] = useState('metric');
  const [theme, setTheme] = useState('dark');
  const [loading, setLoading] = useState(false);
  const [initialLoad, setInitialLoad] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);
  const [bgStyle, setBgStyle] = useState({
    background: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)'
  });

  const fetchWeatherData = useCallback(async (lat, lon, currentUnits) => {
    setLoading(true);
    setError(null);
    try {
      const [weather, forecastData, aqData, uvData] = await Promise.all([
        getCurrentWeather(lat, lon, currentUnits),
        getForecast(lat, lon, currentUnits),
        getAirQuality(lat, lon),
        getUVIndex(lat, lon)
      ]);

      setCurrentWeather(weather);
      setForecast(forecastData);
      setAirQuality(aqData);
      setUvIndex(uvData);

      // Dynamic background
      const isNight = weather.dt < weather.sunrise || weather.dt > weather.sunset;
      setBgStyle(getAnimatedBackground(weather.weather.id, isNight));
    } catch (err) {
      setError('Failed to fetch weather data. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
      setInitialLoad(false);
    }
  }, []);

  // Load default city on first render
  useEffect(() => {
    // Try to get user's location, fallback to New York
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setSelectedCity({
            name: 'Current Location',
            lat: pos.coords.latitude,
            lon: pos.coords.longitude
          });
          fetchWeatherData(pos.coords.latitude, pos.coords.longitude, units);
        },
        () => {
          // Fallback to New York
          setSelectedCity({ name: 'New York', lat: 40.7128, lon: -74.006 });
          fetchWeatherData(40.7128, -74.006, units);
        },
        { timeout: 5000 }
      );
    } else {
      setSelectedCity({ name: 'New York', lat: 40.7128, lon: -74.006 });
      fetchWeatherData(40.7128, -74.006, units);
    }
  }, []);

  const handleCitySelect = (city) => {
    setSelectedCity(city);
    fetchWeatherData(city.lat, city.lon, units);
  };

  const handleToggleUnits = () => {
    const newUnits = units === 'metric' ? 'imperial' : 'metric';
    setUnits(newUnits);
    if (selectedCity) {
      fetchWeatherData(selectedCity.lat, selectedCity.lon, newUnits);
    }
  };

  const handleToggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  if (initialLoad) {
    return <LoadingScreen />;
  }

  return (
    <div className={`app ${theme}`} style={bgStyle}>
      {/* Animated background particles */}
      <div className="bg-particles">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="bg-particle"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: Math.random() * 0.3
            }}
            animate={{
              y: [null, Math.random() * -200],
              opacity: [null, 0]
            }}
            transition={{
              duration: 8 + Math.random() * 12,
              repeat: Infinity,
              delay: Math.random() * 5
            }}
            style={{
              width: 2 + Math.random() * 4,
              height: 2 + Math.random() * 4
            }}
          />
        ))}
      </div>

      <div className="app-container">
        <Header
          units={units}
          onToggleUnits={handleToggleUnits}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />

        <SearchBar onCitySelect={handleCitySelect} isLoading={loading} />

        <AnimatePresence mode="wait">
          {error && (
            <motion.div
              className="error-banner"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        {loading && !initialLoad && (
          <motion.div
            className="inline-loader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="inline-spinner" />
            <span>Updating weather data...</span>
          </motion.div>
        )}

        <AnimatePresence mode="wait">
          {currentWeather && !loading && (
            <motion.div
              key={`${currentWeather.name}-${units}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <CurrentWeather
                data={currentWeather}
                units={units}
                timezone={currentWeather.timezone}
              />

              <HourlyForecast
                data={forecast?.hourly}
                units={units}
                timezone={currentWeather.timezone}
              />

              <div className="content-grid">
                <div className="content-main">
                  <DailyForecast data={forecast?.daily} units={units} />
                  <WeatherMap
                    lat={selectedCity?.lat}
                    lon={selectedCity?.lon}
                  />
                </div>

                <div className="content-sidebar">
                  <SunriseSunset
                    sunrise={currentWeather.sunrise}
                    sunset={currentWeather.sunset}
                    currentTime={currentWeather.dt}
                    timezone={currentWeather.timezone}
                  />
                  <WindCard
                    speed={currentWeather.windSpeed}
                    deg={currentWeather.windDeg}
                    gust={currentWeather.windGust}
                    units={units}
                  />
                  <UVIndex value={uvIndex} />
                  <AirQuality data={airQuality} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <footer className="app-footer">
          <p>WeatherScope &copy; {new Date().getFullYear()} &middot; Powered by OpenWeatherMap</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
