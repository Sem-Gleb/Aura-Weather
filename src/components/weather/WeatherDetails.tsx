import { motion } from "framer-motion";
import { Droplets, Wind, Eye, Thermometer, Sun, Gauge } from "lucide-react";

interface WeatherDetailsProps {
  humidity: number;
  windSpeed: number;
  visibility: number;
  feelsLike: number;
  uvIndex: number;
  pressure: number;
}

export const WeatherDetails = ({
  humidity,
  windSpeed,
  visibility,
  feelsLike,
  uvIndex,
  pressure,
}: WeatherDetailsProps) => {
  const details = [
    {
      icon: Droplets,
      label: "Влажность",
      value: `${humidity}%`,
      color: "text-primary",
    },
    {
      icon: Wind,
      label: "Ветер",
      value: `${windSpeed} км/ч`,
      color: "text-muted-foreground",
    },
    {
      icon: Thermometer,
      label: "Ощущается",
      value: `${feelsLike}°`,
      color: "text-accent",
    },
    {
      icon: Eye,
      label: "Видимость",
      value: `${visibility} км`,
      color: "text-muted-foreground",
    },
    {
      icon: Sun,
      label: "УФ-индекс",
      value: `${uvIndex}`,
      color: "text-accent",
    },
    {
      icon: Gauge,
      label: "Давление",
      value: `${pressure} мбар`,
      color: "text-primary",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="grid grid-cols-2 md:grid-cols-3 gap-4"
    >
      {details.map((detail, index) => (
        <motion.div
          key={detail.label}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 * index }}
          whileHover={{ scale: 1.02 }}
          className="glass-card rounded-2xl p-4 flex flex-col items-center justify-center text-center"
        >
          <detail.icon className={`w-6 h-6 ${detail.color} mb-2`} />
          <span className="text-muted-foreground text-xs uppercase tracking-wider mb-1">
            {detail.label}
          </span>
          <span className="text-foreground text-xl font-semibold">{detail.value}</span>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default WeatherDetails;