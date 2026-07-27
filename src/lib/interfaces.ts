interface Result {
  latitude: number;
  longitude: number;
  name: string;
  country: string;
}

interface GeoData {
  results: Result[];
}

interface Daily {
  precipitation_sum: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  time: string[];
  weathercode: number[];
}

interface Hourly {
  time: string[];
  temperature_2m: number[];
  weathercode: number[];
  precipitation_probability: number[];
  windspeed_10m: number[];
}

interface DayForecast {
  date: string;
  min: number;
  max: number;
  precipitation: number;
  weathercode: number;
}

interface HourForecast {
  time: string;
  temperature: number;
  weathercode: number;
  precipitationProbability: number;
  windspeed: number;
}

interface WeatherData {
  current_weather?: CurrentWeather;
  current_weather_units?: string;
  hourly?: Hourly;
  daily?: Daily;
  elevation?: number;
  generationtime_ms?: number;
  latitude?: number;
  longitude?: number;
  timezone?: string;
  timezone_abbreviation?: string;
  utc_offset_seconds?: number;
}

interface CurrentWeather {
  interval: number;
  is_day: number;
  temperature: number;
  time: string;
  weathercode: number;
  winddirection: number;
  windspeed: number;
}

export type {
  Result,
  GeoData,
  Daily,
  DayForecast,
  WeatherData,
  CurrentWeather,
  Hourly,
  HourForecast,
};
