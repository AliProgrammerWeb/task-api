const express = require('express');
const app = express();
const port = 3000;

app.get('/',(req,res) => {
    res.send("welcome to my first api");
})

app.get('/about',(req,res) => {
    res.send('this is about page');
})

app.get('/api/info',(req,res) => {
    res.json({
        "name" : "task api",
        "version" : "1.0.0",
        "author" : "Ali"
    })
})

app.listen(port,() => {
    console.log(`server is running on port ${port}`);
})