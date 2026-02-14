import { motion } from "framer-motion";
import CurrentWeather from "@/components/weather/CurrentWeather";
import HourlyForecast from "@/components/weather/HourlyForecast";
import WeeklyForecast from "@/components/weather/WeeklyForecast";
import WeatherDetails from "@/components/weather/WeatherDetails";
import SearchBar from "@/components/weather/SearchBar";
import WeatherBackground from "@/components/weather/WeatherBackground";
import { useWeather } from "@/hooks/useWeather";
import type { WeatherType } from "@/services/weatherApi";

const getBackgroundClass = (weatherType?: WeatherType): string => {
  switch (weatherType) {
    case "sunny":
      return "weather-gradient-sunny";
    case "cloudy":
    case "partly-cloudy":
      return "weather-gradient-cloudy";
    case "rainy":
    case "stormy":
      return "weather-gradient-rainy";
    case "night":
      return "weather-gradient-night";
    case "snowy":
      return "weather-gradient-cloudy";
    default:
      return "weather-gradient-default";
  }
};

const Index = () => {
  const { 
    currentWeather, 
    hourlyData, 
    dailyData, 
    isLoading, 
    error, 
    searchCity,
  } = useWeather();

  return (
    <div className={`min-h-screen ${getBackgroundClass(currentWeather?.weatherType)} transition-all duration-1000`}>
      <WeatherBackground weatherType={currentWeather?.weatherType || "sunny"} />
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 min-h-screen backdrop-blur-sm bg-background/30"
      >
        <div className="container max-w-4xl mx-auto px-4 py-8 space-y-6">
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-glow">
              Погода
            </h1>
            <SearchBar onSearch={searchCity} />
            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-destructive mt-4 text-sm bg-destructive/10 px-4 py-2 rounded-lg inline-block"
              >
                {error}
              </motion.p>
            )}
          </motion.header>

          {isLoading ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-20 gap-4"
            >
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
              <p className="text-muted-foreground">Загрузка погоды...</p>
            </motion.div>
          ) : currentWeather ? (
            <>
              <CurrentWeather {...currentWeather} />
              <HourlyForecast hours={hourlyData as any} />
              <WeeklyForecast days={dailyData} />
              <WeatherDetails
                humidity={currentWeather.humidity}
                windSpeed={currentWeather.windSpeed}
                visibility={currentWeather.visibility}
                feelsLike={currentWeather.feelsLike}
                uvIndex={currentWeather.uvIndex}
                pressure={currentWeather.pressure}
              />
            </>
          ) : null}
        </div>
      </motion.div>
    </div>
  );
};

export default Index;
