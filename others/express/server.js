import express from "express";

// this creates server object
const app = express();

// First endpoint - "Get /"
app.get("/", (req, res) => {
    console.log(req);
})

app.listen(3000, () => {
    console.log("Listeing to http://localhost:3000");
});
