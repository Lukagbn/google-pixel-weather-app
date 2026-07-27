import React from "react";
import "./WeeklyForecast.sass";
import type { DayForecast } from "../../lib/interfaces";
import moment from "moment";

interface Forecast {
  dailyForecast: DayForecast[];
  getWeatherSvg: (prop: number) => string;
}

function WeeklyForecast({ dailyForecast, getWeatherSvg }: Forecast) {
  return (
    <section className="weeklyForecast">
      <h3>10-Day forecast</h3>
      <div className="weeklyForecastContainer">
        {dailyForecast.map((forecast, index) => {
          return (
            <div className="daily" key={index}>
              <p>{forecast.max.toFixed(0)}°</p>
              <p>{forecast.min.toFixed(0)}°</p>
              <img
                src={getWeatherSvg(forecast.weathercode)}
                alt="weather image"
                width={30}
              />
              <p className="date">
                {moment(forecast.date).format("ddd") === moment().format("ddd")
                  ? "Today"
                  : moment(forecast.date).format("ddd")}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default WeeklyForecast;
