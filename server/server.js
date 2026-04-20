const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());


mongoose
  .connect("mongodb+srv://20255042_db_user:bQpoDyGTcOj1ZXdJ@cluster0.vqshypg.mongodb.net//apptech?retryWrites=true&w=majority")
  .then(() => console.log("MongoDB Connected"))
  .catch(console.error);

const userSchema = new mongoose.Schema({
  studentName: String,
  course: String,
  rating: Number,
  comments: String,
});

const User = mongoose.model("registration", userSchema, "registration");


app.post("/feedback", async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.json({
      message: " User Feedback submitted successfully!",
      user,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));