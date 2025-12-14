const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");


const app =  express();

app.use(express.json())
app.use(express.urlencoded({ extended : true}))

dotenv.config();

app.get("/", (req, res)=>{
    res.send({ msg: "Skillserve API is Running"})
})
// Connect DB

app.listen(process.env.PORT, ()=> {
    console.log(`Server is Running at PORT ${process.env.PORT}`);
    
});