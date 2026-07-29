# 🌤️ Weather App

A responsive weather forecast application built with React, TypeScript, and Vite. Search for any location worldwide and get current conditions, an hourly outlook, and a 7-day forecast — all powered by the free Open-Meteo API.

## 🧰 Tech Stack

- **React** + **TypeScript**
- **Vite**
- **Sass**
- **Open-Meteo API** (weather forecast + geocoding)
- **Moment.js** (date/time formatting)

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open: [http://localhost:5173](http://localhost:5173)

## 📁 Project Structure

```
public/
├── assets/
├── favicon.svg
└── icons.svg

src/
├── components/
│   ├── HourlyForecast/
│   ├── Precipitation/
│   ├── WeatherStatus/
│   ├── WeeklyForecast/
│   └── WindSpeed/
├── lib/
│   ├── interfaces.ts
│   └── weatherCodes.ts
├── App.tsx
├── App.sass
├── index.css
└── main.tsx
```

## ✨ Features

- **Location search** — debounced search-as-you-type against the Open-Meteo geocoding API, with a suggestion dropdown; the displayed location only changes once a suggestion is clicked, defaulting to Tbilisi otherwise
- **Current conditions** — live temperature, weather condition, and a day/night-aware icon set
- **Hourly forecast** — rolling next-24-hours view with temperature, condition icon, and precipitation probability per hour
- **7-day forecast** — daily min/max temperatures and condition icons
- **Wind** — speed and direction, with a compass arrow rotated to match the live wind direction
- **Precipitation** — daily precipitation summary

## 🌐 API Reference

Data is fetched from [Open-Meteo](https://open-meteo.com/), a free, no-API-key weather service:

- **Geocoding:** `https://geocoding-api.open-meteo.com/v1/search?name={query}`
- **Forecast:** `https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current_weather=true&hourly=...&daily=...`

Weather conditions are returned as [WMO weather codes](https://open-meteo.com/en/docs), mapped to human-readable labels and icons in `src/lib/weatherCodes.ts`.

## 📝 Notes

- This project is frontend-only; no backend or authentication required
- No API key or account needed — Open-Meteo's forecast and geocoding endpoints are free and open
