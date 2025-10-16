// index.js

/**
 * Required External Modules
 */
const express = require("express");  // Import the Express framework
const path = require("path");  // Helper for file paths
const axios = require("axios");  // To make HTTP requests
const bodyParser = require("body-parser");  // To parse incoming request bodies

/**
 * App Variables
 */
const app = express();  // Initialize Express
const port = process.env.PORT || "8000";  // Set the port number
const wiky = require('wiky');  // Import Wiky for processing wiki content

/**
 *  App Configuration
 */
app.set("views", path.join(__dirname, "views"));  // Set views directory
app.set("view engine", "pug");  // Use Pug as the view engine
app.use(express.static(path.join(__dirname, "public")));  // Serve static files from 'public' folder
app.use(bodyParser.urlencoded({ extended: true }));  // Parse URL-encoded bodies

/**
 * Routes Definitions
*/

// Home route
app.get("/", (req, res) => {
    res.render("index");  // Render the index.pug view
});

// About route
app.get("/about", (req, res) => {
  res.render("about", { title: "about" });  // Render the about.pug view
});

// Route to fetch public holidays
app.post("/holidays", async (req, res) => {
  try {
      const { country, year } = req.body;  // Get country and year from request body

      // Fetch public holidays from API
      const response = await axios.get(`https://date.nager.at/Api/v3/PublicHolidays/${year}/${country}`);
      const holidays = response.data;
   
      // Render holidays.pug with the fetched holidays
      res.render("holidays", { holidays, country });
  } catch (error) {
      console.error("Error fetching holidays:", error);
      res.status(500).json({ error: "Internal Server Error" });
  }
});

// Route to get information from Wikipedia
app.post("/wiki", async (req, res) => {
  try {
      const { holiday } = req.body;  // Get holiday name from request body
      const { date } = req.body;
      const { country } = req.body;

      // Fetch Wikipedia content
      // const response = await axios.get(`https://en.wikipedia.org/w/api.php?action=query&format=json&prop=revisions&titles=${holiday}&formatversion=2&rvprop=content&rvslots=*`);

      const response = await axios.get(`https://en.wikipedia.org/w/rest.php/v1/search/page?q=${holiday}`+`%20holiday`+`&limit=1`);

      const info = response.data;
      console.log(response.data);



      // Render wiki.pug with the fetched Wikipedia content
      res.render("wiki", { info, date, country });
  } catch (error) {
      console.error("Error fetching wiki:", error);
      res.status(500).json({ error: "Internal Server Error" });
  }
});

/**
 * Server Activation
 */
app.listen(port, () => {
    console.log(`Listening to requests on http://localhost:${port}`);  // Start the server and log the port
});
