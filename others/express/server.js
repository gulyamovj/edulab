import express from "express";

// this creates server object
const app = express();

app.listen(3000, () => {
    console.log("Listeing to http://localhost:3000");
});
