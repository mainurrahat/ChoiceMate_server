const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");

// Initialize the app and define the port
const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.b8zct.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // Connect to the database
    // await client.connect();
    console.log("Successfully connected to MongoDB!");

    const database = client.db("Product_Recommendations");
    const MyQueryCollection = database.collection("my-query");
    const RecommendationCollection = database.collection("recommendations");

    // Get all queries filtered by email
    app.get("/my-query", async (req, res) => {
      const email = req.query.email;
      let query = {};
      if (email) {
        query = { userEmail: email }; // Filter by user email
      }

      try {
        const cursor = MyQueryCollection.find(query);
        const result = await cursor.toArray();
        res.send(result);
      } catch (error) {
        console.error("Error retrieving my-query items:", error);
        res.status(500).send("Error retrieving my-query items.");
      }
    });

    // Add a new query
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

    // Add a recommendation
    app.post("/recommendations", async (req, res) => {
      const recommendation = req.body;
      try {
        const result = await RecommendationCollection.insertOne(recommendation);

        // Increment recommendation count in the related query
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

    // Get recommendations for a specific query
    app.get("/recommendations/:queryId", async (req, res) => {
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
    app.get("/recommendations-for-me", async (req, res) => {
      const email = req.query.email;
      if (!email) {
        return res.status(400).send({ message: "Email is required" });
      }
      try {
        const recommendations = await RecommendationCollection.find({
          userEmail: email,
        }).toArray();
        if (recommendations.length > 0) {
          res.json(recommendations);
        } else {
          res
            .status(404)
            .send({ message: "No recommendations found for this user" });
        }
      } catch (error) {
        console.error("Error fetching recommendations:", error);
        res.status(500).send({ message: "Error fetching recommendations" });
      }
    });
    // Fetch all recommendations for a user's queries
    app.get("/recommendations-for-me", async (req, res) => {
      const email = req.query.email;

      if (!email) {
        return res.status(400).send({ message: "Email is required" });
      }

      try {
        console.log("Fetching recommendations for email:", email);

        // Get all queries for the user
        const queries = await MyQueryCollection.find({
          userEmail: email,
        }).toArray();
        console.log("Queries found:", queries);

        if (queries.length === 0) {
          return res
            .status(404)
            .send({ message: "No queries found for this user" });
        }

        // Get all recommendations for those queries
        const recommendations = [];
        for (let query of queries) {
          const recs = await RecommendationCollection.find({
            queryId: query._id,
          }).toArray();
          console.log("Recommendations for query:", query._id, recs);
          recommendations.push(...recs);
        }

        if (recommendations.length > 0) {
          return res.json(recommendations);
        } else {
          return res
            .status(404)
            .send({ message: "No recommendations found for this user" });
        }
      } catch (error) {
        console.error("Error fetching recommendations for the user:", error);
        res.status(500).send({
          message: "Error fetching recommendations",
          error: error.message,
        });
      }
    });

    // Get all recommendations made by the logged-in user (My Recommendations)
    app.get("/my-recommendations", async (req, res) => {
      const email = req.query.email; // Correct variable
      if (!email) {
        return res.status(400).send({ message: "Email is required" });
      }

      try {
        // Use the correct variable 'email' in the query
        const recommendations = await RecommendationCollection.find({
          recommenderEmail: email, // Corrected this line
        }).toArray(); // If you're using MongoDB's native driver, use .toArray()

        if (recommendations.length > 0) {
          res.json(recommendations);
        } else {
          res
            .status(404)
            .send({ message: "No recommendations found for this user" });
        }
      } catch (error) {
        console.error("Error fetching recommendations for the user:", error); // Log detailed error
        res.status(500).send({
          message: "Error fetching recommendations",
          error: error.message,
        });
      }
    });
    // Update a recommendation
    // const { ObjectId } = require("mongodb");

    // Update a recommendation
    app.put("/recommendations/:id", async (req, res) => {
      const { id } = req.params;
      const updateData = req.body;

      // Remove _id from the updateData (to avoid MongoDB error)
      delete updateData._id;

      try {
        // Use the correct method for MongoDB's native driver: updateOne
        const updatedRecommendation = await RecommendationCollection.updateOne(
          { _id: new ObjectId(id) }, // Filter by the ID
          { $set: updateData } // Update the fields with the provided data
        );

        if (updatedRecommendation.matchedCount === 0) {
          return res.status(404).json({ error: "Recommendation not found" });
        }

        res
          .status(200)
          .json({ message: "Recommendation updated successfully" });
      } catch (err) {
        console.error("Error updating recommendation:", err);
        res.status(500).json({ error: "Server error" });
      }
    });

    app.get("/recommendations/:id", async (req, res) => {
      const { id } = req.params;

      try {
        console.log("Fetching Recommendation with ID:", id);

        const recommendation = await RecommendationCollection.findById(id);

        if (!recommendation) {
          console.log("No recommendation found for ID:", id);
          return res.status(404).json({ error: "Recommendation not found" });
        }

        res.status(200).json(recommendation);
      } catch (err) {
        console.error("Error fetching recommendation:", err);
        res.status(500).json({ error: "Server error" });
      }
    });

    // Delete a recommendation

    // Delete a recommendation
    app.delete("/recommendations/:id", async (req, res) => {
      const id = req.params.id;
      try {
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
      } catch (error) {
        console.error("Error deleting recommendation:", error);
        res.status(500).send("Error deleting recommendation.");
      }
    });
    // "my quary theke dlt korbo"
    app.delete("/my-query/:id", async (req, res) => {
      const { id } = req.params;

      try {
        const query = await MyQueryCollection.findOneAndDelete({
          _id: new ObjectId(id),
        });

        if (!query) {
          return res.status(404).json({ message: "Query not found" });
        }

        res.status(200).json({ message: "Query deleted successfully" });
      } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to delete query" });
      }
    });
    // its for update
    app.put("/my-query/:id", async (req, res) => {
      const { id } = req.params;
      let updatedQuery = req.body;

      // Remove _id from the updated query before updating
      delete updatedQuery._id;

      console.log("Updating query with ID:", id);
      console.log("Updated Query:", updatedQuery);

      try {
        const result = await MyQueryCollection.updateOne(
          { _id: new ObjectId(id) },
          {
            $set: updatedQuery,
          }
        );

        if (result.matchedCount === 0) {
          return res.status(404).json({ message: "Query not found" });
        }

        res.status(200).json({ message: "Query updated successfully" });
      } catch (err) {
        console.error("Error:", err);
        res
          .status(500)
          .json({ message: "Failed to update query", error: err.message });
      }
    });
    //  jwt er kaj
    // app.post("/jwt", async (req, res) => {
    //   const email = req.body;
    //   const token = jwt.sign(email, process.env.SECRET_TOKEN, {
    //     expiresIn: "1h",
    //   });

    //   res
    //     .cookie("token", token, {
    //       httpOnly: true,
    //       secure: process.env.NODE_ENV === "production",
    //       sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    //     })
    //     .send({ status: true });
    // });

    // app.post("/logout", async (req, res) => {
    //   res
    //     .clearCookie("token", {
    //       httpOnly: true,
    //       maxAge: 0,
    //       secure: process.env.NODE_ENV === "production",
    //       sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    //     })
    //     .send({ status: true });
    // });
    // 2nd
    // app.use(
    //   cors({
    //     origin: [
    //       "http://localhost:5173",
    //       "https://cerviane.firebaseapp.com",
    //       "https://cerviane.web.app",
    //     ],
    //     credentials: true,
    //   })
    // );

    // app.use(express.json());
    // app.use(cookieParser());

    // const verifyToken = (req, res, next) => {
    //   const token = req.cookies?.token;
    //   console.log(token);

    //   if (!token) {
    //     return res.status(401).send({ message: "Unauthorized access" });
    //   }

    //   jwt.verify(token, process.env.SECRET_TOKEN, (err, decoded) => {
    //     if (err) {
    //       return res.status(403).send({ message: "Forbidden access" });
    //     }
    //     req.user = decoded;
    //     next();
    //   });
    // };
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
}

run();

// Root route
app.get("/", (req, res) => {
  res.send("Welcome to the product recommendation API!");
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
