import React from "react";
import "./HourlyForecast.sass";
import type { HourForecast } from "../../lib/interfaces";
import moment from "moment";

interface HourlyForecast {
  hourlyForecast: HourForecast[];
  getWeatherSvg: (prop: number) => string;
}

function HourlyForecast({ hourlyForecast, getWeatherSvg }: HourlyForecast) {
  return (
    <section className="hourlyForecast">
      <div className="title">
        <img src="/assets/clock.svg" alt="calendar" />
        <h3>hourly forecast</h3>
      </div>
      <div className="hourlyForecastContainer">
        {hourlyForecast.map((forecast, index) => {
          return (
            <div className="hourly" key={index}>
              <p>{forecast.temperature.toFixed(0)}°</p>
              <img
                src={getWeatherSvg(forecast.weathercode)}
                alt="weather image"
                width={30}
              />
              <p style={{ height: "16px" }}>
                {forecast.precipitationProbability === 0
                  ? ""
                  : `${forecast.precipitationProbability}%`}
              </p>
              <p>{moment(forecast.time).format("hA")}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default HourlyForecast;
