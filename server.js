const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Hello Class");
});

app.get("/students", (req, res) => {
  const students = ["Stacey", "Tyler", "Miguel"];
  res.send(students);
});

app.listen(5000, () => {
  console.log("server is running");
});
