const express = require("express");

const app = express();

const PORT = 5000;

app.use(express.json());

const events = [
    {
        id: 1,
        title: "Campus Sports Day",
        description: "Join us for a fun day of sports and activities.",
        date: "2026-09-20"
    },
    {
        id: 2,
        title: "Career Fair",
        description: "Meet companies and explore career opportunities.",
        date: "2026-09-25"
    }
];

app.get("/", (req, res) => {
    res.send("CampusConnect backend is running!");
});

app.get("/api/events", (req, res) => {
    res.json(events);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});