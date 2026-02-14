import { motion } from "framer-motion";
import WeatherIcon from "./WeatherIcon";

interface HourData {
  time: string;
  temperature: number;
  weatherType: "sunny" | "cloudy" | "rainy" | "stormy" | "snowy" | "night" | "partly-cloudy";
}

interface HourlyForecastProps {
  hours: HourData[];
}

export const HourlyForecast = ({ hours }: HourlyForecastProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="glass-card rounded-2xl p-4 md:p-6"
    >
      <h3 className="text-muted-foreground text-sm font-medium mb-4 uppercase tracking-wider">
        Почасовой прогноз
      </h3>
      
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {hours.map((hour, index) => (
          <motion.div
            key={hour.time}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index }}
            className="flex flex-col items-center min-w-[60px] py-2"
          >
            <span className="text-muted-foreground text-sm mb-2">{hour.time}</span>
            <WeatherIcon type={hour.weatherType} size="sm" />
            <span className="text-foreground font-medium mt-2">{hour.temperature}°</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default HourlyForecast;