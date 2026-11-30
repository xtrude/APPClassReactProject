const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");
const signupRoute = require("./routes/signup");
const loginRoute = require("./routes/login");
const registrationRoutes = require("./routes/registrations");
 
const app = express();
 
// Middleware: allow frontend requests and parse JSON bodies
app.use(cors());
app.use(express.json());
 
// Register the signup route
app.use("/signup", signupRoute);
app.use("/login", loginRoute);
app.use("/registrations", registrationRoutes);

const client = new MongoClient("mongodb://127.0.0.1:27017");
 
async function start() {
  await client.connect();
  const db = client.db("class_demo");

  app.locals.db = db;
  app.locals.users = db.collection("users");
  app.locals.registrations = db.collection("registrations");

  app.listen(3000, () => {
    console.log("Server running on port 3000");
  });
}
 
start().catch(console.error);
