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
      <div className="title">
        <img src="/assets/calendar.svg" alt="calendar" />
        <h3>7-Day forecast</h3>
      </div>
      <div className="weeklyForecastContainer">
        {dailyForecast.map((forecast, index) => {
          return (
            <div className="daily" key={index}>
              <p style={{ fontWeight: "600" }}>{forecast.max.toFixed(0)}°</p>
              <p style={{ fontWeight: "600", color: "#96643e" }}>
                {forecast.min.toFixed(0)}°
              </p>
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
              <p style={{ fontWeight: "600", color: "#96643e" }}>
                {moment(forecast.date).format("MM/DD")}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default WeeklyForecast;
