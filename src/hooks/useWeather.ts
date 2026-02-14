import { useState, useCallback, useEffect } from "react";
import {
  fetchWeatherByCoords,
  geocodeCity,
  reverseGeocode,
  CurrentWeatherData,
  HourlyData,
  DailyData,
} from "@/services/weatherApi";

export const useWeather = () => {
  const [currentWeather, setCurrentWeather] = useState<CurrentWeatherData | null>(null);
  const [hourlyData, setHourlyData] = useState<HourlyData[]>([]);
  const [dailyData, setDailyData] = useState<DailyData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadWeatherByCoords = useCallback(async (lat: number, lon: number, cityName?: string, countryCode?: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const [weatherData, location] = await Promise.all([
        fetchWeatherByCoords(lat, lon),
        cityName ? Promise.resolve({ name: cityName, country: countryCode || "" }) : reverseGeocode(lat, lon),
      ]);

      setCurrentWeather({
        ...weatherData.current,
        city: location.name,
        country: location.country,
      });
      setHourlyData(weatherData.hourly);
      setDailyData(weatherData.daily);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Не удалось загрузить погоду";
      setError(message);
      console.error("Weather fetch error:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const searchCity = useCallback(async (city: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const geo = await geocodeCity(city);
      await loadWeatherByCoords(geo.lat, geo.lon, geo.name, geo.country);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Не удалось загрузить погоду";
      setError(message);
      console.error("Weather fetch error:", err);
      setIsLoading(false);
    }
  }, [loadWeatherByCoords]);

  // Load weather by geolocation on mount
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          loadWeatherByCoords(position.coords.latitude, position.coords.longitude);
        },
        (geoError) => {
          console.error("Geolocation error:", geoError);
          searchCity("Москва");
        },
        { timeout: 10000, enableHighAccuracy: false }
      );
    } else {
      searchCity("Москва");
    }
  }, [loadWeatherByCoords, searchCity]);

  return {
    currentWeather,
    hourlyData,
    dailyData,
    isLoading,
    error,
    searchCity,
  };
};
