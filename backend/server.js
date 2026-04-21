const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();
const bcrypt = require("bcrypt");

const app = express();

app.use(cors());
app.use(express.json());

// ----------------------
// DATABASE
// ----------------------
const db = new sqlite3.Database("./database.sqlite", (err) => {
  if (err) console.log("DB ERROR:", err);
  else console.log("SQLite connected");
});

// ----------------------
// TABLES
// ----------------------
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      fullname TEXT,
      username TEXT UNIQUE,
      email TEXT UNIQUE,
      password TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS finance (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER UNIQUE,
      income INTEGER DEFAULT 0,
      expense INTEGER DEFAULT 0
    )
  `);
});

// ----------------------
// ROOT
// ----------------------
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

// ----------------------
// REGISTER (FIXED ERROR HANDLING)
// ----------------------
app.post("/register", (req, res) => {
  const { fullname, username, email, password } = req.body;

  if (!fullname || !username || !email || !password) {
    return res.status(400).json({ error: "All fields required" });
  }

  const hashed = bcrypt.hashSync(password, 10);

  db.run(
    `INSERT INTO users (fullname, username, email, password)
     VALUES (?, ?, ?, ?)`,
    [fullname, username, email, hashed],
    function (err) {
      if (err) {
        console.log("SQL ERROR:", err.message);

        if (err.message.includes("username")) {
          return res.status(400).json({ error: "Username already exists" });
        }

        if (err.message.includes("email")) {
          return res.status(400).json({ error: "Email already exists" });
        }

        return res.status(400).json({ error: err.message });
      }

      const userId = this.lastID;

      db.run(
        `INSERT INTO finance (user_id, income, expense)
         VALUES (?, 0, 0)`,
        [userId]
      );

      res.json({
        message: "Registration successful",
        userId,
        username,
      });
    }
  );
});

// ----------------------
// LOGIN
// ----------------------
app.post("/login", (req, res) => {
  let { username, password } = req.body;

  // ✅ basic validation + trim fix
  if (!username || !password) {
    return res.status(400).json({ error: "Username and password required" });
  }

  username = username.trim();

  db.get(
    "SELECT * FROM users WHERE username = ?",
    [username],
    (err, user) => {
      // ❌ real DB error
      if (err) {
        console.error("DB ERROR:", err.message);
        return res.status(500).json({ error: "Database error" });
      }

      // ❌ user not found
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      // ✅ password check (safe)
      let ok = false;
      try {
        ok = bcrypt.compareSync(password, user.password);
      } catch (e) {
        console.error("BCRYPT ERROR:", e.message);
        return res.status(500).json({ error: "Authentication error" });
      }

      if (!ok) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      // ✅ success response
      return res.json({
        message: "Login success",
        userId: user.id,
        username: user.username,
      });
    }
  );
});
// ----------------------
// GET FINANCE
// ----------------------
app.get("/finance/:userId", (req, res) => {
  db.get(
    "SELECT * FROM finance WHERE user_id = ?",
    [req.params.userId],
    (err, row) => {
      if (err) return res.status(500).json(err);

      if (!row) {
        return res.json({ income: 0, expense: 0 });
      }

      res.json(row);
    }
  );
});

// ----------------------
// UPDATE FINANCE
// ----------------------
app.post("/finance/:userId", (req, res) => {
  const { income, expense } = req.body;

  db.run(
    `UPDATE finance SET income=?, expense=? WHERE user_id=?`,
    [income, expense, req.params.userId],
    function (err) {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Updated",
        income,
        expense,
      });
    }
  );
});

// ----------------------
// START SERVER
// ----------------------
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});