require("dotenv").config();
const express = require("express");
const itemsRoutes = require("./routes/items");


const app = express();
app.use(express.json());

app.use("/items", itemsRoutes);

const PORT = process.env.PORT;


app.listen(process.env.PORT, () => {
    console.log("ChainAuth backend running on this port.");
});

