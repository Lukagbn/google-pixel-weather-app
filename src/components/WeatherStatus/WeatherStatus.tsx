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
      <p className="condition">
        {getWeatherCondition(weatherData.current_weather!.weathercode)}
      </p>
      <div className="temperature">
        <h2>{weatherData.current_weather?.temperature?.toFixed(0)}°</h2>
        <img
          src={getWeatherSvg(weatherData.current_weather!.weathercode)}
          alt="weather image"
        />
      </div>
      <div className="tempChange">
        <p>high {weatherData.daily?.temperature_2m_min[0]?.toFixed(0)}°</p>
        <p>low {weatherData.daily?.temperature_2m_max[0].toFixed(0)}°</p>
      </div>
    </section>
  );
}

export default WeatherStatus;
