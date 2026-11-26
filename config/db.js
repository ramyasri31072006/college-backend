const { MongoClient } = require("mongodb"); //creates MongoDB client

const client = new MongoClient(
    process.env.MONGODB_URI //retrives connection string
);

let db;

async function connectDB(){
    await client.connect(); // establishes database connection

    db = client .db("college"); //sekects the database
    console.log("MongoDB connected");
}

function getDB(){ //provides database access to other files
    if(!db){
        throw new Error("Database not connected");
    }
    return db;
}

module.exports = {connectDB, getDB};//exports functions