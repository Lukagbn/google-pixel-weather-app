import React from "react";
import type { WeatherData } from "../../lib/interfaces";
import "./WeatherStatus.sass";

interface WeatherStatusProps {
  weatherData: WeatherData;
  country: string;
  getWeatherSvg: (prop: number) => string;
  getWeatherCondition: (prop: number) => string;
}

function WeatherStatus({
  weatherData,
  country,
  getWeatherSvg,
  getWeatherCondition,
}: WeatherStatusProps) {
  return (
    <section className="weatherStatus">
      <p className="country">{country}</p>
      <div className="condition">
        {weatherData.current_weather?.is_day === 1 && (
          <img
            src={getWeatherSvg(weatherData.current_weather!.weathercode)}
            alt="weather image"
          />
        )}
        <p>{getWeatherCondition(weatherData.current_weather!.weathercode)}</p>
        {weatherData.current_weather?.is_day === 0 && (
          <img
            src={getWeatherSvg(weatherData.current_weather!.weathercode)}
            alt="weather image"
          />
        )}
      </div>
      <h2 className="temperature">
        {weatherData.current_weather?.temperature?.toFixed(0)}°
      </h2>
      <div className="tempChange">
        <p>high {weatherData.daily?.temperature_2m_max[0].toFixed(0)}°</p>
        <p>low {weatherData.daily?.temperature_2m_min[0]?.toFixed(0)}°</p>
      </div>
    </section>
  );
}

export default WeatherStatus;
