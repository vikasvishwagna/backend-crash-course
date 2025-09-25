const express = require("express"); //runs the Express function and creates an application object.
const morgan = require("morgan");
const app = express();
const userModel = require("./model/user");
const dbConnection = require("./config/db");

app.use(morgan("dev"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));

app.set("view engine", "ejs"); //telling express server tat use view engine server.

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

app.post("/form-data", (req, res) => {
  console.log(req.body);
  res.send("data received");
});

app.get("/register", (req, res) => {
  res.render("register");
});

//creating data
app.post("/register", async (req, res) => {
  const { userName, email, password } = req.body;
  await userModel.create({
    userName: userName,
    email: email,
    password: password,
  });
  res.send("user registerd");
});

//Reading data using find
app.get("/read-data-find", async (req, res) => {
  await userModel.find().then((users) => {
    res.send(users);
  });
});

//Reading data using
app.get("/readData-findOne", async (req, res) => {
  await userModel
    .findOne({
      userName: "sai",
    })
    .then((user) => {
      res.send(user);
    });
});

//Updating Data using findOneAndUpdate.
app.get("/updateData", async (req, res) => {
  await userModel
    .findOneAndUpdate(
      {
        userName: "s",
      },
      {
        email: "s12@email.com",
      }
    )
    .then((user) => {
      res.send(user);
    });
});

app.get("/deleteData", async (req, res) => {
  await userModel.findOneAndDelete({
    userName: "arjun"
  });

  res.send("user Deleted");
});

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
