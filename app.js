const API_KEY = "1aa3b3a2a30479c44d2b14e77bed9a07";

function getWeatherData(city, callback) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=fr`;

  fetch(url)
    .then((res) => res.json())
    .then((data) => callback(null, data))
    .catch((error) => callback(error, null));
}

getWeatherData("Sousse", function (error, data) {
  if (error) {
    console.error("Erreur :", error);
  } else {
    console.log("Description :", data.weather[0].description);
    console.log("Température :", data.main.temp, "°C");
    console.log("Humidité :", data.main.humidity, "%");
  }
});
