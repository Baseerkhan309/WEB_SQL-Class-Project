require("dotenv").config();

password: process.env.DB_PASSWORD

const { fakerDE: faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const express = require('express');
const app = express();
const path = require("path");
const methodOverride = require("method-override");

app.use(methodOverride("_method"));
app.use(express.urlencoded({extended : true}));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));

const access = {
  host: 'localhost',
  user:'root',
  database: 'app',
  password: process.env.DB_PASSWORD
};

const connection = mysql.createConnection(access);

let getRandomUser = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
     faker.internet.password(),
   
  ];
};


app.get("/",(req,res) => {
  let q = ` SELECT COUNT(*) AS count FROM user`;
  
try{
  connection.query(q, (err, result)=>{
    if(err) throw err;
    let count = result[0].count;
  
    res.render("home.ejs",{count});
  });
}catch (err){
     console.log(err);
     res.send("some error in DB");
}
});


//Edit Route
app.get("/user/:id/edit", (req, res) => {
  // console.log("Edit route hit");
  let { id } = req.params;

  let q = `SELECT * FROM user WHERE id = ?`;

 connection.query(q, [id], (err, result) => {
  if (err) {
    console.log(err);
    return res.send("Some error in DB");
  }

  console.log("DB result:", result);

  if (result.length === 0) {
    return res.send("User not found");
  }

  res.render("edit.ejs", { user: result[0] });
});
});

//Update (DB) Route...
app.patch("/user/:id",(req,res)=>{
  let { id } = req.params;
  let q = `SELECT * FROM user WHERE id = ?`;

  
 connection.query(q, [id], (err, result) => {
  if (err) {
    console.log(err);
    return res.send("Some error in DB");
  }

  console.log("DB result:", result);

  if (result.length === 0) {
    return res.send("User not found");
  }

  res.render("edit.ejs", { user: result[0] });
});

})

// Show Route
app.get("/user", (req,res)=>{
 let q = `SELECT * FROM user`;
 
try{
  connection.query(q, (err, users)=>{
    if(err) throw err;
    res.render("showuser.ejs",{users}); 
  });
}catch (err){
     console.log(err);
     res.send("some error in DB");
}
});


app.listen("8080",()=>{
  console.log("server is listening to port 8080");
  
});



// try{
//   connection.query(q, [data], (err, result)=>{
//     if(err) throw err;
//     console.log(result);
    
//   });
// }catch (err){
//      console.log(err);
// }


// // For Stoping Connection
// connection.end();
