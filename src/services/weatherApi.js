import axios from 'axios';

const API_KEY = '4d8fb5b93d4af21d66a2948710284366';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const GEO_URL = 'https://api.openweathermap.org/geo/1.0';

export const searchCities = async (query) => {
  if (!query || query.length < 2) return [];
  try {
    const { data } = await axios.get(`${GEO_URL}/direct`, {
      params: { q: query, limit: 5, appid: API_KEY }
    });
    return data.map(city => ({
      name: city.name,
      state: city.state || '',
      country: city.country,
      lat: city.lat,
      lon: city.lon,
      display: `${city.name}${city.state ? ', ' + city.state : ''}, ${city.country}`
    }));
  } catch (error) {
    console.error('City search error:', error);
    return [];
  }
};

export const getCurrentWeather = async (lat, lon, units = 'metric') => {
  try {
    const { data } = await axios.get(`${BASE_URL}/weather`, {
      params: { lat, lon, units, appid: API_KEY }
    });
    return {
      temp: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      tempMin: Math.round(data.main.temp_min),
      tempMax: Math.round(data.main.temp_max),
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      visibility: data.visibility,
      windSpeed: data.wind.speed,
      windDeg: data.wind.deg,
      windGust: data.wind?.gust || 0,
      clouds: data.clouds.all,
      weather: data.weather[0],
      sunrise: data.sys.sunrise,
      sunset: data.sys.sunset,
      dt: data.dt,
      timezone: data.timezone,
      name: data.name,
      country: data.sys.country
    };
  } catch (error) {
    console.error('Current weather error:', error);
    throw error;
  }
};

export const getForecast = async (lat, lon, units = 'metric') => {
  try {
    const { data } = await axios.get(`${BASE_URL}/forecast`, {
      params: { lat, lon, units, appid: API_KEY }
    });

    const hourly = data.list.slice(0, 12).map(item => ({
      dt: item.dt,
      temp: Math.round(item.main.temp),
      feelsLike: Math.round(item.main.feels_like),
      humidity: item.main.humidity,
      weather: item.weather[0],
      windSpeed: item.wind.speed,
      pop: Math.round((item.pop || 0) * 100),
      visibility: item.visibility
    }));

    const dailyMap = {};
    data.list.forEach(item => {
      const date = new Date(item.dt * 1000).toDateString();
      if (!dailyMap[date]) {
        dailyMap[date] = {
          dt: item.dt,
          temps: [],
          weather: item.weather[0],
          humidity: [],
          windSpeed: [],
          pop: []
        };
      }
      dailyMap[date].temps.push(item.main.temp);
      dailyMap[date].humidity.push(item.main.humidity);
      dailyMap[date].windSpeed.push(item.wind.speed);
      dailyMap[date].pop.push(item.pop || 0);
    });

    const daily = Object.values(dailyMap).map(day => ({
      dt: day.dt,
      tempMax: Math.round(Math.max(...day.temps)),
      tempMin: Math.round(Math.min(...day.temps)),
      weather: day.weather,
      humidity: Math.round(day.humidity.reduce((a, b) => a + b) / day.humidity.length),
      windSpeed: Math.round(day.windSpeed.reduce((a, b) => a + b) / day.windSpeed.length * 10) / 10,
      pop: Math.round(Math.max(...day.pop) * 100)
    }));

    return { hourly, daily };
  } catch (error) {
    console.error('Forecast error:', error);
    throw error;
  }
};

export const getAirQuality = async (lat, lon) => {
  try {
    const { data } = await axios.get(`${BASE_URL}/air_pollution`, {
      params: { lat, lon, appid: API_KEY }
    });
    const aqi = data.list[0].main.aqi;
    const components = data.list[0].components;
    const labels = ['', 'Good', 'Fair', 'Moderate', 'Poor', 'Very Poor'];
    const colors = ['', '#4ade80', '#a3e635', '#facc15', '#f97316', '#ef4444'];
    return {
      aqi,
      label: labels[aqi],
      color: colors[aqi],
      pm25: components.pm2_5,
      pm10: components.pm10,
      o3: components.o3,
      no2: components.no2,
      so2: components.so2,
      co: components.co
    };
  } catch (error) {
    console.error('Air quality error:', error);
    return null;
  }
};

export const getUVIndex = async (lat, lon) => {
  try {
    const { data } = await axios.get(`https://api.open-meteo.com/v1/forecast`, {
      params: {
        latitude: lat,
        longitude: lon,
        daily: 'uv_index_max',
        timezone: 'auto',
        forecast_days: 1
      }
    });
    return data.daily?.uv_index_max?.[0] || 0;
  } catch (error) {
    console.error('UV Index error:', error);
    return 0;
  }
};
