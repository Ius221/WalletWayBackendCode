const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors')
const session = require("express-session");
const MongoDBSession = require('connect-mongodb-session')(session);
const MONGODB_CONNECTION = 'mongodb+srv://Ayush:MtpYccsC7TSzcu1B@cluster0.dtsxwly.mongodb.net/'
// My own router
const userRouter = require('./router/user');
const entryRouter = require('./router/entries');
const authRouter = require("./router/auth")
// my Middleware
const userMiddleware = require("./middleware/user");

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

const store = new MongoDBSession({
  uri: MONGODB_CONNECTION,
  collection: 'session',
  expires: 24 * 60 * 60 * 1000
})

app.use(session({
  secret: 'This is my secret key',
  resave: false,
  saveUninitialized: false,
  store: store,
}));

app.use(userRouter);
app.use(entryRouter);
app.use(authRouter);

mongoose
  .connect(MONGODB_CONNECTION)
  .then(
    app.listen(1000, () => {
      console.log("Server listen on port http://localhost:1000")
    })
  )
  .catch((err) => {
    console.error("ERR: ", err)
  })

