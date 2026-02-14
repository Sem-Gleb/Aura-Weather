import { motion } from "framer-motion";

type WeatherType = "sunny" | "cloudy" | "rainy" | "stormy" | "snowy" | "night" | "partly-cloudy";

interface WeatherIconProps {
  type: WeatherType;
  size?: "sm" | "md" | "lg" | "xl";
  animated?: boolean;
}

const sizeClasses = {
  sm: "w-12 h-12",
  md: "w-20 h-20",
  lg: "w-32 h-32",
  xl: "w-48 h-48",
};

export const WeatherIcon = ({ type, size = "lg", animated = true }: WeatherIconProps) => {
  const sizeClass = sizeClasses[size];

  const renderIcon = () => {
    switch (type) {
      case "sunny":
        return <SunnyIcon animated={animated} />;
      case "cloudy":
        return <CloudyIcon animated={animated} />;
      case "rainy":
        return <RainyIcon animated={animated} />;
      case "stormy":
        return <StormyIcon animated={animated} />;
      case "snowy":
        return <SnowyIcon animated={animated} />;
      case "night":
        return <NightIcon animated={animated} />;
      case "partly-cloudy":
        return <PartlyCloudyIcon animated={animated} />;
      default:
        return <SunnyIcon animated={animated} />;
    }
  };

  return (
    <div className={`${sizeClass} relative`}>
      {renderIcon()}
    </div>
  );
};

const SunnyIcon = ({ animated }: { animated: boolean }) => (
  <motion.div
    className="w-full h-full relative"
    animate={animated ? { rotate: 360 } : {}}
    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
  >
    <svg viewBox="0 0 100 100" className="w-full h-full icon-glow">
      <defs>
        <radialGradient id="sunGradient" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="hsl(45, 100%, 70%)" />
          <stop offset="50%" stopColor="hsl(38, 92%, 50%)" />
          <stop offset="100%" stopColor="hsl(25, 95%, 45%)" />
        </radialGradient>
        <filter id="sunGlow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <circle cx="50" cy="50" r="25" fill="url(#sunGradient)" filter="url(#sunGlow)" />
      {[...Array(8)].map((_, i) => (
        <motion.line
          key={i}
          x1="50"
          y1="15"
          x2="50"
          y2="5"
          stroke="url(#sunGradient)"
          strokeWidth="4"
          strokeLinecap="round"
          transform={`rotate(${i * 45} 50 50)`}
          animate={animated ? { opacity: [0.6, 1, 0.6] } : {}}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.1 }}
        />
      ))}
    </svg>
  </motion.div>
);

const CloudyIcon = ({ animated }: { animated: boolean }) => (
  <motion.div
    className="w-full h-full"
    animate={animated ? { x: [-2, 2, -2] } : {}}
    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
  >
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <defs>
        <linearGradient id="cloudGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="hsl(210, 30%, 85%)" />
          <stop offset="100%" stopColor="hsl(210, 25%, 65%)" />
        </linearGradient>
        <filter id="cloudShadow">
          <feDropShadow dx="0" dy="4" stdDeviation="3" floodOpacity="0.3" />
        </filter>
      </defs>
      <g filter="url(#cloudShadow)">
        <ellipse cx="40" cy="55" rx="25" ry="18" fill="url(#cloudGradient)" />
        <ellipse cx="60" cy="50" rx="22" ry="16" fill="url(#cloudGradient)" />
        <ellipse cx="50" cy="60" rx="30" ry="15" fill="url(#cloudGradient)" />
        <circle cx="30" cy="55" r="15" fill="url(#cloudGradient)" />
        <circle cx="70" cy="52" r="14" fill="url(#cloudGradient)" />
      </g>
    </svg>
  </motion.div>
);

const RainyIcon = ({ animated }: { animated: boolean }) => (
  <div className="w-full h-full relative">
    <motion.div
      className="absolute inset-0"
      animate={animated ? { x: [-2, 2, -2] } : {}}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <linearGradient id="rainCloudGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(210, 30%, 70%)" />
            <stop offset="100%" stopColor="hsl(210, 40%, 50%)" />
          </linearGradient>
        </defs>
        <g>
          <ellipse cx="40" cy="40" rx="22" ry="16" fill="url(#rainCloudGradient)" />
          <ellipse cx="58" cy="36" rx="20" ry="14" fill="url(#rainCloudGradient)" />
          <ellipse cx="50" cy="45" rx="28" ry="14" fill="url(#rainCloudGradient)" />
        </g>
      </svg>
    </motion.div>
    {[...Array(5)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-1 h-4 rounded-full bg-primary"
        style={{ left: `${25 + i * 12}%`, top: "60%" }}
        animate={animated ? { y: [0, 20], opacity: [1, 0] } : {}}
        transition={{
          duration: 0.8,
          repeat: Infinity,
          delay: i * 0.15,
          ease: "easeIn",
        }}
      />
    ))}
  </div>
);

const StormyIcon = ({ animated }: { animated: boolean }) => (
  <div className="w-full h-full relative">
    <motion.div
      className="absolute inset-0"
      animate={animated ? { x: [-2, 2, -2] } : {}}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <linearGradient id="stormCloudGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(220, 30%, 50%)" />
            <stop offset="100%" stopColor="hsl(230, 40%, 30%)" />
          </linearGradient>
        </defs>
        <g>
          <ellipse cx="40" cy="40" rx="22" ry="16" fill="url(#stormCloudGradient)" />
          <ellipse cx="58" cy="36" rx="20" ry="14" fill="url(#stormCloudGradient)" />
          <ellipse cx="50" cy="45" rx="28" ry="14" fill="url(#stormCloudGradient)" />
        </g>
      </svg>
    </motion.div>
    <motion.svg
      viewBox="0 0 100 100"
      className="absolute inset-0 w-full h-full"
      animate={animated ? { opacity: [0, 1, 0] } : {}}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    >
      <polygon
        points="50,55 45,70 52,70 48,85 58,67 51,67 55,55"
        fill="hsl(45, 100%, 60%)"
        filter="url(#sunGlow)"
      />
    </motion.svg>
  </div>
);

const SnowyIcon = ({ animated }: { animated: boolean }) => (
  <div className="w-full h-full relative">
    <CloudyIcon animated={animated} />
    {[...Array(6)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-2 h-2 rounded-full bg-white/80"
        style={{ left: `${20 + i * 12}%`, top: "55%" }}
        animate={animated ? { y: [0, 25], opacity: [1, 0], rotate: 360 } : {}}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          delay: i * 0.2,
          ease: "easeIn",
        }}
      />
    ))}
  </div>
);

const NightIcon = ({ animated }: { animated: boolean }) => (
  <motion.div
    className="w-full h-full"
    animate={animated ? { scale: [1, 1.02, 1] } : {}}
    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
  >
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <defs>
        <linearGradient id="moonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(45, 30%, 95%)" />
          <stop offset="100%" stopColor="hsl(45, 20%, 80%)" />
        </linearGradient>
        <filter id="moonGlow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <circle cx="50" cy="50" r="25" fill="url(#moonGradient)" filter="url(#moonGlow)" />
      <circle cx="60" cy="45" r="20" fill="hsl(240, 50%, 10%)" />
      {[...Array(4)].map((_, i) => (
        <motion.circle
          key={i}
          cx={20 + i * 20}
          cy={25 + (i % 2) * 55}
          r="1.5"
          fill="white"
          animate={animated ? { opacity: [0.3, 1, 0.3] } : {}}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
        />
      ))}
    </svg>
  </motion.div>
);

const PartlyCloudyIcon = ({ animated }: { animated: boolean }) => (
  <div className="w-full h-full relative">
    <motion.div
      className="absolute top-0 left-0 w-3/4 h-3/4"
      animate={animated ? { rotate: 360 } : {}}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <radialGradient id="partlySunGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="hsl(45, 100%, 70%)" />
            <stop offset="100%" stopColor="hsl(38, 92%, 50%)" />
          </radialGradient>
        </defs>
        <circle cx="40" cy="40" r="20" fill="url(#partlySunGradient)" className="icon-glow" />
      </svg>
    </motion.div>
    <motion.div
      className="absolute bottom-0 right-0 w-3/4 h-3/4"
      animate={animated ? { x: [-2, 2, -2] } : {}}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <linearGradient id="partlyCloudGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(210, 30%, 90%)" />
            <stop offset="100%" stopColor="hsl(210, 25%, 75%)" />
          </linearGradient>
        </defs>
        <g>
          <ellipse cx="55" cy="60" rx="22" ry="15" fill="url(#partlyCloudGradient)" />
          <ellipse cx="70" cy="55" rx="18" ry="13" fill="url(#partlyCloudGradient)" />
          <ellipse cx="62" cy="65" rx="25" ry="12" fill="url(#partlyCloudGradient)" />
        </g>
      </svg>
    </motion.div>
  </div>
);

export default WeatherIcon;