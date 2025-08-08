function handleWeatherCall(position){

  // API Variables
  // const lat = position.coords.latitude;
  // const lon = position.coords.longitude;

  const lat = 55.8617;
  const lon = 4.2583;

  console.log(`API Call made for lat: ${lat}, lon: ${lon}`);

  const api_url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=uv_index_max,sunrise,sunset,daylight_duration,temperature_2m_max,temperature_2m_min,precipitation_probability_max&current_weather=true`;

  // API Call
  getAPI(api_url)
    .then(data => {
      if(data){
        console.log("API Data received.");
      } else {
        console.log("API Data NOT received.");
      }

      displayCurrentWeather(data);
      displayForecast(data);
    });
}

const weatherCodeMap = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Drizzle: Light",
  53: "Drizzle: Moderate",
  55: "Drizzle: Dense",
  56: "Light freezing Drizzle",
  57: "Dense freezing Drizzle",
  61: "Rain: Slight",
  63: "Rain: Moderate",
  65: "Rain: Heavy",
  66: "Freezing Rain: Light",
  67: "Freezing Rain: Heavy",
  71: "Snowfall: Slight",
  73: "Snowfall: Moderate",
  75: "Snowfall: Heavy",
  77: "Snow grains",
  80: "Slight rain showers",
  81: "Moderate rain showers",
  82: "Violent rain showers",
  85: "Slight snow showers",
  86: "Heavy snow showers",
  95: "Slight or moderate thunderstorm",
  96: "Thunderstorm with slight hail",
  99: "Thunderstorm with heavy hail"
};

function getWeatherDescription(code) {
  return weatherCodeMap[code] || "Unknown weather code";
}

// Daylight duration calculation
function daylightCalc(time){
  time = time / 3600;
  let hours = Math.floor(time);
  let minutes = Math.round((time - hours) * 60);
  return `Daylight for ${hours} hours ${minutes} minutes`;
}

// Current Weather
function displayCurrentWeather(data){
  const current = data.current_weather;

  if (!current) {
    console.error("No current_weather found in API response:", data);
    return;
  }

  const code = current.weathercode; // fixed from current_weather.weathercode to current.weathercode

  // Display current weather data
  document.getElementById("dateTime").innerText = (current.time).split("T")[1];
  document.getElementById("CurrentTemp").innerText = "Currently " + current.temperature + "°C";
  document.getElementById("weatherCode").innerText = getWeatherDescription(code);

  console.log("Current weather:", current);
}

// Daily forecast
function displayForecast(data){
  const daily = data.daily;

  if (!daily) {
    console.error("No daily data found in API response:", data);
    return;
  }
  const daylightDuration = daylightCalc(daily.daylight_duration[0]);

  console.log(daily);

  const sunrise = daily.sunrise[0];
  const sunset = daily.sunset[0];

  // daily values are arrays, usually one value per day, so pick first element [0]
  document.getElementById("MaxUV").innerText = "UV High of " +  Math.round(daily.uv_index_max[0]);
  document.getElementById("Sunrise").innerText = "Sunrise at " + sunrise.split("T")[1];
  document.getElementById("Sunset").innerText = "Sunset at " + sunset.split("T")[1];;
  document.getElementById("Daylight").innerText = daylightDuration;
  document.getElementById("RainChance").innerText = daily.precipitation_probability_max[0] + "% chance of precipitation today";
  document.getElementById("MinTemp").innerText = daily.temperature_2m_min[0] + "°C";
  document.getElementById("MaxTemp").innerText = daily.temperature_2m_max[0] + "°C";

  console.log("Daily... : ", daily);
}

// API function
async function getAPI(apiURL){
  let response = await fetch(apiURL);
  if(!response.ok){
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return await response.json();
}

// If error with API Call
function error() {
  alert("Error location, position unavailable...");
}

// Options for navigator
const options = {
  enableHighAccuracy: true,
  maximumAge: 30000,
  timeout: 27000,
};

function init(){
  console.log("init called...");
  navigator.geolocation.watchPosition(handleWeatherCall, error, options);
}

// Runs init
// document.addEventListener('DOMContentLoaded', init);
handleWeatherCall();
