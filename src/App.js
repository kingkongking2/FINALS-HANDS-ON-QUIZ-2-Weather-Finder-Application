import { useState } from 'react';
import './App.css';

const API_KEY = 'bc2d6efb65d45078c15356ae96d0ee32';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async (cityName) => {
    try {
      setError('');
      setLoading(true);
      setWeather(null);

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          cityName
        )}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Unable to fetch weather data');
      }

      const data = await response.json();
      setWeather({
        city: data.name,
        temperature: Math.round(data.main.temp),
        condition: data.weather[0]?.description || 'Unknown',
      });
    } catch (err) {
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!city.trim()) {
      setError('Please enter a city name.');
      return;
    }
    fetchWeather(city.trim());
  };

  return (
    <div className="App">
      <div className="weather-card">
        <h1>Weather Finder</h1>
        <form onSubmit={handleSubmit} className="weather-form">
          <input
            type="text"
            value={city}
            onChange={(event) => setCity(event.target.value)}
            placeholder="Enter city name"
            aria-label="City name"
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Loading...' : 'Get Weather'}
          </button>
        </form>

        {error && <p className="error-message">{error}</p>}

        {weather && (
          <div className="weather-result">
            <h2>{weather.city}</h2>
            <p>
              <strong>Temperature:</strong> {weather.temperature}°C
            </p>
            <p>
              <strong>Condition:</strong> {weather.condition}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
