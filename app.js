const express = require('express')
const app = express()

app.get('/', (req,res)=>{
res.send("DevSecOps Project Running")
})

app.listen(3000)
