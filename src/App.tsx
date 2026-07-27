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
import WeatherStatus from "./components/WeatherStatus/WeatherStatus";
import WeeklyForecast from "./components/WeeklyForecast/WeeklyForecast";
import WindSpeed from "./components/WindSpeed/WindSpeed";

function App() {
  const [inputValue, setInputValue] = useState<string>("Tbilisi");
  const [searchLocation, setSearchLocation] = useState<string>("Tbilisi");
  const [geoData, setGeoData] = useState<GeoData>();
  const [weatherRes, setWeatherRes] = useState<Result>();
  const [weatherData, setWeatherData] = useState<WeatherData>();
  const getWeatherByName = async () => {
    try {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${searchLocation}&count=100`,
      );
      const geoData: GeoData = await geoRes.json();
      setGeoData(geoData);

      if (!geoData.results || geoData.results.length === 0) {
        setWeatherRes(undefined);
        setWeatherData(undefined);
        return;
      }

      const firstResult: Result = geoData.results[0];
      setWeatherRes(firstResult);
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${firstResult.latitude}&longitude=${firstResult.longitude}` +
          `&current_weather=true` +
          `&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_sum` +
          `&forecast_days=10&timezone=auto`,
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

  useEffect(() => {
    if (!inputValue.trim() || inputValue.length <= 1) return;

    const timeoutId = setTimeout(() => {
      setSearchLocation(inputValue);
    }, 400);

    return () => clearTimeout(timeoutId);
  }, [inputValue]);

  if (!geoData) {
    return <div>loading...</div>;
  }

  if (!geoData.results || geoData.results.length === 0) {
    return <div>No results found for "{searchLocation}"</div>;
  }

  if (!weatherRes || !weatherData?.current_weather) {
    return <div>loading weather...</div>;
  }

  const getWeatherCondition = (index: number): string => {
    return weatherCodeMap[index].name;
  };
  const getWeatherSvgByTime = (index: number): string => {
    return weatherData.current_weather?.is_day
      ? weatherCodeMap[index].dayIcon
      : weatherCodeMap[index].nightIcon;
  };
  const getWeatherSvg = (index: number): string => {
    return weatherCodeMap[index].dayIcon;
  };

  const dailyForecast = getDailyForecast(weatherData.daily!);

  return (
    <main>
      {/* <input type="text" onChange={(e) => setInputValue(e.target.value)} />
      <div>
        {geoData.results.map((card, index) => {
          return (
            <div onClick={() => setInputValue(card.name)} key={index}>
              {card.name} {card.country}
            </div>
          );
        })}
      </div> */}
      <WeatherStatus
        weatherData={weatherData}
        country={weatherRes.name}
        getWeatherCondition={getWeatherCondition}
        getWeatherSvg={getWeatherSvgByTime}
      />
      <WeeklyForecast
        dailyForecast={dailyForecast}
        getWeatherSvg={getWeatherSvg}
      />
      <WindSpeed
        windSpeed={weatherData.current_weather.windspeed}
        windDirection={weatherData.current_weather.winddirection}
      />
      <p>{dailyForecast[0].precipitation}</p>
    </main>
  );
}

export default App;
