const express=require('express');
const app=express();
app.use(express.json());
app.get("/",(req,res)=>{
    res.json({
        "name":"Sarika",
        "age":"20",
        "address":"lucknow"
    })
})
app.post("/",(req,res)=>{
    console.log(req.body);
    res.json({"message":"I am received data","status":200})
})
app.listen(5000,()=>
{
    console.log("use port 5000")
})