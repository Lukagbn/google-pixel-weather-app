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

interface DayForecast {
  date: string;
  min: number;
  max: number;
  precipitation: number;
  weathercode: number;
}

interface WeatherData {
  current_weather?: CurrentWeather;
  current_weather_units?: string;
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
};
