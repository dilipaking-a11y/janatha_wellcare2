const express = require("express");
const fs = require("fs");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const USERS_FILE = "./backend/users.json";
const ASSIGN_FILE = "./backend/assignments.json";

// REGISTER
app.post("/register", (req, res) => {
  const users = JSON.parse(fs.readFileSync(USERS_FILE));
  users.push(req.body);
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
  res.send({ message: "Registered successfully" });
});

// LOGIN
app.post("/login", (req, res) => {
  const users = JSON.parse(fs.readFileSync(USERS_FILE));
  const found = users.find(
    u => u.username === req.body.username && u.password === req.body.password
  );
  found ? res.send({ success: true }) : res.send({ success: false });
});

// SAVE HEALTH DATA
app.post("/health", (req, res) => {
  const users = JSON.parse(fs.readFileSync(USERS_FILE));
  const user = users.find(u => u.username === req.body.username);
  Object.assign(user, req.body);
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
  res.send({ message: "Health data saved" });
});

// GET USERS (FOR SPECIALIST)
app.get("/users", (req, res) => {
  res.send(JSON.parse(fs.readFileSync(USERS_FILE)));
});

// SAVE CARE PLAN
app.post("/careplan", (req, res) => {
  const plans = JSON.parse(fs.readFileSync(ASSIGN_FILE));
  plans.push(req.body);
  fs.writeFileSync(ASSIGN_FILE, JSON.stringify(plans, null, 2));
  res.send({ message: "Care plan saved" });
});

// GET CARE PLAN FOR USER
app.get("/careplan/:username", (req, res) => {
  const plans = JSON.parse(fs.readFileSync(ASSIGN_FILE));
  res.send(plans.filter(p => p.username === req.params.username));
});

app.listen(3000, () =>
  console.log("Janatha WellCare Backend running on http://localhost:3000")
);
function goSpecialist() {
  window.location = "specialist.html";
}

function goCarePlan() {
  window.location = "careplan.html";
}