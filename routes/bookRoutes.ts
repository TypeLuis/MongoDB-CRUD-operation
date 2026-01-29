import express from "express";
import db from "../database/conn.js";
import { ObjectId } from "mongodb";

const router = express.Router()
let collection = db.collection('books')

router

    .route('/')

    // Create
    .post( async (req,res,next) => {
        // Specify Collection

        // Perform action - insertOne -> creates one
        let result = await collection.insertOne(req.body)    

        // Return Results
        res.json(result)
    })


// Read
.get(async (_req,res,next) => {
    // Specify Collection
    // let collection = db.collection('books')

    // Perform action - insertOne -> creates one
    // .sort, sorts the name value by accending order, -1 is decending
    let result = await collection.find({}).sort("name", 1).toArray()    

    // Return Results
    res.send(result)
})



router
.route('/:id')

    // Update
    .put(async (req,res,next) => {

        // Create Filterable Object
        let filter = {
            _id : new ObjectId(req.params.id)
        }

        // create update obkect
        let update = {
            $set: req.body
        }

        let result = await collection.updateOne(filter, update) 

        return res.json(result)
    })

// Delete

    .delete(async (req,res,next) => {
        let filter = {
            _id : new ObjectId(req.params.id)
        }
        let result = await collection.deleteOne(filter)

        res.json(result)
    })

// Show One 

    .get(async (req,res,next) => {
        let filter = {
            _id : new ObjectId(req.params.id)
        }
        let result = await collection.find(filter).toArray()    

        res.json(result)
    })

export default router