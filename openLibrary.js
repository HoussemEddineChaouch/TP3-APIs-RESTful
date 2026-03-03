const axios = require("axios");

axios.get("https://openlibrary.org/search.json?q=javascript")
  .then(response => {
    console.log("Titre :", response.data.docs[0].title);
  })
  .catch(error => {
    console.error(error);
  });