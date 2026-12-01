const express = require('express')
const app = express()

let PORT = 8000

app.get("/", (req, res) => {
    res.send("<h1>Hello World</h1>")
})

app.listen(PORT, () => {
    console.log(`The port is running on ${PORT}`)
})