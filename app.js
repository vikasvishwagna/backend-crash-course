const express = require("express"); //runs the Express function and creates an application object.
const morgan = require('morgan');
const app = express();
const userModel = require('./model/user');
const dbConnection =  require('./config/db');

app.use(morgan('dev'));

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use(express.static('public'));


app.set("view engine", "ejs")//telling express server tat use view engine server.

//custome  middleware
// app.use((req,res,next)=>{
//   //logic to chech, loggin,security etc...
//   const a = 10;
//   const b = 20;
//   console.log(a + b);
//   console.log("this is middleware");

//   return next();
// })

app.get("/", (req, res) => {
  res.render("index");
});

// app.get("/profile",(req,res,next)=>{
//   console.log("this is Morgan middleware");
//   return next();
// }, (req, res) => {
//   res.send("This is profile page");
// });


app.post('/form-data',(req,res)=>{
  console.log(req.body)
  res.send("data received")
})

app.listen(3000);












//creating server without using express.
/*const http = require('http');

const server = http.createServer((req,res)=>{
  if(req.url == '/'){
    res.end("Home page")
  }

  if(req.url == '/about'){
    res.end("This is about page")
  }

  if(req.url == '/profile'){
    res.end("This is profile page")
  }
})

server.listen(3001);*/
