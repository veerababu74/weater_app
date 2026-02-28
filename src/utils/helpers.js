export const getWeatherIconUrl = (iconCode, size = '2x') => {
  return `https://openweathermap.org/img/wn/${iconCode}@${size}.png`;
};

export const formatTime = (timestamp, timezone = 0) => {
  const date = new Date((timestamp + timezone) * 1000);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: 'UTC'
  });
};

export const formatDay = (timestamp) => {
  const date = new Date(timestamp * 1000);
  const today = new Date();
  if (date.toDateString() === today.toDateString()) return 'Today';
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
  return date.toLocaleDateString('en-US', { weekday: 'short' });
};

export const formatFullDay = (timestamp) => {
  const date = new Date(timestamp * 1000);
  return date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
};

export const formatHour = (timestamp, timezone = 0) => {
  const date = new Date((timestamp + timezone) * 1000);
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    hour12: true,
    timeZone: 'UTC'
  });
};

export const getWindDirection = (deg) => {
  const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  return dirs[Math.round(deg / 22.5) % 16];
};

export const getUVLabel = (uv) => {
  if (uv <= 2) return { label: 'Low', color: '#4ade80' };
  if (uv <= 5) return { label: 'Moderate', color: '#facc15' };
  if (uv <= 7) return { label: 'High', color: '#f97316' };
  if (uv <= 10) return { label: 'Very High', color: '#ef4444' };
  return { label: 'Extreme', color: '#a855f7' };
};

export const getWeatherBackground = (weatherId, isNight) => {
  if (isNight) {
    if (weatherId >= 200 && weatherId < 300) return 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)';
    if (weatherId >= 300 && weatherId < 600) return 'linear-gradient(135deg, #0f0c29, #1a1a2e, #16213e)';
    if (weatherId >= 600 && weatherId < 700) return 'linear-gradient(135deg, #0f0c29, #1a1a3e, #2d2d44)';
    if (weatherId >= 700 && weatherId < 800) return 'linear-gradient(135deg, #1a1a2e, #2d2d44, #3d3d5c)';
    if (weatherId === 800) return 'linear-gradient(135deg, #0f0c29, #1a1040, #302b63)';
    return 'linear-gradient(135deg, #0f0c29, #1e1e3f, #302b63)';
  }

  if (weatherId >= 200 && weatherId < 300) return 'linear-gradient(135deg, #373B44, #4286f4, #373B44)';
  if (weatherId >= 300 && weatherId < 400) return 'linear-gradient(135deg, #616161, #9bc5c3, #616161)';
  if (weatherId >= 500 && weatherId < 600) return 'linear-gradient(135deg, #4b6cb7, #182848)';
  if (weatherId >= 600 && weatherId < 700) return 'linear-gradient(135deg, #e6dada, #274046)';
  if (weatherId >= 700 && weatherId < 800) return 'linear-gradient(135deg, #b993d6, #8ca6db)';
  if (weatherId === 800) return 'linear-gradient(135deg, #2193b0, #6dd5ed)';
  if (weatherId === 801) return 'linear-gradient(135deg, #2193b0, #89CFF0)';
  if (weatherId > 801) return 'linear-gradient(135deg, #606c88, #3f4c6b)';
  return 'linear-gradient(135deg, #2193b0, #6dd5ed)';
};

export const getAnimatedBackground = (weatherId, isNight) => {
  const base = getWeatherBackground(weatherId, isNight);
  return {
    background: base,
    transition: 'background 1.5s ease-in-out'
  };
};

export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};
