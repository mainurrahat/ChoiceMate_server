const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { MongoClient, ServerApiVersion } = require("mongodb");

// Initialize the app and define the port
const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.b8zct.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // Connect the client to the server
    await client.connect();

    console.log("Successfully connected to MongoDB!");

    // Access database and collections
    const database = client.db("Product_Recommendations");
    const MyQueryCollection = database.collection("my-query");

    // Get all my-query
    app.get("/my-query", async (req, res) => {
      try {
        const cursor = MyQueryCollection.find();
        const result = await cursor.toArray();
        res.send(result);
      } catch (error) {
        console.error("Error retrieving my-query items:", error);
        res.status(500).send("Error retrieving my-query items.");
      }
    });

    // Add a new my-query item
    app.post("/my-query", async (req, res) => {
      const newItem = req.body;
      try {
        const result = await MyQueryCollection.insertOne(newItem);
        res.send(result);
      } catch (error) {
        console.error("Error creating my-query item:", error);
        res.status(500).send("Error creating my-query item.");
      }
    });
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
}

run();

// Root route
app.get("/", (req, res) => {
  res.send("Welcome to the product recommendation API!");
});

// Start the Express server
app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
