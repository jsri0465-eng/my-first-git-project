// server.js
const express = require("express");
const app = express();

app.use(express.json()); // lets us read JSON body

// Fake "database"
const users = [
  { id: 1, email: "a@a.com", password: "1234", name: "Asha" },
  { id: 2, email: "b@b.com", password: "abcd", name: "Bharat" },
];

app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  // basic validation
  if (!email || !password) {
    return res.status(400).json({ status: "error", message: "Email & password required" });
  }

  // "database" lookup
  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    return res.status(401).json({ status: "error", message: "Invalid credentials" });
  }

  // success response (normally you'd return a JWT token)
  return res.json({
    status: "success",
    message: "Login successful",
    user: { id: user.id, name: user.name, email: user.email },
  });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));