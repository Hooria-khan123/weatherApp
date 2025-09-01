const inputBox = document.getElementById("input-box");
const button = document.querySelector(".btn");
const temperature = document.querySelector(".temperature");
const description = document.querySelector(".description");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");
const weather_image = document.querySelector(".weather-image");

async function checkWeather(city) {
  const api_key = "f21af95fee3b1ac2630daaeda75c1c63";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`;

  const weather_data = await fetch(url).then((response) => response.json());

  if (weather_data.cod === "404") {
    alert("City not found!");
    return;
  }

  temperature.innerHTML = `${Math.round(weather_data.main.temp - 273)}°C`;
  humidity.innerHTML = `${weather_data.main.humidity}%`;
  description.innerHTML = `${weather_data.weather[0].description}`;
  windSpeed.innerHTML = `${weather_data.wind.speed}Km/H`;

  switch (weather_data.weather[0].main.toLowerCase()) {
    case "clouds":
      weather_image.src = "./assets/cloud.png";
      break;
    case "clear":
      weather_image.src = "./assets/clear.png";
      break;
    case "mist":
    case "fog":
    case "haze":
    case "smoke":
      weather_image.src = "./assets/mistimg.png";
      break;
    case "rain":
    case "drizzle":
      weather_image.src = "./assets/rain.webp";
      break;
    case "thunderstorm":
      weather_image.src = "./assets/OIP.webp";
      break;
    case "snow":
      weather_image.src = "./assets/snow.avif";
      break;
    default:
      weather_image.src = "./assets/clear.png";
  }
}

button.addEventListener("click", () => {
  const city = inputBox.value.trim();
  if (city !== "") {
    checkWeather(city);
  }
});

inputBox.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const city = inputBox.value.trim();
    if (city !== "") {
      checkWeather(city);
    }
  }
});
