// Open-Meteo API Service (no API key required)
import { fetchWeatherApi } from "openmeteo";

export type WeatherType = "sunny" | "cloudy" | "rainy" | "stormy" | "snowy" | "night" | "partly-cloudy";

export interface CurrentWeatherData {
  city: string;
  country: string;
  temperature: number;
  condition: string;
  weatherType: WeatherType;
  high: number;
  low: number;
  humidity: number;
  windSpeed: number;
  visibility: number;
  feelsLike: number;
  uvIndex: number;
  pressure: number;
  icon: string;
}

export interface HourlyData {
  time: string;
  temperature: number;
  weatherType: WeatherType;
}

export interface DailyData {
  day: string;
  high: number;
  low: number;
  weatherType: WeatherType;
  precipitation: number;
}

// WMO Weather Code mapping
const mapWmoCodeToType = (code: number, isNight: boolean): WeatherType => {
  if (code === 0) return isNight ? "night" : "sunny";
  if (code <= 2) return isNight ? "night" : "partly-cloudy";
  if (code === 3) return "cloudy";
  if (code === 45 || code === 48) return "cloudy";
  if (code >= 51 && code <= 57) return "rainy";
  if (code >= 61 && code <= 67) return "rainy";
  if (code >= 71 && code <= 77) return "snowy";
  if (code >= 80 && code <= 82) return "rainy";
  if (code >= 85 && code <= 86) return "snowy";
  if (code >= 95) return "stormy";
  return "sunny";
};

const wmoCodeToCondition = (code: number): string => {
  const conditions: Record<number, string> = {
    0: "Ясно",
    1: "Преимущественно ясно",
    2: "Переменная облачность",
    3: "Пасмурно",
    45: "Туман",
    48: "Изморозь",
    51: "Лёгкая морось",
    53: "Умеренная морось",
    55: "Сильная морось",
    56: "Ледяная морось",
    57: "Сильная ледяная морось",
    61: "Небольшой дождь",
    63: "Умеренный дождь",
    65: "Сильный дождь",
    66: "Ледяной дождь",
    67: "Сильный ледяной дождь",
    71: "Небольшой снег",
    73: "Умеренный снег",
    75: "Сильный снег",
    77: "Снежные зёрна",
    80: "Небольшой ливень",
    81: "Умеренный ливень",
    82: "Сильный ливень",
    85: "Небольшой снегопад",
    86: "Сильный снегопад",
    95: "Гроза",
    96: "Гроза с градом",
    99: "Сильная гроза с градом",
  };
  return conditions[code] || "Неизвестно";
};

const getDayName = (date: Date, index: number): string => {
  if (index === 0) return "Сегодня";
  if (index === 1) return "Завтра";
  const days = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];
  return days[date.getDay()];
};

// Geocoding via Open-Meteo
export const geocodeCity = async (city: string): Promise<{ lat: number; lon: number; name: string; country: string }> => {
  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=ru&format=json`
  );

  if (!response.ok) {
    throw new Error("Ошибка при поиске города. Попробуйте позже.");
  }

  const data = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new Error("Город не найден. Проверьте название и попробуйте снова.");
  }

  const result = data.results[0];
  return {
    lat: result.latitude,
    lon: result.longitude,
    name: result.name,
    country: result.country_code || "",
  };
};

// Reverse geocoding for geolocation
export const reverseGeocode = async (lat: number, lon: number): Promise<{ name: string; country: string }> => {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&accept-language=ru&zoom=10`
    );
    if (response.ok) {
      const data = await response.json();
      const city = data.address?.city || data.address?.town || data.address?.village || data.address?.state || "Неизвестно";
      const country = data.address?.country_code?.toUpperCase() || "";
      return { name: city, country };
    }
  } catch {
    // fallback
  }
  return { name: "Неизвестно", country: "" };
};

// Fetch weather data using Open-Meteo SDK
export const fetchWeatherByCoords = async (
  lat: number,
  lon: number
): Promise<{ current: Omit<CurrentWeatherData, "city" | "country">; hourly: HourlyData[]; daily: DailyData[] }> => {
  const params = {
    latitude: lat,
    longitude: lon,
    current: [
      "temperature_2m",
      "relative_humidity_2m",
      "apparent_temperature",
      "is_day",
      "weather_code",
      "wind_speed_10m",
      "surface_pressure",
    ],
    hourly: [
      "temperature_2m",
      "weather_code",
      "is_day",
    ],
    daily: [
      "temperature_2m_max",
      "temperature_2m_min",
      "weather_code",
      "precipitation_probability_max",
      "uv_index_max",
      "wind_speed_10m_max",
    ],
    timezone: "auto",
    forecast_days: 7,
  };

  const url = "https://api.open-meteo.com/v1/forecast";
  const responses = await fetchWeatherApi(url, params);
  const response = responses[0];

  const utcOffsetSeconds = response.utcOffsetSeconds();
  const current = response.current()!;
  const hourly = response.hourly()!;
  const daily = response.daily()!;

  // Current weather
  const currentTemp = current.variables(0)!.value();
  const currentHumidity = current.variables(1)!.value();
  const currentFeelsLike = current.variables(2)!.value();
  const isDay = current.variables(3)!.value();
  const currentWeatherCode = current.variables(4)!.value();
  const currentWindSpeed = current.variables(5)!.value();
  const currentPressure = current.variables(6)!.value();

  const isNight = isDay === 0;

  // Daily data
  const dailyTimeCount = (Number(daily.timeEnd()) - Number(daily.time())) / daily.interval();
  const dailyTempMax = daily.variables(0)!.valuesArray()!;
  const dailyTempMin = daily.variables(1)!.valuesArray()!;
  const dailyWeatherCode = daily.variables(2)!.valuesArray()!;
  const dailyPrecipProb = daily.variables(3)!.valuesArray()!;
  const dailyUvIndex = daily.variables(4)!.valuesArray()!;

  // Hourly data
  const hourlyTimeCount = (Number(hourly.timeEnd()) - Number(hourly.time())) / hourly.interval();
  const hourlyTemp = hourly.variables(0)!.valuesArray()!;
  const hourlyWeatherCode = hourly.variables(1)!.valuesArray()!;
  const hourlyIsDay = hourly.variables(2)!.valuesArray()!;

  // Find current hour index
  const now = new Date();
  const currentHourIndex = Math.max(0, Array.from({ length: hourlyTimeCount }, (_, i) => {
    const t = new Date((Number(hourly.time()) + i * hourly.interval() + utcOffsetSeconds) * 1000);
    return t;
  }).findIndex(t => t.getHours() === now.getHours() && t.getDate() === now.getDate()));

  // Get next 12 hours
  const hourlyResult: HourlyData[] = [];
  for (let i = 0; i < 12 && (currentHourIndex + i) < hourlyTimeCount; i++) {
    const idx = currentHourIndex + i;
    const time = new Date((Number(hourly.time()) + idx * hourly.interval() + utcOffsetSeconds) * 1000);
    hourlyResult.push({
      time: i === 0 ? "Сейчас" : `${time.getHours().toString().padStart(2, '0')}:00`,
      temperature: Math.round(hourlyTemp[idx]),
      weatherType: mapWmoCodeToType(hourlyWeatherCode[idx], hourlyIsDay[idx] === 0),
    });
  }

  // Daily forecast
  const dailyResult: DailyData[] = [];
  for (let i = 0; i < dailyTimeCount && i < 7; i++) {
    const date = new Date((Number(daily.time()) + i * daily.interval() + utcOffsetSeconds) * 1000);
    dailyResult.push({
      day: getDayName(date, i),
      high: Math.round(dailyTempMax[i]),
      low: Math.round(dailyTempMin[i]),
      weatherType: mapWmoCodeToType(dailyWeatherCode[i], false),
      precipitation: Math.round(dailyPrecipProb[i] || 0),
    });
  }

  // Get visibility from hourly (current hour)
  const visibility = 10; // Open-Meteo hourly visibility not requested in this config

  return {
    current: {
      temperature: Math.round(currentTemp),
      condition: wmoCodeToCondition(currentWeatherCode),
      weatherType: mapWmoCodeToType(currentWeatherCode, isNight),
      high: Math.round(dailyTempMax[0] || currentTemp),
      low: Math.round(dailyTempMin[0] || currentTemp),
      humidity: Math.round(currentHumidity),
      windSpeed: Math.round(currentWindSpeed),
      visibility,
      feelsLike: Math.round(currentFeelsLike),
      uvIndex: Math.round(dailyUvIndex[0] || 0),
      pressure: Math.round(currentPressure),
      icon: "",
    },
    hourly: hourlyResult,
    daily: dailyResult,
  };
};
