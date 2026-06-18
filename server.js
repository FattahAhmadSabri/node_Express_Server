const express = require("express")
const app = express()
let port = 3000

app.use('/',(req,res,next)=>{
    try{
        res.status(200).send("Server connected successfully")
        console.log("print first middleWare 1")
        next()
    }catch(err){
        res.status(500).send(err)
    }
})

app.use((req,res,next)=>{
    console.log("print express middleware 2")
})
app.listen(port,()=>{
    console.log(`server connected at port ${port}`)
})