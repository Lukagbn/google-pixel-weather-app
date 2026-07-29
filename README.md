# 🌤️ Weather App

A clean, minimal weather app inspired by the **Google Pixel Weather app**, built with React, TypeScript, and the [Open-Meteo](https://open-meteo.com/) API.

## 🧰 Features

- 🔍 **Location search** with live autocomplete suggestions (debounced, geocoding-powered)
- 🌡️ **Current conditions** — temperature, weather condition, day/night-aware icons
- ⏱️ **Hourly forecast** — rolling 24-hour view
- 📅 **Weekly forecast** — 7-day outlook with daily min/max temperatures
- 💨 **Wind** — speed and direction, with a rotating compass-style arrow
- 🌧️ **Precipitation** — daily precipitation summary
- 📱 Responsive, modal-style search overlay with outside-click-to-close behavior

## 🌐 Tech Stack

- **React** + **TypeScript**
- **Vite** — build tool and dev server
- **Sass** — styling
- **Open-Meteo API** — free, no API key required
  - [Geocoding API](https://open-meteo.com/en/docs/geocoding-api) — resolves place names to coordinates
  - [Forecast API](https://open-meteo.com/en/docs) — current, hourly, and daily weather data

## 🚀 Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Installation

```bash
git clone <your-repo-url>
cd <project-folder>
npm install
```

### Run locally

```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or the port Vite assigns).

### Build for production

```bash
npm run build
```

## 📁 Project Structure

```
src/
├── assets/                  # weather icons, arrows, etc.
├── components/
│   ├── WeatherStatus/        # current conditions display
│   ├── HourlyForecast/       # 24-hour forecast strip
│   ├── WeeklyForecast/       # 7-day forecast list
│   ├── WindSpeed/            # wind speed + directional arrow
│   └── Precipitation/        # precipitation summary
├── lib/
│   ├── interfaces.ts         # shared TypeScript types
│   └── weatherCodes.ts       # WMO weather code → label/icon mapping
├── App.tsx
└── App.sass
```

## 📝 How It Works

1. On load, the app fetches weather for a default location (Tbilisi).
2. The search icon opens a modal where the user can type a place name.
3. As the user types, a debounced request hits the Open-Meteo Geocoding API and shows matching suggestions.
4. Selecting a suggestion triggers a full weather fetch (current, hourly, and daily) for that location's coordinates.
5. Weather codes returned by the API follow the WMO Weather Interpretation standard and are mapped to human-readable labels and icons.

## 🌐 Data Source

All weather and geocoding data is provided free of charge by [Open-Meteo](https://open-meteo.com/), used under their non-commercial terms with attribution as required by their CC BY 4.0 data license.

## 🙏 Acknowledgements

Design inspired by the **Google Pixel Weather** app.

## 📄 License

MIT
