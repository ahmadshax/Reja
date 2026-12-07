const http = require("http");
// const app = require("./app");
const mongodb = require("mongodb");


let db;
const connactionString = "mongodb+srv://admin:lb14KbD2wR5mX9ME@reja.hltu85z.mongodb.net/";


mongodb.connect(
    connactionString,
    {
      useNewUrlParser: true, 
      useUnifiedTopology: true
    },
    (err, client ) => {
if (err) console. log("ERROR on connection MongoDB");
else{
    console.log("Good connected")

    module.exports = client;

    const app = require("./app");
    const server = http.createServer(app);
let PORT = 3000; 
server.listen(PORT, function(){
    console.log(`SERVER IS ${PORT}, http://localhost:${PORT}`);
}); 
}
 }
)
// const server = http.createServer(app);
// let PORT = 3000; 
// server.listen(PORT, function(){
//     console.log(`SERVER IS ${PORT}, http://localhost:${PORT}`);
// });  