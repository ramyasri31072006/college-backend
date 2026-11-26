require("dotenv").config();//Loads environment variables

const express = require("express");//Initializes application

const { connectDB } = require("./config/db");

const studentRoutes =
  require("./routes/studentRoutes");

const app = express();

app.use(express.json());//Parses JSON requests

// Register routes
app.use("/students", studentRoutes);//Registers middleware and routes

const PORT = process.env.PORT || 5000;

async function startServer() {
  await connectDB();//	Connects to database

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer().catch(error => {
  console.error("Startup failed:", error);
  process.exit(1);
});