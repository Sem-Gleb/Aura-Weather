import { motion } from "framer-motion";
import { useMemo } from "react";

type WeatherType = "sunny" | "cloudy" | "rainy" | "stormy" | "snowy" | "night" | "partly-cloudy";

interface WeatherBackgroundProps {
  weatherType: WeatherType;
}

const getBackgroundGradient = (type: WeatherType): string => {
  switch (type) {
    case "sunny":
      return "radial-gradient(ellipse at 30% 20%, hsl(45, 100%, 70%) 0%, hsl(35, 100%, 50%) 30%, hsl(25, 90%, 45%) 70%, hsl(15, 80%, 35%) 100%)";
    case "cloudy":
      return "linear-gradient(180deg, hsl(220, 20%, 70%) 0%, hsl(220, 25%, 55%) 50%, hsl(220, 30%, 40%) 100%)";
    case "partly-cloudy":
      return "linear-gradient(180deg, hsl(200, 60%, 70%) 0%, hsl(210, 50%, 60%) 50%, hsl(220, 40%, 50%) 100%)";
    case "rainy":
      return "linear-gradient(180deg, hsl(210, 30%, 45%) 0%, hsl(215, 35%, 35%) 50%, hsl(220, 40%, 25%) 100%)";
    case "stormy":
      return "linear-gradient(180deg, hsl(230, 25%, 30%) 0%, hsl(235, 30%, 20%) 50%, hsl(240, 35%, 12%) 100%)";
    case "snowy":
      return "linear-gradient(180deg, hsl(210, 30%, 85%) 0%, hsl(215, 35%, 70%) 50%, hsl(220, 40%, 55%) 100%)";
    case "night":
      return "linear-gradient(180deg, hsl(230, 40%, 15%) 0%, hsl(235, 45%, 10%) 50%, hsl(240, 50%, 5%) 100%)";
    default:
      return "linear-gradient(180deg, hsl(200, 60%, 60%) 0%, hsl(210, 50%, 50%) 100%)";
  }
};

export const WeatherBackground = ({ weatherType }: WeatherBackgroundProps) => {
  const particles = useMemo(() => {
    switch (weatherType) {
      case "sunny":
        return Array.from({ length: 12 }, (_, i) => ({
          id: i,
          type: "ray" as const,
          delay: i * 0.3,
          rotation: i * 30,
        }));
      case "cloudy":
      case "partly-cloudy":
        return Array.from({ length: 6 }, (_, i) => ({
          id: i,
          type: "cloud" as const,
          delay: i * 4,
          y: 10 + i * 12,
          size: 80 + i * 25,
          duration: 25 + i * 5,
        }));
      case "rainy":
        return Array.from({ length: 50 }, (_, i) => ({
          id: i,
          type: "rain" as const,
          delay: Math.random() * 2,
          x: Math.random() * 100,
          duration: 0.8 + Math.random() * 0.4,
        }));
      case "stormy":
        return Array.from({ length: 60 }, (_, i) => ({
          id: i,
          type: "storm" as const,
          delay: Math.random() * 2,
          x: Math.random() * 100,
          duration: 0.6 + Math.random() * 0.3,
        }));
      case "snowy":
        return Array.from({ length: 60 }, (_, i) => ({
          id: i,
          type: "snow" as const,
          delay: Math.random() * 4,
          x: Math.random() * 100,
          size: 3 + Math.random() * 5,
          duration: 5 + Math.random() * 4,
          sway: (Math.random() - 0.5) * 60,
        }));
      case "night":
        return Array.from({ length: 80 }, (_, i) => ({
          id: i,
          type: "star" as const,
          delay: Math.random() * 3,
          x: Math.random() * 100,
          y: Math.random() * 70,
          size: 1 + Math.random() * 2,
          duration: 2 + Math.random() * 2,
        }));
      default:
        return [];
    }
  }, [weatherType]);

  return (
    <div 
      className="fixed inset-0 z-0 overflow-hidden"
      style={{ background: getBackgroundGradient(weatherType) }}
    >
      {weatherType === "sunny" && (
        <motion.div
          className="absolute top-[-50px] right-[-50px] w-[200px] h-[200px] md:w-[300px] md:h-[300px] rounded-full"
          style={{
            background: "radial-gradient(circle, hsl(45, 100%, 70%) 0%, hsl(40, 100%, 55%) 40%, transparent 70%)",
            boxShadow: "0 0 100px 50px hsla(45, 100%, 60%, 0.4)",
          }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.9, 1, 0.9],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      )}

      {weatherType === "sunny" && particles.map((p: any) => (
        <motion.div
          key={p.id}
          className="absolute top-[50px] right-[50px] w-[2px] h-[80px] md:h-[120px] origin-bottom"
          style={{
            background: "linear-gradient(to top, hsla(45, 100%, 70%, 0.6), transparent)",
            transform: `rotate(${p.rotation}deg)`,
          }}
          animate={{
            opacity: [0.3, 0.7, 0.3],
            scaleY: [0.8, 1, 0.8],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {(weatherType === "cloudy" || weatherType === "partly-cloudy") && particles.map((p: any) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size * 0.5,
            top: `${p.y}%`,
            left: -p.size,
            background: weatherType === "partly-cloudy" 
              ? "hsla(0, 0%, 100%, 0.25)" 
              : "hsla(0, 0%, 100%, 0.15)",
            filter: "blur(4px)",
          }}
          animate={{
            x: ["0vw", "calc(100vw + 200px)"],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear",
          }}
        />
      ))}

      {weatherType === "rainy" && particles.map((p: any) => (
        <motion.div
          key={p.id}
          className="absolute w-[2px] h-[20px] rounded-full"
          style={{
            left: `${p.x}%`,
            top: -20,
            background: "linear-gradient(to bottom, hsla(200, 80%, 70%, 0.8), transparent)",
          }}
          animate={{
            y: ["0vh", "105vh"],
            opacity: [0, 1, 0.5],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear",
          }}
        />
      ))}

      {weatherType === "stormy" && (
        <>
          {particles.map((p: any) => (
            <motion.div
              key={p.id}
              className="absolute w-[2px] h-[25px] rounded-full"
              style={{
                left: `${p.x}%`,
                top: -25,
                background: "linear-gradient(to bottom, hsla(200, 60%, 60%, 0.9), transparent)",
              }}
              animate={{
                y: ["0vh", "105vh"],
                opacity: [0, 1, 0.5],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                delay: p.delay,
                ease: "linear",
              }}
            />
          ))}
          <motion.div
            className="absolute inset-0"
            animate={{
              backgroundColor: ["transparent", "hsla(0, 0%, 100%, 0.15)", "transparent"],
            }}
            transition={{
              duration: 0.15,
              repeat: Infinity,
              repeatDelay: 4 + Math.random() * 3,
            }}
          />
        </>
      )}

      {weatherType === "snowy" && particles.map((p: any) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-white/80"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: -10,
          }}
          animate={{
            y: ["0vh", "105vh"],
            x: [0, p.sway, 0],
            rotate: [0, 360],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear",
          }}
        />
      ))}

      {weatherType === "night" && (
        <>
          {particles.map((p: any) => (
            <motion.div
              key={p.id}
              className="absolute rounded-full bg-white"
              style={{
                width: p.size,
                height: p.size,
                left: `${p.x}%`,
                top: `${p.y}%`,
              }}
              animate={{
                opacity: [0.3, 1, 0.3],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                delay: p.delay,
                ease: "easeInOut",
              }}
            />
          ))}
          <motion.div
            className="absolute top-[40px] right-[40px] md:top-[60px] md:right-[60px] w-[60px] h-[60px] md:w-[90px] md:h-[90px] rounded-full"
            style={{
              background: "radial-gradient(circle, hsl(50, 20%, 90%) 0%, hsl(50, 15%, 80%) 50%, hsl(50, 10%, 70%) 100%)",
              boxShadow: "0 0 40px 15px hsla(50, 30%, 80%, 0.3)",
            }}
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </>
      )}
    </div>
  );
};

export default WeatherBackground;
