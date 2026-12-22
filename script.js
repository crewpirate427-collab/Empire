
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const statusText = document.getElementById("status");

function weatherDescription(code) {
  if (code === 0) return "Clear sky ☀️";
  if ([1, 2, 3].includes(code)) return "Partly cloudy ☁️";
  if ([45, 48].includes(code)) return "Foggy 🌫️";
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code))
    return "Rainy 🌧️";
  if ([71, 73, 75, 77, 85, 86].includes(code))
    return "Snowy ❄️";
  if ([95, 96, 99].includes(code)) return "Thunderstorm ⛈️";
  return "Weather conditions";
}

async function getWeather(city) {
  try {
    statusText.textContent = "Loading weather...";

    const geoURL =
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

    const geoResponse = await fetch(geoURL);
    if (!geoResponse.ok) throw new Error("Location search failed");

    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error("City not found. Try another city.");
    }

    const place = geoData.results[0];

    const url = new URL("https://api.open-meteo.com/v1/forecast");

    url.search = new URLSearchParams({
      latitude: place.latitude,
      longitude: place.longitude,
      current: "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m",
      daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
      forecast_days: "7",
      timezone: "auto"
    });

    const response = await fetch(url);
    if (!response.ok) throw new Error("Weather service unavailable");

    const data = await response.json();
    const current = data.current;

    document.getElementById("city").textContent =
      `${place.name}, ${place.country}`;

    document.getElementById("temperature").textContent =
      `${Math.round(current.temperature_2m)}°C`;

    document.getElementById("condition").textContent =
      weatherDescription(current.weather_code);

    document.getElementById("humidity").textContent =
      current.relative_humidity_2m;

    document.getElementById("wind").textContent =
      current.wind_speed_10m;

    document.getElementById("rain").textContent =
      data.daily.precipitation_probability_max[0] ?? "N/A";

    const forecast = document.getElementById("forecast");
    forecast.innerHTML = "";

    data.daily.time.forEach((date, index) => {
      const card = document.createElement("div");
      card.className = "day";

      const day = new Date(date + "T12:00:00")
        .toLocaleDateString("en-US", { weekday: "short" });

      card.textContent =
        `${day} | ${weatherDescription(data.daily.weather_code[index])} | High ${Math.round(data.daily.temperature_2m_max[index])}° | Low ${Math.round(data.daily.temperature_2m_min[index])}° | Rain ${data.daily.precipitation_probability_max[index] ?? "N/A"}%`;

      forecast.appendChild(card);
    });

    statusText.textContent = "Weather updated successfully.";

  } catch (error) {
    statusText.textContent = error.message;
  }
}

searchBtn.addEventListener("click", () => {
  if (cityInput.value.trim()) getWeather(cityInput.value.trim());
});

cityInput.addEventListener("keydown", event => {
  if (event.key === "Enter") searchBtn.click();
});

getWeather("Kathmandu");