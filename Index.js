const express= require('express');
require('dotenv').config()
const { FaPortrait } = require('react-icons/fa');
const app=express();
 const port=3000
app.get('/',(req,res)=>{
    res.send("hey nigga")
})

app.get('/About',(req,res)=>{
    res.send("hello this is a about page and alll")
})

app.get('/youtube',(req,res)=>{
    res.send("Youtube channel of vaibhav Sharma jo ki start krna hai ")
})

app.listen(process.env.Port,()=>{
    console.log("Server Started at port" ,port)
})