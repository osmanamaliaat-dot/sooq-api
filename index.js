const express = require("express");
const cors = require("cors");

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 4000;
app.use(cors());
const router = require("./routes/index.js");
app.use("/api", router)
app.listen(PORT, () => console.log("sooq api running..."));