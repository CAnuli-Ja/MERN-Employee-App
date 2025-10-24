import express from "express";

//connect to db
import db from "../db/connection.js";

//convert id from string to ObjectId for the _id.
import { ObjectId } from "mongodb";

//create a router object
const router = express.Router(); //takes complete control of the routes with path starting with /record

//get list of all records`
router.get("/", async (req, res) => {
  try {
    let collection = db.collection("records");
    let results = await collection.find({}).toArray();
    res.send(results).status(200);
  } catch (error) {
    console.error("Error fetching records:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
}); //end of get list of all records

//get a single record by id
router.get("/:id", async (req, res) => {
  try {
    let collection = db.collection("records");
    let query = { _id: new ObjectId(req.params.id) };
    let result = await collection.findOne(query);
    if (result) {
      res.send(result).status(200);
    } else {
      res.send("Record not found").status(404);
    }
  } catch (error) {
    console.error("Error fetching record by ID:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
}); //end of get a single record by id

//add a new record
router.post("/", async (req, res) => {
  try {
    let collection = db.collection("records");
    let newDocument = {
      name: req.body.name,
      position: req.body.position,
      level: req.body.level,
    };
    let result = await collection.insertOne(newDocument);
    res.send(result).status(204);
  } catch (error) {
    console.error("Error adding a new record:", error);
    res.send("Error adding a new record").status(500);
  }
}); //end of add a new record

//update a record by id
router.patch("/:id", async (req, res) => {
  try {
    let collection = db.collection("records");
    const query = { _id: new ObjectId(req.params.id) };
    const updates = {
      $set: {
        name: req.body.name,
        position: req.body.position,
        level: req.body.level,
      },
    };
    const result = await collection.updateOne(query, updates);
    if (result.modifiedCount > 0) {
      res.send("Record updated successfully").status(200);
    } else {
      res.send("Record not found or no changes made").status(404);
    }
  } catch (error) {
    console.error("Error updating a record by ID:", error);
    res.send("Error updating a record by ID").status(500);
  }
}); //end of update a record by id

//delete a record by id
router.delete("/:id", async (req, res) => {
  try {
    let collection = db.collection("records");
    const query = { _id: new ObjectId(req.params.id) };
    const result = await collection.deleteOne(query);
    if (result.deletedCount > 0) {
      res.send("Record deleted successfully").status(200);
    } else {
      res.send("Record not found").status(404);
    }
  } catch (error) {
    console.error("Error deleting a record by ID:", error);
    res.send("Error deleting a record by ID").status(500);
  }
}); //end of delete a record by id

export default router; //to be imported in server.js
