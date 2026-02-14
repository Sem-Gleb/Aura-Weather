import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import WeatherIcon from "./WeatherIcon";

interface CurrentWeatherProps {
  city: string;
  country: string;
  temperature: number;
  condition: string;
  weatherType: "sunny" | "cloudy" | "rainy" | "stormy" | "snowy" | "night" | "partly-cloudy";
  high: number;
  low: number;
}

export const CurrentWeather = ({
  city,
  country,
  temperature,
  condition,
  weatherType,
  high,
  low,
}: CurrentWeatherProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-center py-8"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="flex items-center justify-center gap-2 text-muted-foreground mb-4"
      >
        <MapPin className="w-5 h-5" />
        <span className="text-lg font-medium">{city}, {country}</span>
      </motion.div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
        className="flex justify-center mb-6"
      >
        <WeatherIcon type={weatherType} size="xl" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <span className="text-8xl md:text-9xl font-light text-foreground text-glow">
          {temperature}°
        </span>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-2xl text-muted-foreground mt-2 capitalize"
      >
        {condition}
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex justify-center gap-4 mt-4 text-lg"
      >
        <span className="text-foreground/80">H: {high}°</span>
        <span className="text-muted-foreground">L: {low}°</span>
      </motion.div>
    </motion.div>
  );
};

export default CurrentWeather;