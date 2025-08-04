function handleWeatherCall(position){
  // console.log("API Call made for location: " + location);

  // API Variables
  // const lat = position.coords.latitude;
  // const lon = position.coords.longitude;


  const lat = 55.8617;
  const lon = 4.2583;

  const api_url= `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=uv_index_max,sunrise,sunset,daylight_duration,temperature_2m_max,temperature_2m_min,precipitation_probability_max&current=temperature_2m,is_day,weather_code`;

  // API Call
  getAPI(api_url)
    .then(data => {
      console.log(data);
    });
}

// API function
async function getAPI(apiURL){
  let response = await fetch (apiURL)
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

// function init(){
//   console.log("init called...");
//   navigator.geolocation.watchPosition(handleWeatherCall, error, options);
// }
//
// // Runs init
// document.addEventListener('DOMContentLoaded', init);
handleWeatherCall();
