const axios = require("axios");

axios
  .get("https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY")
  .then((response) => {
    console.log("Titre :", response.data.title);
    console.log("Description :", response.data.explanation);
  })
  .catch((error) => {
    console.error(error);
  });
