const express=require('express')
//  Above Line Nothing But the Another Version of Writting the 
// import {express} from 'express'

const app=express()
const Port=3000

app.get('/',(req,res)=>{
    res.send("BHAI PADLEE")
})


app.get('/Twiterr',(req,res)=>{
    res.send("Hello Twiterr Here How THE AIR ")
})

app.get('/Login',(req,res)=>{
    res.send("<h1>Please Login </h1>")
})
//  Here Listen Nothing But which Connect server 
// Or In Other Words YoU Can Say That Which keeps Eye on Server Checking is it Working Or Not
app.listen(Port,()=>{
    console.log("Connected");
    
})
