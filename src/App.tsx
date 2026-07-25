import { useEffect, useState } from "react";
import "./App.sass";
import type {
  GeoData,
  Result,
  WeatherData,
  Daily,
  DayForecast,
} from "./lib/interfaces";
import { weatherCodeMap } from "./lib/weatherCodes";

function App() {
  const [searchLocation, setSearchLocation] = useState<string>("Georgia");
  const [geoData, setGeoData] = useState<GeoData>();
  const [weatherRes, setWeatherRes] = useState<Result>();
  const [weatherData, setWeatherData] = useState<WeatherData>();
  const getWeatherByName = async () => {
    try {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${searchLocation}&count=1`,
      );
      const geoData: GeoData = await geoRes.json();
      setGeoData(geoData);

      const firstResult: Result = geoData.results[0];
      setWeatherRes(firstResult);

      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${firstResult.latitude}&longitude=${firstResult.longitude}` +
          `&current_weather=true` +
          `&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_sum` +
          `&forecast_days=7&timezone=auto`,
      );
      const weatherData: WeatherData = await weatherRes.json();
      setWeatherData(weatherData);
    } catch (error) {
      console.error(error);
    }
  };
  const getDailyForecast = (daily: Daily): DayForecast[] => {
    return daily.time.map((date, index) => ({
      date,
      min: daily.temperature_2m_min[index],
      max: daily.temperature_2m_max[index],
      precipitation: daily.precipitation_sum[index],
      weathercode: daily.weathercode[index],
    }));
  };

  useEffect(() => {
    getWeatherByName();
  }, [searchLocation]);

  if (!geoData || !weatherRes || !weatherData?.current_weather) {
    return <div>loading...</div>;
  }

  const getWeatherCondition = (index: number) => {
    return weatherCodeMap[index].name;
  };
  const getWeatherSvg = (index: number) => {
    return weatherCodeMap[index].svg;
  };
  const dailyForecast = getDailyForecast(weatherData.daily);
  return (
    <main>
      <input
        type="text"
        onChange={(e) => {
          setSearchLocation(e.target.value);
        }}
      />
      <section className="weatherStatus">
        <h2>{weatherRes.name}</h2>
        <h3>{weatherData.current_weather.temperature}</h3>
        <img
          src={getWeatherSvg(weatherData.current_weather.weathercode)}
          alt="svg"
        />
        <p>{getWeatherCondition(weatherData.current_weather.weathercode)}</p>
        <div className="tempChange">
          <p>{weatherData.daily.temperature_2m_min[0]}</p>
          <p>{weatherData.daily.temperature_2m_max[0]}</p>
        </div>
      </section>
      <section className="weeklyForecast">
        {dailyForecast.map((forecast, index) => {
          return (
            <div className="daily" key={index}>
              <div style={{ display: "flex", gap: "10px" }}>
                <p>{forecast.min}</p>
                <p>{forecast.max}</p>
                <p>{getWeatherCondition(forecast.weathercode)}</p>
              </div>
            </div>
          );
        })}
      </section>
    </main>
  );
}

export default App;
