import { useEffect, useState } from "react";
import "./App.sass";
import type {
  GeoData,
  Result,
  WeatherData,
  Daily,
  DayForecast,
  Hourly,
  HourForecast,
} from "./lib/interfaces";
import { weatherCodeMap } from "./lib/weatherCodes";
import WeatherStatus from "./components/WeatherStatus/WeatherStatus";
import WeeklyForecast from "./components/WeeklyForecast/WeeklyForecast";
import WindSpeed from "./components/WindSpeed/WindSpeed";
import Precipitation from "./components/Precipitation/Precipitation";
import HourlyForecast from "./components/HourlyForecast/HourlyForecast";

function App() {
  const [inputValue, setInputValue] = useState<string>("");
  const [searchLocation, setSearchLocation] = useState<string>("Tbilisi");
  const [geoData, setGeoData] = useState<GeoData>();
  const [weatherRes, setWeatherRes] = useState<Result>();
  const [weatherData, setWeatherData] = useState<WeatherData>();
  const [visible, setVisible] = useState<boolean>(false);
  const getWeatherByName = async (location: string) => {
    try {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${location}&count=1`,
      );
      const geoData: GeoData = await geoRes.json();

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
          `&hourly=temperature_2m,weathercode,precipitation_probability,windspeed_10m` +
          `&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_sum` +
          `&forecast_days=10&timezone=auto`,
      );
      const weatherData: WeatherData = await weatherRes.json();
      setWeatherData(weatherData);
    } catch (error) {
      console.error(error);
    }
  };
  const getSuggestions = async (query: string) => {
    try {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${query}&count=100`,
      );
      const geoData: GeoData = await geoRes.json();
      setGeoData(geoData);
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

  const getHourlyForecast = (hourly: Hourly): HourForecast[] => {
    return hourly.time.map((time, index) => ({
      time,
      temperature: hourly.temperature_2m[index],
      weathercode: hourly.weathercode[index],
      precipitationProbability: hourly.precipitation_probability[index],
      windspeed: hourly.windspeed_10m[index],
    }));
  };

  const getNext24Hours = (hourlyForecast: HourForecast[]): HourForecast[] => {
    const now = Date.now();
    const in24Hours = now + 24 * 60 * 60 * 1000;

    return hourlyForecast.filter((hour) => {
      const hourTime = new Date(hour.time).getTime();
      return hourTime >= now && hourTime <= in24Hours;
    });
  };

  useEffect(() => {
    getWeatherByName(searchLocation);
  }, [searchLocation]);

  useEffect(() => {
    document.body.style.overflow = visible ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [visible]);

  useEffect(() => {
    if (!inputValue.trim() || inputValue.length <= 1) {
      setGeoData(undefined);
      return;
    }

    const timeoutId = setTimeout(() => {
      getSuggestions(inputValue);
    }, 400);

    return () => clearTimeout(timeoutId);
  }, [inputValue]);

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
  const hourlyForecast = getHourlyForecast(weatherData.hourly!);
  const next24Hours = getNext24Hours(hourlyForecast);

  return (
    <main>
      {visible ? (
        <div
          className="overlay"
          onClick={() => {
            setVisible(false);
          }}
        >
          <div className="search">
            <input
              type="text"
              value={inputValue}
              onClick={(e) => e.stopPropagation()}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <ul className={geoData && geoData?.results ? "locationList" : ""}>
              {geoData?.results?.map((card, index) => (
                <li
                  onClick={() => {
                    setSearchLocation(card.name);
                    setInputValue(card.name);
                    setVisible(false);
                  }}
                  key={index}
                >
                  {card.name} {card.country}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}

      <img
        src="/assets/search.svg"
        alt="search"
        className="searhIcon"
        onClick={() => setVisible(true)}
      />
      <WeatherStatus
        weatherData={weatherData}
        country={weatherRes.name}
        getWeatherCondition={getWeatherCondition}
        getWeatherSvg={getWeatherSvgByTime}
      />
      <HourlyForecast
        hourlyForecast={next24Hours}
        getWeatherSvg={getWeatherSvg}
      />
      <WeeklyForecast
        dailyForecast={dailyForecast}
        getWeatherSvg={getWeatherSvg}
      />
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginInline: "10px",
          marginTop: "15px",
          marginBottom: "40px",
        }}
      >
        <WindSpeed
          windSpeed={weatherData.current_weather.windspeed}
          windDirection={weatherData.current_weather.winddirection}
        />
        <Precipitation precipitation={dailyForecast[0].precipitation} />
      </div>
    </main>
  );
}

export default App;
