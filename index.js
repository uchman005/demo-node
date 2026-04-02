import express from "express"; // module js
import MongoConnect from "./models/index.js";
import authRouter from "./router/auth.js";
// const express = require("express");//commonjs
const app = express();
MongoConnect();
app.use(express.json()); //helps express to parse and send json
app.use(express.urlencoded({ extended: true })); //Helps express to recieve request body
const checkAuth = (req, res, next) => {
  if (req.method === "GET") {
    next();
  }
  console.log(req.method);
  res.redirect("/");
};
app.get("/", (req, res) => {
  // const {username} = req.params;
  //a db query searching for the username
  //if found send the user details
  //if not found send 404
  //if unexpected error send 500

  res.send("Hello world");
});
app.use("/auth", authRouter)
app.get("/names/jb", checkAuth, (req, res) => {
  res.send("Hi jb");
});
app.get("/names/:name/:age", checkAuth, (req, res) => {
  console.log(req.params);

  const { name, age } = req.params;
  console.log(name, age);
  res.send(`Hello ${name} your are ${age} years old`);
});
app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
