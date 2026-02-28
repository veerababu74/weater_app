import { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, X, Loader2 } from 'lucide-react';
import { searchCities } from '../services/weatherApi';
import { debounce } from '../utils/helpers';
import './SearchBar.css';

const SearchBar = ({ onCitySelect, isLoading }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  const debouncedSearch = useCallback(
    debounce(async (searchQuery) => {
      if (searchQuery.length < 2) {
        setResults([]);
        setIsOpen(false);
        return;
      }
      setSearching(true);
      const cities = await searchCities(searchQuery);
      setResults(cities);
      setIsOpen(cities.length > 0);
      setSearching(false);
    }, 300),
    []
  );

  useEffect(() => {
    debouncedSearch(query);
  }, [query, debouncedSearch]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (city) => {
    setQuery(city.name);
    setIsOpen(false);
    setResults([]);
    onCitySelect(city);
  };

  const handleClear = () => {
    setQuery('');
    setResults([]);
    setIsOpen(false);
    inputRef.current?.focus();
  };

  const handleCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          onCitySelect({
            name: 'Current Location',
            lat: pos.coords.latitude,
            lon: pos.coords.longitude
          });
          setQuery('Current Location');
          setIsOpen(false);
        },
        (err) => console.error('Geolocation error:', err)
      );
    }
  };

  return (
    <div className="search-container" ref={containerRef}>
      <motion.div
        className="search-bar"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Search className="search-icon" size={20} />
        <input
          ref={inputRef}
          type="text"
          placeholder="Search for a city..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => results.length > 0 && setIsOpen(true)}
          className="search-input"
        />
        {searching && <Loader2 className="search-spinner" size={18} />}
        {query && !searching && (
          <button className="search-clear" onClick={handleClear}>
            <X size={16} />
          </button>
        )}
        <button
          className="location-btn"
          onClick={handleCurrentLocation}
          title="Use current location"
        >
          <MapPin size={18} />
        </button>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            className="search-results"
            initial={{ opacity: 0, y: -10, scaleY: 0.95 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -10, scaleY: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            {results.map((city, i) => (
              <motion.li
                key={`${city.lat}-${city.lon}`}
                className="search-result-item"
                onClick={() => handleSelect(city)}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ backgroundColor: 'rgba(255,255,255,0.15)' }}
              >
                <MapPin size={16} className="result-icon" />
                <div className="result-text">
                  <span className="result-name">{city.name}</span>
                  <span className="result-detail">
                    {city.state ? `${city.state}, ` : ''}{city.country}
                  </span>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SearchBar;
