import express from "express";

// 1. Preparation 
// This creates server object
const app = express();

// 2. Add endpoints
// First endpoint - "Get /"
app.get("/", (req, res) => {
    console.log("Get /");
    res.send('Hello world!');
});

// Second endpoint - "Get /chush"
app.get("/chush", (req, res) => {
    console.log("Get /chush");
    const luckyNumber = Math.round(Math.random() * 20);
    res.send('Chush found luckyNumber: ' + luckyNumber);
});

// Third endpoint - "Get /*splat" -- star, asterisk, wildcard
app.get("/*splat", (req, res) => {
    res.send('404: Resource not found');
});

// 3.Start application
app.listen(3000, () => {
    console.log("Listeing to http://localhost:3000");
});
