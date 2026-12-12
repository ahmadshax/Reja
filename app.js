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
const mongodb = require("mongodb")


// 1 kirish code
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded ( {extended: true}));


// 2 sessions

// 3 views code
app.set("views", "views");
app.set("view engine", "ejs");

// 4 ruting code 

app.post("/create-item", (req, res) => {
        console.log("user entered /create-item")
console.log(req.body);

const new_reja = req.body.reja;

// Mongodb collection ichiga malumot qowadi //
db.collection("plans") .insertOne({ reja: new_reja }, (err, data) => {

    console.log(data.ops);
    res.json (data.ops[0])
});
});


// delete button //


app.post("/delete-item", (req, res) => {
 const id = req.body.id;
 db.collection("plans").deleteOne({_id: new mongodb.ObjectId(id)}, function(err,data){
    res.json({state: "successed"})
 })
});

// edit button //


app.post("/edit-item", (req, res) => {
  
 const data = req.body;

   console.log("keldi:", data)
db.collection("plans").findOneAndUpdate({ _id: new mongodb.ObjectId(data.id)}, 
{ $set: {reja: data.new_input}},
 function(err,data){
      console.log("natija:",err)
    res.json({state: "successed"})
 })
});


// delete all button //

app.post ("/delete-all", (req,res) =>{
if(req.body.delete_all) {
db.collection("plans").deleteMany(function () {
res.json({state: "hamma rejalar ochirildi" })
})
}
});
         


app.get ("/", function (req, res) {
    console.log("user entered /")
db.collection("plans") .find ()
.toArray((err, data) => { 
if (err) {
res.end ("something went wrong");
} else {
console. log (data); res.render ("reja", { items: data});
}
}) ;
}) 
  
// const server = http.createServer(app);
// let PORT = 3000; 
// server.listen(PORT, function(){
//     console.log(`SERVER IS ${PORT}, http://localhost:${PORT}`);
// });  

module.exports = app;