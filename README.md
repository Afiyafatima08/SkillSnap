# 🚀 SkillSnap – Adaptive Learning Recommendation Platform

SkillSnap is a web-based adaptive learning platform designed for students.

It simulates an AI-powered academic assistant that analyzes student learning intent, confidence level, and preferences to generate a structured and personalized learning plan.

This project was built as a lightweight, explainable ML prototype suitable for demonstration and academic evaluation.

---

# 🟢 1. Welcome & Onboarding

**Collects:**

* Student name
* Age
* Primary learning goal

**Functionality:**

* Stores user info locally for personalization

---

# 🟢 2. Structured Learning Assessment

Students can:

* Select **Subject** (Mathematics / Science / English)
* Select **Topic** (Dynamic dropdown based on subject)
* Choose **Learning Style** (Videos / Reading / Practice)
* Enter **Confidence Level** (1–10)
* Choose **Learning Goal** (Board Exam / Concept Mastery / Certification)

---

# 🟢 3. Adaptive Recommendation Engine

SkillSnap uses a **rule-based scoring model** to:

* Evaluate confidence level
* Detect intent from learning goal
* Apply subject complexity weight
* Adjust based on learning style

### The system then:

* Classifies priority (High / Medium / Low)
* Assigns estimated duration (6 / 4 / 3 weeks)
* Generates a structured learning plan
* Returns specific resources (YouTube videos, books, or quizzes)

---

# 🟢 4. Learning Plan Generation

Based on user preference:

* If **Videos** → Only video links are shown
* If **Reading** → Only books are shown
* If **Practice** → Only quizzes are shown

Each learning plan includes:

* Plan Title
* Priority Level
* Estimated Duration
* Study Format
* Recommended Resources

---

# 🟢 5. Feedback & Adaptive Adjustment

After completing a learning plan, students can:

* Enter updated confidence level
* Rate material (1–5)
* Choose to try alternative learning format

### System:

* Updates session in database
* Calculates improvement percentage
* Suggests alternative format if requested

---

# 🟢 6. Progress Tracking

Home page displays:

* Subject
* Topic
* Initial Confidence %
* Updated Confidence %
* Improvement %

---

# 🟢 7. Session Logging & Analytics

All sessions are stored in MongoDB including:

* Username
* Subject
* Topic
* Learning style
* Confidence before
* Confidence after
* Rating
* Feedback
* Timestamp

---

# 🧠 Machine Learning Approach

SkillSnap uses a lightweight **rule-based scoring model**.

It:

* Converts student inputs into weighted features
* Calculates a total score
* Applies threshold-based classification
* Maps classification to structured recommendations

---

# 🛠️ Tech Stack

## Frontend

* React
* React Router
* Inline Styling (Custom UI)
* Fetch API

## Backend

* Node.js
* Express
* MongoDB Atlas
* Mongoose

---

# 📁 Project Structure

```
skillsnap/
│
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Welcome.js
│   │   │   ├── Home.js
│   │   │   └── Admin.js
│   │   │
│   │   ├── App.js
│   │   └── index.js
│   │
│   └── package.json
│
├── server/
│   ├── server.js
│   ├── models/
│   └── package.json
│
└── .env
```

---

# ⚙️ How to Run the Project

## 1️⃣ Clone the Repository

```
git clone <your-repo-link>
cd skillsnap
```

---

## 2️⃣ Setup Backend

Go to server folder:

```
cd server
npm install
```

Create a `.env` file inside server folder:

```
MONGO_URI=your_mongodb_connection_string
```

Start backend:

```
node server.js
```

Server runs on:

```
http://localhost:5000
```

---

## 3️⃣ Setup Frontend

Open new terminal:

```
cd client
npm install
npm start
```

Frontend runs on:

```
http://localhost:3000
```

---

# 📌 API Endpoints

### POST `/api/assessment`

Generates personalized learning plan.

### POST `/api/feedback`

Updates session with feedback data.

### GET `/api/admin`

---

# ✅ Current Status

✔ Full workflow functional
✔ Backend connected to MongoDB
✔ Recommendation engine working
✔ Feedback handling implemented
✔ Admin analytics available
✔ UI structured and consistent

---

# 🚧 Future Improvements

* Replace rule-based engine with trained ML model
* Add authentication system
* Add progress charts
* Add user-specific dashboards
* Add collaborative filtering
* Deploy to cloud (Render / Vercel)
