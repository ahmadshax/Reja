console.log("Start project");
const express = require("express");
const app = express();
const http = require("http");
// 1 kirish code
app.use(express. static("public"));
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
    res.json({test:"tekshirildi"})
} );

app.get("/", function (req , res) {
    res.render("harid.ejs")
} );

const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, function(){
    console.log(`SERVER IS ${PORT}`);
});