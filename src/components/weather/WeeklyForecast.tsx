import { motion } from "framer-motion";
import { Sun, Cloud, CloudRain, CloudLightning, CloudSnow, Moon, CloudSun } from "lucide-react";

interface DayData {
  day: string;
  high: number;
  low: number;
  weatherType: "sunny" | "cloudy" | "rainy" | "stormy" | "snowy" | "night" | "partly-cloudy";
  precipitation: number;
}

interface WeeklyForecastProps {
  days: DayData[];
}

const getWeatherIcon = (type: DayData["weatherType"]) => {
  const iconClass = "w-5 h-5 md:w-6 md:h-6";
  switch (type) {
    case "sunny":
      return <Sun className={`${iconClass} text-amber-400`} />;
    case "cloudy":
      return <Cloud className={`${iconClass} text-gray-400`} />;
    case "partly-cloudy":
      return <CloudSun className={`${iconClass} text-amber-300`} />;
    case "rainy":
      return <CloudRain className={`${iconClass} text-blue-400`} />;
    case "stormy":
      return <CloudLightning className={`${iconClass} text-purple-400`} />;
    case "snowy":
      return <CloudSnow className={`${iconClass} text-sky-200`} />;
    case "night":
      return <Moon className={`${iconClass} text-indigo-300`} />;
    default:
      return <Sun className={`${iconClass} text-amber-400`} />;
  }
};

export const WeeklyForecast = ({ days }: WeeklyForecastProps) => {
  const allTemps = days.flatMap(d => [d.high, d.low]);
  const minTemp = Math.min(...allTemps);
  const maxTemp = Math.max(...allTemps);
  const tempRange = maxTemp - minTemp || 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="glass-card rounded-2xl p-4 md:p-6"
    >
      <h3 className="text-muted-foreground text-sm font-medium mb-4 uppercase tracking-wider">
        Прогноз на 7 дней
      </h3>
      
      <div className="space-y-0">
        {days.map((day, index) => {
          const lowOffset = ((day.low - minTemp) / tempRange) * 100;
          const barWidth = ((day.high - day.low) / tempRange) * 100;
          
          return (
            <motion.div
              key={day.day}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
              className="grid grid-cols-[70px_50px_1fr] md:grid-cols-[100px_70px_1fr] items-center gap-3 md:gap-4 py-3 border-b border-border/30 last:border-0"
            >
              <span className="text-foreground font-medium text-sm md:text-base">
                {day.day}
              </span>
              
              <div className="flex items-center gap-1">
                {getWeatherIcon(day.weatherType)}
                {day.precipitation > 0 && (
                  <span className="text-primary text-xs font-medium">
                    {day.precipitation}%
                  </span>
                )}
              </div>
              
              <div className="flex items-center gap-2 md:gap-3">
                <span className="text-muted-foreground text-sm md:text-base w-10 md:w-12 text-right flex-shrink-0">
                  {day.low}°
                </span>
                
                <div className="flex-1 h-1.5 md:h-2 rounded-full bg-muted/50 relative overflow-hidden">
                  <motion.div
                    className="absolute h-full bg-gradient-to-r from-primary to-accent rounded-full"
                    style={{ left: `${lowOffset}%` }}
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.max(barWidth, 10)}%` }}
                    transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                  />
                </div>
                
                <span className="text-foreground font-medium text-sm md:text-base w-10 md:w-12 flex-shrink-0">
                  {day.high}°
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default WeeklyForecast;