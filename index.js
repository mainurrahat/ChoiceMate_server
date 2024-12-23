const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { MongoClient, ServerApiVersion } = require("mongodb");
const { ObjectId } = require("mongodb");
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
    const RecommendationCollection = database.collection("recommendations");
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
    // Route to get the most recent queries
    app.get("/my-query", async (req, res) => {
      try {
        const recentQueries = await Query.find()
          .sort({ createdAt: -1 }) // Sort by creation date in descending order
          .limit(6); // Limit to 6 most recent queries
        res.json(recentQueries);
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
    });

    // Additional collections
    // const RecommendationCollection = database.collection("recommendations");

    // Get specific query details
    app.get("/my-query/:id", async (req, res) => {
      const id = req.params.id;
      try {
        const query = await MyQueryCollection.findOne({
          _id: new ObjectId(id),
        });
        res.send(query);
      } catch (error) {
        console.error("Error retrieving query details:", error);
        res.status(500).send("Error retrieving query details.");
      }
    });

    // Get recommendations for a specific query
    app.get("/my-query/:Id", async (req, res) => {
      const queryId = req.params.queryId;
      try {
        const recommendations = await RecommendationCollection.find({
          queryId,
        }).toArray();
        res.send(recommendations);
      } catch (error) {
        console.error("Error retrieving recommendations:", error);
        res.status(500).send("Error retrieving recommendations.");
      }
    });

    // Add a recommendation
    app.post("/my-query", async (req, res) => {
      const recommendation = req.body;
      try {
        const result = await RecommendationCollection.insertOne(recommendation);

        // Increment the recommendation count
        await MyQueryCollection.updateOne(
          { _id: new ObjectId(recommendation.queryId) },
          { $inc: { recommendationCount: 1 } }
        );

        res.send(result);
      } catch (error) {
        console.error("Error creating recommendation:", error);
        res.status(500).send("Error creating recommendation.");
      }
    });
    // Get query details by ID
    app.get("/my-query/:id", async (req, res) => {
      const id = req.params.id;
      const query = await MyQueryCollection.findOne({ _id: new ObjectId(id) });
      res.send(query);
    });

    // Get recommendations for a specific query
    app.get("/recommendations/:queryId", async (req, res) => {
      const queryId = req.params.queryId;
      const recommendations = await RecommendationCollection.find({
        queryId,
      }).toArray();
      res.send(recommendations);
    });

    // Add a recommendation
    app.post("/recommendations", async (req, res) => {
      const recommendation = req.body;
      const result = await RecommendationCollection.insertOne(recommendation);

      // Increment recommendation count for the related query
      await RecommendationCollection.updateOne(
        { _id: new ObjectId(recommendation.queryId) },
        { $inc: { recommendationCount: 1 } }
      );

      res.send(result);
    });

    // Get recommendations by user email
    app.get("/my-recommendations", async (req, res) => {
      const email = req.query.email;
      const recommendations = await recommendationsCollection
        .find({ recommenderEmail: email })
        .toArray();
      res.send(recommendations);
    });

    // Delete a recommendation
    app.delete("/recommendations/:id", async (req, res) => {
      const id = req.params.id;
      const recommendation = await RecommendationCollection.findOne({
        _id: new ObjectId(id),
      });

      if (recommendation) {
        await MyQueryCollection.updateOne(
          { _id: new ObjectId(recommendation.queryId) },
          { $inc: { recommendationCount: -1 } }
        );
        const result = await RecommendationCollection.deleteOne({
          _id: new ObjectId(id),
        });
        res.send(result);
      } else {
        res.status(404).send({ message: "Recommendation not found" });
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
