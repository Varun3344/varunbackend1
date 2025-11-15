// console.log("Server is running...");
require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/login', (req, res) => {
  res.send('Hello World!');
})
app.get('/home', (req, res) => {
res.send('Welcome to Home Page');
})

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
})