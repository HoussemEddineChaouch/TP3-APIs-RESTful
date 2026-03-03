const axios = require("axios");

const API_KEY = "1aa3b3a2a30479c44d2b14e77bed9a07";

function getWeatherData(city) {
  axios
    .get("https://api.openweathermap.org/data/2.5/weather", {
      params: {
        q: city,
        appid: API_KEY,
        units: "metric",
        lang: "fr",
      },
    })
    .then((response) => {
      const data = response.data;
      console.log("Description :", data.weather[0].description);
      console.log("Température :", data.main.temp, "°C");
      console.log("Humidité :", data.main.humidity, "%");
    })
    .catch((error) => {
      console.error("Erreur :", error);
    });
}

getWeatherData("Sousse");
