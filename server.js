const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

// Home Route
app.get("/", (req, res) => {
    res.send("Authentication API Running");
});

// Login Route
app.post("/login", (req, res) => {
    res.json({
        message: "Login Successful",
        token: "sample-jwt-token"
    });
});

// Protected Route
app.get("/profile", (req, res) => {
    res.json({
        name: "Deeya",
        role: "Student"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});