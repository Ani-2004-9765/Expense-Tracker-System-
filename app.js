const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");

const authRoutes = require("./routes/authRoutes");
const expenseRoutes = require("./routes/expenseRoutes");

const app = express();

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use(
  session({
    secret: "expenseTracker",
    resave: false,
    saveUninitialized: false,
  })
);

mongoose.connect("mongodb://localhost:27017/expense")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use("/", authRoutes);
app.use("/", expenseRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});