require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const productRoutes = require("./routes/productRoutes");

const app = express();
app.use(express.json());
// Bug: Connection was not awaited
async function dbconnection(){
    try {

        await mongoose.connect(process.env.Url);
        console.log("db connection");
    } catch (error) {
        console.log("error");

    }
}
dbconnection();

app.use("/api", productRoutes);

app.listen(3000, () => console.log("Server Running"));

