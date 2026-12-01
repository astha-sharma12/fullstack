const express = require("express");

const app = express();

const PORT = 3000;

// Route 1: Home
app.get("/", (req, res) => {
    res.send("Welcome to Node.js and Express Server!");
});

// Route 2: About
app.get("/about", (req, res) => {
    res.send("This is About Page of Practical 8.");
});

// Route 3: Users (JSON Response)
app.get("/users", (req, res) => {
    const users = [
        {
            id: 1,
            name: "Urmi",
            email: "urmi@gmail.com"
        },
        {
            id: 2,
            name: "Riya",
            email: "riya@gmail.com"
        },
        {
            id: 3,
            name: "Neha",
            email: "neha@gmail.com"
        }
    ];

    res.json(users);
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});