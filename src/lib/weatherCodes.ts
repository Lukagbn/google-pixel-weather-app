export const weatherCodeMap: Record<
  number,
  { name: string; dayIcon: string; nightIcon: string }
> = {
  0: {
    name: "Clear sky",
    dayIcon: "/assets/sunny.svg",
    nightIcon: "/assets/clear_night.svg",
  },
  1: {
    name: "Mainly clear",
    dayIcon: "/assets/mostly_sunny.svg",
    nightIcon: "/assets/mostly_clear_night.svg",
  },
  2: {
    name: "Partly cloudy",
    dayIcon: "/assets/partly_cloudy.svg",
    nightIcon: "/assets/partly_cloudy_night.svg",
  },
  3: {
    name: "Overcast",
    dayIcon: "/assets/cloudy.svg",
    nightIcon: "/assets/partly_cloudy_night.svg",
  },
  45: {
    name: "Fog",
    dayIcon: "/assets/fog.svg",
    nightIcon: "/assets/partly_cloudy_night.svg",
  },
  48: {
    name: "Depositing rime fog",
    dayIcon: "/assets/fog.svg",
    nightIcon: "/assets/partly_cloudy_night.svg",
  },
  51: {
    name: "Light drizzle",
    dayIcon: "/assets/drizzle.svg",
    nightIcon: "/assets/partly_cloudy_night.svg",
  },
  53: {
    name: "Moderate drizzle",
    dayIcon: "/assets/drizzle.svg",
    nightIcon: "/assets/partly_cloudy_night.svg",
  },
  55: {
    name: "Dense drizzle",
    dayIcon: "/assets/heavy_rain.svg",
    nightIcon: "/assets/partly_cloudy_night.svg",
  },
  61: {
    name: "Slight rain",
    dayIcon: "/assets/drizzle.svg",
    nightIcon: "/assets/partly_cloudy_night.svg",
  },
  63: {
    name: "Moderate rain",
    dayIcon: "/assets/drizzle.svg",
    nightIcon: "/assets/partly_cloudy_night.svg",
  },
  65: {
    name: "Heavy rain",
    dayIcon: "/assets/heavy_rain.svg",
    nightIcon: "/assets/partly_cloudy_night.svg",
  },
  71: {
    name: "Slight snow",
    dayIcon: "/assets/flurries.svg",
    nightIcon: "/assets/partly_cloudy_night.svg",
  },
  73: {
    name: "Moderate snow",
    dayIcon: "/assets/snow_showers.svg",
    nightIcon: "/assets/partly_cloudy_night.svg",
  },
  75: {
    name: "Heavy snow",
    dayIcon: "/assets/heavy_snow.svg",
    nightIcon: "/assets/partly_cloudy_night.svg",
  },
  80: {
    name: "Slight rain showers",
    dayIcon: "/assets/drizzle.svg",
    nightIcon: "/assets/partly_cloudy_night.svg",
  },
  81: {
    name: "Moderate rain showers",
    dayIcon: "/assets/drizzle.svg",
    nightIcon: "/assets/partly_cloudy_night.svg",
  },
  82: {
    name: "Violent rain showers",
    dayIcon: "/assets/heavy_rain.svg",
    nightIcon: "/assets/partly_cloudy_night.svg",
  },
  95: {
    name: "Thunderstorm",
    dayIcon: "/assets/thunderstorms.svg",
    nightIcon: "/assets/partly_cloudy_night.svg",
  },
  96: {
    name: "Thunderstorm with slight hail",
    dayIcon: "/assets/wintry_mix.svg",
    nightIcon: "/assets/partly_cloudy_night.svg",
  },
  99: {
    name: "Thunderstorm with heavy hail",
    dayIcon: "/assets/icy.svg",
    nightIcon: "/assets/partly_cloudy_night.svg",
  },
};
