console.log("Start project");
const express = require("express");
const app = express();
// const http = require("http");
const fs = require("fs")
 
  
 
let user;
fs.readFile("database/user.json", "utf8", (err, data) => {
if(err) {
console. log( "ERROR:", err) ; }
else { user = JSON.parse (data) }
}); 
//Mongodb chaqirish

const db = require("./server").db();

// 1 kirish code
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded ( {extended: true}));


// 2 sessions

// 3 views code
app.set("views", "views");
app.set("view engine", "ejs");

// 4 ruting code
// app.get("/", function (req , res) {
//     res.end("Hello World by me")
// } ); 

app.post("/create-item", function (req , res) {
    // res.end("Hello ")
    console.log(req.body)     
    // res.json({test:"tekshirildi"} )     
    res.redirect("/")
} );            
       
app.get("/", function (req , res) {     
    res.render("reja")         
} );               
         
app.get("/author", function (req , res) { 
    res.render("author", {user: user})
} );    
  
// const server = http.createServer(app);
// let PORT = 3000; 
// server.listen(PORT, function(){
//     console.log(`SERVER IS ${PORT}, http://localhost:${PORT}`);
// });  

module.exports = app;