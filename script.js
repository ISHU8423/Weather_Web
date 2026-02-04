const apiKey = "7d5e74e7b112e34001dc87b79a2fc7c3";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
  if (!city) {
    return;
  }

  try {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    if (response.status == 404) {
      document.querySelector(".error").style.display = "block";
      document.querySelector(".weather").style.display = "none";
    } else {
      const data = await response.json();

      // Update weather information
      document.querySelector(".city").innerHTML = data.name;
      document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
      
      // Fix: Correct humidity and wind values
      document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
      document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";
      
      // Add weather description
      const weatherDesc = document.querySelector(".weather-desc");
      if (weatherDesc) {
        weatherDesc.innerHTML = data.weather[0].description;
      }

      // Update weather icon based on conditions
      const condition = data.weather[0].main;
      switch (condition) {
        case "Clouds":
          weatherIcon.src = "img/clouds.png";
          break;
        case "Clear":
          weatherIcon.src = "img/clear.png";
          break;
        case "Rain":
          weatherIcon.src = "img/rain.png";
          break;
        case "Drizzle":
          weatherIcon.src = "img/drizzle.png";
          break;
        case "Mist":
        case "Fog":
        case "Haze":
          weatherIcon.src = "img/mist.png";
          break;
        case "Snow":
          weatherIcon.src = "img/snow.png";
          break;
        default:
          weatherIcon.src = "img/clear.png";
      }

      document.querySelector(".weather").style.display = "block";
      document.querySelector(".error").style.display = "none";
    }
  } catch (error) {
    console.error("Error fetching weather data:", error);
    document.querySelector(".error").style.display = "block";
    document.querySelector(".weather").style.display = "none";
  }
}

// Event listeners
searchBtn.addEventListener("click", () => {
  checkWeather(searchBox.value.trim());
});

searchBox.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    checkWeather(searchBox.value.trim());
  }
});

// Clear search input when focused
searchBox.addEventListener("focus", () => {
  searchBox.select();
});
