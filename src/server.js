const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.log(err));

// Create a simple Schema (Definition of your data)
const UserSchema = new mongoose.Schema({
  fullName: String,
  email: String
});
const UserModel = mongoose.model("users", UserSchema);

// Create a Route to save data
app.post("/register", async (req, res) => {
  const newUser = new UserModel(req.body);
  await newUser.save();
  res.json("User Saved!");
});

app.listen(5000, () => console.log("Server running on port 5000"));