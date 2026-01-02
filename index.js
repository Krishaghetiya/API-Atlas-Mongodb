const express = require("express");
const {db} = require("./database")
const {broute} = require("./route")
const {Book} = require("./Schema")


const port = 8090;


const app = express();
app.use(express.json());           
app.use(express.urlencoded({ extended: true }));


app.use("/",broute);


app.listen(port,()=>{
    console.log("Server Started on port:",port)
    console.log(`http://localhost:${port}`)

    
})