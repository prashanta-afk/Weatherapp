# Weather App

A responsive React weather dashboard for five cities in Nepal. It displays current conditions from OpenWeather and adapts its animated background to the weather and time of day.

## Features

- Current weather for Kathmandu, Pokhara, Lalitpur, Biratnagar, and Dharan
- Temperature, feels-like temperature, humidity, wind speed, pressure, and cloud cover
- Celsius and Fahrenheit display; the selected unit is saved in the browser
- Light and dark themes
- Weather- and time-aware animated backgrounds
- Home, About, and Contact pages
- Loading and error states when weather data is unavailable

## Built with

- React
- Vite
- React Router
- Axios
- OpenWeather Current Weather API

## Requirements

- Node.js (current LTS recommended)
- npm
- An OpenWeather API key

## Getting started

1. Clone the repository and enter the project directory:

   ```sh
   git clone https://github.com/prashanta-afk/Weatherapp.git
   cd Weatherapp
   ```

2. Install dependencies:

   ```sh
   npm install
   ```

3. Create a `.env` file in the project root (or copy `.env.example`) and add your OpenWeather API key:

   ```env
   VITE_OPENWEATHER_API_KEY=your_openweathermap_api_key
   ```

4. Start the development server:

   ```sh
   npm run dev
   ```

Open the local URL printed by Vite.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## API key note

Vite exposes `VITE_` variables in browser code. Do not commit your real `.env` file or treat this client-side key as a secret. Restrict the key in your OpenWeather account and use a server-side proxy if the key must remain private.

## Contact page

The Contact page is a demonstration form only. Submitting it does not send or store a message.
