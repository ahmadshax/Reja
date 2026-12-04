// console.log("Dream map");

// const dreamMap = [
//     "Learn IT",  //20-22
//     "Find a good job",  // 22-25
//     "Earn top dollers", // 25- 30
//     "Start own bussines", // 30-40
//     "Carry on My family", // 40- 50
//     "Being a good dad", // lifetime
//     "You are too old",  // 50+
// ];

// function showDreamMap (a, callback){
//     if (typeof a !== "number") callback ("Insert number", null);
//         else if (a <20 ) callback (null, "You are too young");
//         else if (a > 20 && a <=22) callback (null, dreamMap[0]);
//         else if (a > 22 && a <=25) callback (null, dreamMap[1]);
//         else if (a > 25 && a <=30) callback (null, dreamMap[2]);
//         else if (a > 30 && a <=40) callback (null, dreamMap[3]);
//         else if (a > 40 && a <=50 ) callback (null, dreamMap[4]);
//         else if (a > 50 && a <=70  ) callback (null, dreamMap[5]);

//         else {
//             setTimeout(function() {
//                 callback (null, dreamMap[6]);    // callback settimeoutdi kutib otirmedi va keingi console.log ga otib ketadi    
//             }, 3000);
//         }
      

// }

// console.log("Passed here 1");



// showDreamMap(80, (err, data) => {
// if (err) console.log("ERROR:", err);
// else {
//     console.log("javob:", data)
// }
// });

// console.log("Passed here 2");

// Task A:
let countStrat = 0;


function countLetter (letter, word ) {
for  (let i = 0 ; i < word.length; i++) {
    if (word[i] === letter) {
        harf++;
    }
}
return countStrat;
}

console.log(countLetter("o", "elephant"));