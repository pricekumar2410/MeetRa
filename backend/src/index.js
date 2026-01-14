import express from "express";
import { ENV } from "./lib/env.js";

const app = express();

app.get("/", (req, res) => {
    res.send("server is running!");
});

app.listen(ENV.PORT, () => {
    console.log("Server is listing on port 3000");
});