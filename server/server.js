const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

/* -----------------------------
   SCHEMAS
------------------------------*/

const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
  username: String,
  password: String
});

const sessionSchema = new mongoose.Schema({
  username: String,
  subject: String,
  topic: String,
  learningStyle: String,
  confidenceBefore: Number,
  goal: String,
  recommendation: Object,
  confidenceAfter: Number,
  feedback: String,
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model("User", userSchema);
const Session = mongoose.model("Session", sessionSchema);

/* -----------------------------
   AUTH
------------------------------*/

app.post("/api/auth", async (req, res) => {
  const { name, age, username, password } = req.body;

  let user = await User.findOne({ username });

  if (user) {
    if (user.password === password) {
      return res.json({ message: "Login successful" });
    } else {
      return res.status(400).json({ message: "Wrong password" });
    }
  }

  user = new User({ name, age, username, password });
  await user.save();

  res.json({ message: "Account created" });
});

/* -----------------------------
   RESOURCE LIBRARY (REAL LINKS)
------------------------------*/

const resourceLibrary = {

  Mathematics: {
    algebra: {
      Videos: [
        { title: "Algebra Basics – Khan Academy", link: "https://www.youtube.com/watch?v=9eS3hUqVxE8" }
      ],
      Books: [
        { title: "NCERT Algebra Chapter", link: "https://ncert.nic.in/textbook.php" }
      ]
    },

    "quadratic equations": {
      Videos: [
        { title: "Quadratic Equations – Math Antics", link: "https://www.youtube.com/watch?v=IlNAJl36-10" },
        { title: "Solving Quadratics – Khan Academy", link: "https://www.youtube.com/watch?v=VOXYMRcWbA4" }
      ],
      Books: [
        { title: "NCERT Quadratic Equations Chapter", link: "https://ncert.nic.in/textbook.php" }
      ]
    },

    trigonometry: {
      Videos: [
        { title: "Trigonometry Introduction – Khan Academy", link: "https://www.youtube.com/watch?v=6iQbH-MVn2E" }
      ],
      Books: [
        { title: "NCERT Trigonometry Chapter", link: "https://ncert.nic.in/textbook.php" }
      ]
    },

    "linear equations": {
      Videos: [
        { title: "Linear Equations – CBSE Guide", link: "https://www.youtube.com/watch?v=VJH4yMZ2z7E" }
      ],
      Books: [
        { title: "NCERT Linear Equations Chapter", link: "https://ncert.nic.in/textbook.php" }
      ]
    }
  },

  Science: {
    motion: {
      Videos: [
        { title: "Motion – Physics Basics", link: "https://www.youtube.com/watch?v=Q4xZx9Dk0uQ" }
      ],
      Books: [
        { title: "NCERT Motion Chapter", link: "https://ncert.nic.in/textbook.php" }
      ]
    },

    "chemical reaction": {
      Videos: [
        { title: "Chemical Reactions Explained", link: "https://www.youtube.com/watch?v=Y7KfZs6pSog" }
      ],
      Books: [
        { title: "NCERT Chemical Reactions Chapter", link: "https://ncert.nic.in/textbook.php?jesc1=1-13" }
      ]
    },

    "biology cell structure": {
      Videos: [
        { title: "Cell Structure – Biology Visual Guide", link: "https://www.youtube.com/watch?v=URUJD5NEXC8" }
      ],
      Books: [
        { title: "NCERT Cell Structure Chapter", link: "https://ncert.nic.in/textbook.php" }
      ]
    }
  },

  English: {
    grammar: {
      Videos: [
        { title: "English Grammar Full Course", link: "https://www.youtube.com/watch?v=8G7R6Pq6NPU" }
      ],
      Books: [
        { title: "NCERT Grammar Guide", link: "https://ncert.nic.in/textbook.php" }
      ]
    },

    "writing skills": {
      Videos: [
        { title: "Writing Skills for Exams", link: "https://www.youtube.com/watch?v=Gv1n3kXn3qU" }
      ],
      Books: [
        { title: "CBSE Writing Skills Handbook", link: "https://ncert.nic.in/textbook.php" }
      ]
    }
  }
};

/* -----------------------------
   RECOMMENDATION ENGINE
------------------------------*/
app.post("/api/assessment", async (req, res) => {

  const {
    username,
    subject,
    topic,
    learningStyle,
    confidenceBefore,
    goal
  } = req.body;

  let score = Number(confidenceBefore || 0) * 5;

  if (goal === "Board Exam Preparation") score += 20;
  if (goal === "Certification Preparation") score += 25;
  if (goal === "Concept Mastery") score += 15;

  if (learningStyle === "Practice") score += 10;
  if (learningStyle === "Videos") score += 5;

  if (subject === "Mathematics") score += 10;
  if (subject === "Science") score += 8;
  if (subject === "English") score += 5;

  let priority =
    score >= 60 ? "High"
    : score >= 40 ? "Medium"
    : "Low";

  let duration =
    priority === "High" ? "6 Weeks"
    : priority === "Medium" ? "4 Weeks"
    : "3 Weeks";

  const topicKey = topic.toLowerCase();

  let videos = [];
  let books = [];
  let quizzes = [];

  if (learningStyle === "Videos") {
    videos = resourceLibrary[subject]?.[topicKey]?.Videos || [];
  }
  else if (learningStyle === "Reading") {
    books = resourceLibrary[subject]?.[topicKey]?.Books || [];
  }
  else if (learningStyle === "Practice") {
    quizzes = [
      { title: "Concept Check Quiz", link: "#" },
      { title: "Application Practice Test", link: "#" },
      { title: "Mock Exam Simulation", link: "#" }
    ];
  }

  const recommendation = {
    title: `${subject} - ${topic} Structured Learning Plan`,
    priority,
    estimatedDuration: duration,
    studyFormat: learningStyle,
    message: "This personalized pathway is generated based on your confidence level and learning goal.",
    videos,
    books,
    quizzes
  };

  // ✅ CREATE SESSION OBJECT PROPERLY
  const session = new Session({
    username,
    subject,
    topic,
    learningStyle,
    confidenceBefore,
    goal,
    recommendation
  });

  await session.save();

  res.json({ recommendation });

});
/* -----------------------------
   FEEDBACK
------------------------------*/

app.post("/api/feedback", async (req, res) => {

  const {
    username,
    topic,
    confidenceAfter,
    rating,
    tryAnotherFormat,
    subject,
    learningStyle
  } = req.body;

  // Update latest session
  const session = await Session.findOneAndUpdate(
    { username, topic },
    {
      confidenceAfter,
      rating,
      tryAnotherFormat
    },
    { sort: { createdAt: -1 }, new: true }
  );

  let alternativeResources = [];

  if (tryAnotherFormat) {

    const topicKey = topic.toLowerCase();

    if (learningStyle === "Videos") {
      alternativeResources =
        resourceLibrary[subject]?.[topicKey]?.Books || [];
    }
    else if (learningStyle === "Reading") {
      alternativeResources =
        resourceLibrary[subject]?.[topicKey]?.Videos || [];
    }
    else if (learningStyle === "Practice") {
      alternativeResources =
        resourceLibrary[subject]?.[topicKey]?.Videos || [];
    }
  }

  res.json({
    message: "Feedback saved",
    alternativeResources
  });
});

/* -----------------------------
   ADMIN
------------------------------*/

app.get("/api/admin", async (req, res) => {
  const sessions = await Session.find();
  res.json(sessions);
});

const PORT = 5000;
app.listen(PORT, () => console.log("Server running on port 5000"));