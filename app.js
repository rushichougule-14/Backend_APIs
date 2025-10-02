const express = require('express');
//const cors = require("cors");
require("dotenv").config();

const bodyParser = require('body-parser');
const empRoutes = require('./Routes/empRoutes');
const userRoutes = require("./Routes/userRoutes");

const app = express();
app.use(bodyParser.json());

app.use("/api/employees",empRoutes);
app.use("/api/users",userRoutes);

app.listen(5000,()=>{
    console.log("Server is Running on localhost :5000");
});