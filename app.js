const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors')
const userRouter = require('./router/user');
const entryRouter = require('./router/entries');

const app = express();


// BELOW 2 LINES ARE MIDDLEWARE USED TO PARSE THE DATA FROM FRONTEND TO BACKEND
// Parse JSON bodies
app.use(express.json());
// Parse URL-encoded bodies  
app.use(express.urlencoded({ extended: true }));

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}))

app.use(userRouter);
app.use(entryRouter);

mongoose
  .connect('mongodb+srv://Ayush:MtpYccsC7TSzcu1B@cluster0.dtsxwly.mongodb.net/')
  .then(
    app.listen(3000, () => {
      console.log("Server listen on port http://localhost:3000")
    })
  )
  .catch((err) => {
    console.log("ERR: ", err)
  })

