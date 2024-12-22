const express = require("express");
const cors = require("cors");
// const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
require("dotenv").config();

// Initialize the app and define the port
const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
// run().catch(console.dir);
// run().catch(console.dir);
// Root route
app.get("/", (req, res) => {
  res.send("Welcome to the product recomodation   API!");
});

// Start the Express server
app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
