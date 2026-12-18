
import { useState } from "react";

function WeatherSearch() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const searchWeather = async () => {
    if (!city.trim()) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
      );

      const geoData = await geoResponse.json();

      if (!geoData.results?.length) {
        throw new Error("City not found");
      }

      const { latitude, longitude, name, country } = geoData.results[0];

      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
      );

      const data = await response.json();

      setWeather({
        name,
        country,
        ...data.current
      });

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Weather Search</h2>

      <input
        value={city}
        onChange={e => setCity(e.target.value)}
        placeholder="Enter city name"
      />

      <button onClick={searchWeather} disabled={loading}>
        {loading ? "Searching..." : "Get Weather"}
      </button>

      {error && <p>{error}</p>}

      {weather && (
        <div>
          <h3>{weather.name}, {weather.country}</h3>
          <p>Temperature: {weather.temperature_2m}°C</p>
          <p>Humidity: {weather.relative_humidity_2m}%</p>
          <p>Wind Speed: {weather.wind_speed_10m} km/h</p>
        </div>
      )}
    </div>
  );
}

export default WeatherSearch;
