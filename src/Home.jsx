import axios from "axios";
import { useEffect, useState } from "react";

function Home() {
  const [weatherData, setWeatherData] = useState(null);
  const [city, setCity] = useState("Kathmandu");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [unit, setUnit] = useState(
    localStorage.getItem("unit") === "imperial" ? "F" : "C"
  );

  const [darkTheme, setDarkTheme] = useState(false);

  const fetchWeather = async (city, signal) => {
    setLoading(true);
    setError("");

    const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
    if (!apiKey) {
      setWeatherData(null);
      setError("OpenWeather API key is missing. Add VITE_OPENWEATHER_API_KEY to your .env file.");
      setLoading(false);
      return;
    }

    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(`${city},NP`)}&appid=${encodeURIComponent(apiKey)}&units=metric`,
        { signal }
      );
      setWeatherData(response.data);
    } catch {
      if (signal.aborted) return;
      setWeatherData(null);
      setError("Weather data could not be loaded. Please try again.");
    } finally {
      if (!signal.aborted) setLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => {
      fetchWeather(city, controller.signal);
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [city]);

  useEffect(() => {
    localStorage.setItem(
      "unit",
      unit === "C" ? "metric" : "imperial"
    );
  }, [unit]);

  const handleUnitChange = () => {
    const newUnit = unit === "C" ? "F" : "C";
    setUnit(newUnit);
  };

  const handleThemeChange = () => {
    setDarkTheme(!darkTheme);
  };

  const weatherCondition = weatherData?.weather?.[0];
  const weatherId = weatherCondition?.id;
  const mainWeather = weatherCondition?.main?.toLowerCase() || "";
  const weatherClass = weatherId >= 200 && weatherId < 300
    ? "weather-storm"
    : weatherId >= 300 && weatherId < 400
      ? "weather-drizzle"
      : weatherId >= 500 && weatherId < 600
        ? "weather-rain"
        : weatherId >= 600 && weatherId < 700
          ? "weather-snow"
          : weatherId >= 700 && weatherId < 800
            ? [731, 751, 761, 762].includes(weatherId)
              ? "weather-dust"
              : "weather-fog"
            : weatherId === 800
              ? "weather-clear"
              : weatherId > 800 && weatherId < 900
                ? "weather-cloudy"
                : mainWeather.includes("thunder")
                  ? "weather-storm"
                  : mainWeather.includes("drizzle")
                    ? "weather-drizzle"
                    : mainWeather.includes("rain")
                      ? "weather-rain"
                      : mainWeather.includes("snow")
                        ? "weather-snow"
                        : ["mist", "smoke", "haze", "fog", "dust", "sand", "ash"].includes(mainWeather)
                          ? mainWeather.includes("dust") || mainWeather.includes("sand")
                            ? "weather-dust"
                            : "weather-fog"
                          : ["cloud", "clouds"].includes(mainWeather)
                            ? "weather-cloudy"
                            : "weather-clear";

  const isNight = weatherData
    && (weatherData.dt < weatherData.sys.sunrise || weatherData.dt > weatherData.sys.sunset);

  const rainDrops = Array.from({ length: 28 }, (_, index) => ({
    id: index,
    left: `${(index * 37) % 100}%`,
    animationDuration: `${1.2 + (index % 5) * 0.25}s`,
    animationDelay: `${-(index % 8) * 0.35}s`,
  }));

  const snowflakes = Array.from({ length: 24 }, (_, index) => ({
    id: index,
    left: `${(index * 43) % 100}%`,
    size: `${5 + (index % 4) * 3}px`,
    animationDuration: `${7 + (index % 6)}s`,
    animationDelay: `${-(index % 10)}s`,
  }));

  return (
    <div className={`app-shell ${weatherClass}${isNight ? " night-sky" : ""}${darkTheme ? " dark-theme" : ""}`}>
      <div className="weather-effects" aria-hidden="true">
        <div className="sun" />
        <div className="moon" />
        <div className="stars">
          {Array.from({ length: 18 }, (_, index) => (
            <span
              className="star"
              key={index}
              style={{ left: `${(index * 29) % 100}%`, top: `${12 + ((index * 17) % 55)}%` }}
            />
          ))}
        </div>
        {["weather-rain", "weather-drizzle", "weather-storm"].includes(weatherClass) && rainDrops.map((drop) => (
          <span
            className="raindrop"
            key={drop.id}
            style={{ left: drop.left, animationDuration: drop.animationDuration, animationDelay: drop.animationDelay }}
          />
        ))}
        {weatherClass === "weather-snow" && snowflakes.map((flake) => (
          <span
            className="snowflake"
            key={flake.id}
            style={{ left: flake.left, width: flake.size, height: flake.size, animationDuration: flake.animationDuration, animationDelay: flake.animationDelay }}
          />
        ))}
        <span className="cloud cloud-one" />
        <span className="cloud cloud-two" />
        <span className="cloud cloud-three" />
        <span className="fog fog-one" />
        <span className="fog fog-two" />
        <span className="lightning" />
      </div>

      <header className="app-header">
        <h1>Weather App</h1>
        <button
          className="theme-toggle"
          type="button"
          aria-label={`Switch to ${darkTheme ? "light" : "dark"} theme`}
          aria-pressed={darkTheme}
          onClick={handleThemeChange}
        >
          {darkTheme ? "Light theme" : "Dark theme"}
        </button>
      </header>

      <select
        className="city-select"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      >
        <option value="Kathmandu">Kathmandu</option>
        <option value="Pokhara">Pokhara</option>
        <option value="Lalitpur">Lalitpur</option>
        <option value="Biratnagar">Biratnagar</option>
        <option value="Dharan">Dharan</option>
      </select>

      <div className="temperature-row">
        <h2>
          Temperature: {weatherData ? (unit === "C"
            ? weatherData.main.temp.toFixed(1)
            : (weatherData.main.temp * 9 / 5 + 32).toFixed(1)) : (loading ? "--" : "N/A")}°{unit}
        </h2>

        <button
          className="unit-toggle"
          type="button"
          aria-label={`Switch to ${unit === "C" ? "Fahrenheit" : "Celsius"}`}
          aria-pressed={unit === "F"}
          onClick={handleUnitChange}
        >
          °{unit === "C" ? "F" : "C"}
        </button>
      </div>

      {loading && <p className="weather-status">Loading weather...</p>}
      {error && <p className="weather-status" role="alert">{error}</p>}

      {weatherData && (
        <section className="weather-details" aria-label="Current weather details">
          <p className="weather-description">
            {weatherData.weather[0].description}
          </p>

          <dl className="weather-grid">
            <div className="weather-item">
              <dt>Feels like</dt>
              <dd>{unit === "C"
                ? weatherData.main.feels_like.toFixed(1)
                : (weatherData.main.feels_like * 9 / 5 + 32).toFixed(1)}°{unit}</dd>
            </div>

            <div className="weather-item">
              <dt>Humidity</dt>
              <dd>{weatherData.main.humidity}%</dd>
            </div>

            <div className="weather-item">
              <dt>Wind speed</dt>
              <dd>{weatherData.wind.speed} m/s</dd>
            </div>

            <div className="weather-item">
              <dt>Pressure</dt>
              <dd>{weatherData.main.pressure} hPa</dd>
            </div>

            <div className="weather-item">
              <dt>Cloud cover</dt>
              <dd>{weatherData.clouds.all}%</dd>
            </div>
          </dl>
        </section>
      )}
    </div>
  );
}

export default Home;