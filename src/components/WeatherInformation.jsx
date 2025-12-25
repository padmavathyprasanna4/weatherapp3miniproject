import { useState } from "react";
import { geoApi, weatherApi } from "../api/axiosConfig";

export default function WeatherInformation() {
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [place, setPlace] = useState(null); // { name, country, admin1, lat, lon }
  const [weather, setWeather] = useState(null); // { temperature, windspeed, weathercode, time }

  const getWeatherDescription = (code) => {
    // Basic Open-Meteo weathercode mapping
    const map = {
      0: "Clear sky",
      1: "Mainly clear",
      2: "Partly cloudy",
      3: "Overcast",
      45: "Fog",
      48: "Depositing rime fog",
      51: "Light drizzle",
      53: "Moderate drizzle",
      55: "Dense drizzle",
      56: "Light freezing drizzle",
      57: "Dense freezing drizzle",
      61: "Slight rain",
      63: "Moderate rain",
      65: "Heavy rain",
      66: "Light freezing rain",
      67: "Heavy freezing rain",
      71: "Slight snow fall",
      73: "Moderate snow fall",
      75: "Heavy snow fall",
      77: "Snow grains",
      80: "Slight rain showers",
      81: "Moderate rain showers",
      82: "Violent rain showers",
      85: "Slight snow showers",
      86: "Heavy snow showers",
      95: "Thunderstorm",
      96: "Thunderstorm with slight hail",
      99: "Thunderstorm with heavy hail",
    };
    return map[code] ?? `Weather code: ${code}`;
  };

  const handleSearch = async (e) => {
    e.preventDefault();

    const query = city.trim();
    if (!query) {
      setErrorMsg("Please enter a city name.");
      return;
    }

    setLoading(true);
    setErrorMsg("");
    setPlace(null);
    setWeather(null);

    try {
      // 1) Geocode city -> lat/lon
      const geoRes = await geoApi.get("/search", {
        params: { name: query, count: 1, language: "en", format: "json" },
      });

      const first = geoRes?.data?.results?.[0];
      if (!first) {
        setErrorMsg("City not found. Try a different name.");
        return;
      }

      const selectedPlace = {
        name: first.name,
        country: first.country,
        admin1: first.admin1,
        lat: first.latitude,
        lon: first.longitude,
      };
      setPlace(selectedPlace);

      // 2) Fetch current weather
      const weatherRes = await weatherApi.get("/forecast", {
        params: {
          latitude: selectedPlace.lat,
          longitude: selectedPlace.lon,
          current_weather: true,
          timezone: "auto",
        },
      });

      const cw = weatherRes?.data?.current_weather;
      if (!cw) {
        setErrorMsg("Weather data not available for this location.");
        return;
      }

      setWeather({
        temperature: cw.temperature,
        windspeed: cw.windspeed,
        weathercode: cw.weathercode,
        time: cw.time,
      });
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Something went wrong while fetching weather data.";
      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.wrapper}>
      <h2 style={styles.title}>Weather App</h2>

      <form onSubmit={handleSearch} style={styles.form}>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter a city (e.g., Kuala Lumpur)"
          style={styles.input}
        />
        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {loading && (
        <div style={styles.card}>
          <p style={styles.muted}>Loading weather data...</p>
        </div>
      )}

      {errorMsg && !loading && (
        <div style={styles.card}>
          <p style={{ ...styles.muted, color: "#b00020" }}>{errorMsg}</p>
        </div>
      )}

      {place && weather && !loading && !errorMsg && (
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>
            {place.name}
            {place.admin1 ? `, ${place.admin1}` : ""} — {place.country}
          </h3>

          <div style={styles.grid}>
            <div style={styles.box}>
              <div style={styles.label}>Temperature</div>
              <div style={styles.value}>{weather.temperature}°C</div>
            </div>

            <div style={styles.box}>
              <div style={styles.label}>Condition</div>
              <div style={styles.value}>{getWeatherDescription(weather.weathercode)}</div>
            </div>

            <div style={styles.box}>
              <div style={styles.label}>Wind Speed</div>
              <div style={styles.value}>{weather.windspeed} km/h</div>
            </div>

            <div style={styles.box}>
              <div style={styles.label}>Time</div>
              <div style={styles.value}>{weather.time}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  wrapper: { maxWidth: 900, margin: "24px auto", padding: 16 },
  title: { margin: "0 0 12px" },

  form: { display: "flex", gap: 10, marginBottom: 12 },
  input: {
    flex: 1,
    padding: "10px 12px",
    borderRadius: 10,
    border: "1px solid #e5e7eb",
    outline: "none",
  },
  button: {
    padding: "10px 14px",
    borderRadius: 10,
    border: "1px solid #111827",
    background: "#111827",
    color: "white",
    cursor: "pointer",
  },

  card: {
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 16,
    background: "white",
  },
  cardTitle: { margin: "0 0 12px" },
  muted: { margin: 0, color: "#6b7280" },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: 12,
  },
  box: {
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 12,
    background: "#f9fafb",
  },
  label: { fontSize: 12, color: "#6b7280", marginBottom: 6 },
  value: { fontSize: 18, fontWeight: 800, color: "#111827" },
};
