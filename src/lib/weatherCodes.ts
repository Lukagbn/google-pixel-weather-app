export const weatherCodeMap: Record<
  number,
  { name: string; dayIcon: string; nightIcon: string }
> = {
  0: {
    name: "Clear sky",
    dayIcon: "/assets/sunny.svg",
    nightIcon: "/assets/fullMoon.svg",
  },
  1: {
    name: "Mainly clear",
    dayIcon: "/assets/partlyCloudy.svg",
    nightIcon: "/assets/partlyCloudyMoon.svg",
  },
  2: {
    name: "Partly cloudy",
    dayIcon: "/assets/sunCloudy.svg",
    nightIcon: "/assets/moonCloudy.svg",
  },
  3: {
    name: "Overcast",
    dayIcon: "/assets/cloud.svg",
    nightIcon: "/assets/moonCloudy.svg",
  },
  45: {
    name: "Fog",
    dayIcon: "/assets/foggy.svg",
    nightIcon: "/assets/moonCloudy.svg",
  },
  48: {
    name: "Depositing rime fog",
    dayIcon: "/assets/foggy.svg",
    nightIcon: "/assets/moonCloudy.svg",
  },
  51: {
    name: "Light drizzle",
    dayIcon: "/assets/rain.svg",
    nightIcon: "/assets/moonCloudy.svg",
  },
  53: {
    name: "Moderate drizzle",
    dayIcon: "/assets/heavyRain.svg",
    nightIcon: "/assets/moonCloudy.svg",
  },
  55: {
    name: "Dense drizzle",
    dayIcon: "/assets/heavyRain.svg",
    nightIcon: "/assets/moonCloudy.svg",
  },
  61: {
    name: "Slight rain",
    dayIcon: "/assets/rain.svg",
    nightIcon: "/assets/moonCloudy.svg",
  },
  63: {
    name: "Moderate rain",
    dayIcon: "/assets/heavyRain.svg",
    nightIcon: "/assets/moonCloudy.svg",
  },
  65: {
    name: "Heavy rain",
    dayIcon: "/assets/heavyRain.svg",
    nightIcon: "/assets/moonCloudy.svg",
  },
  71: {
    name: "Slight snow",
    dayIcon: "/assets/snow.svg",
    nightIcon: "/assets/moonCloudy.svg",
  },
  73: {
    name: "Moderate snow",
    dayIcon: "/assets/moderateSnow.svg",
    nightIcon: "/assets/moonCloudy.svg",
  },
  75: {
    name: "Heavy snow",
    dayIcon: "/assets/moderateSnow.svg",
    nightIcon: "/assets/moonCloudy.svg",
  },
  80: {
    name: "Slight rain showers",
    dayIcon: "/assets/rain.svg",
    nightIcon: "/assets/moonCloudy.svg",
  },
  81: {
    name: "Moderate rain showers",
    dayIcon: "/assets/cloud.svg",
    nightIcon: "/assets/moonCloudy.svg",
  },
  82: {
    name: "Violent rain showers",
    dayIcon: "/assets/heavyRain.svg",
    nightIcon: "/assets/moonCloudy.svg",
  },
  95: {
    name: "Thunderstorm",
    dayIcon: "/assets/lightning.svg",
    nightIcon: "/assets/moonCloudy.svg",
  },
  96: {
    name: "Thunderstorm with slight hail",
    dayIcon: "/assets/thunderstorm.svg",
    nightIcon: "/assets/moonCloudy.svg",
  },
  99: {
    name: "Thunderstorm with heavy hail",
    dayIcon: "/assets/hail.svg",
    nightIcon: "/assets/moonCloudy.svg",
  },
};
