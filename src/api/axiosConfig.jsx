import axios from "axios";

// Open-Meteo Geocoding API (city -> latitude/longitude)
export const geoApi = axios.create({
  baseURL: "https://geocoding-api.open-meteo.com/v1",
  timeout: 10000,
});

// Open-Meteo Forecast API (weather data)
export const weatherApi = axios.create({
  baseURL: "https://api.open-meteo.com/v1",
  timeout: 10000,
});
