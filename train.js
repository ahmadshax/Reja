// TASK-D: 

// Shunday function tuzing, u 2ta string parametr ega bolsin, hamda agar har ikkala string bir hil harflardan iborat bolsa true aks holda false qaytarsin

// MASALAN checkContent("mitgroup", "gmtiprou") return qiladi true;//


function checkLetters(word1, word2) {
    if (word1.length !== word2.length) {
        return false
    }
    let array1 = word1.split("").sort().join("")
    let array2 = word2.split("").sort().join("")
    return array1===array2;
}

console.log(checkLetters("helloguys", "guyshello"));


/*.  MITASK-C 

Shunday class tuzing tuzing nomi Shop, va uni constructoriga 3 hil mahsulot pass bolsin, hamda classning 3ta methodi bolsin, biri qoldiq, biri sotish va biri qabul. Har bir method ishga tushgan vaqt ham log qilinsin.
MASALAN: const shop = new Shop(4, 5, 2); shop.qoldiq() return hozir 20:40da 4ta non, 5ta lagmon va 2ta cola mavjud! shop.sotish('non', 3) & shop.qabul('cola', 4) & shop.qoldiq() return hozir 20:50da 1ta non, 5ta lagmon va 6ta cola mavjud!

*/

// class Shop {
// constructor(non, lagmon, cola) {
// this.non = non;
// this.lagmon = lagmon;
// this.cola = cola;
// }

// qoldiq() {
//     const time = new Date().toLocaleTimeString("ko-KR", {
//         hour: "2-digit",
//         minute: "2-digit"
//     });

//     return `Hozir ${time} da ${this.non}ta non, ${this.lagmon}ta lagmon va ${this.cola}ta cola mavjud!`;
// }

// sotish(product, quantity) {
//     const time = new Date().toLocaleTimeString("uz-UZ");

//     if (this[product] === undefined) {
//     return `${product} dokonda mavjud emas`
//     }

//     if (this[product] < quantity) {
//         console.log(`mahsulot soni yetarli emas`)
//         return
//     }


//     this[product] -= quantity;

//     console.log(`${time} da ${quantity}ta ${product} sotildi!`);
// }

// qabul(product, quantity) {
//     const time = new Date().toLocaleTimeString("uz-UZ");

//     if (this[product] === undefined) {
//         returnHozir `${time} da ${this.non}ta non` 
//     }

//     this[product] += quantity;

//     console.log(`${time} da ${quantity}ta ${product} qabul qilindi!`);
// }
// }


// const shop = new Shop(4, 5, 2);

// console.log(shop.qoldiq());

// shop.sotish("non", 7);

// shop.qabul("cola", 4);

// console.log(shop.qoldiq());


// sotildi(){

// console.log(`non ${this.sotish} sotildi` )
// }

// qabulqilindi(){
// console.log(`cola ${this.qabul} qabul qilindi`)
// }
// }

























// TASK B: 

// Shunday function tuzing, u 1ta string parametrga ega bolsin, hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin.
// MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.



// let hisob = 0;

//  function countNumber(parametr) {
//     for (let i = 0; i< parametr.length; i++) {
//         if (parametr[i] >="0" && parametr[i] <="9"){
//             hisob++
//      } 
//      }
//        return hisob;
// };
// console.log(countNumber("hhp123456"));



// MITASK’larni train.js fileda yozasiz!

// yozish tartibingiz:

// Masalani izohi
// A-TASK: 

// Shunday 2 parametrli function tuzing, hamda birinchi parametrdagi letterni ikkinchi parametrdagi sozdan qatnashga sonini return qilishi kerak boladi.
// MASALAN countLetter("e", "engineer") 3ni return qiladi.

// masalani yechimi:

// Task A:
// let countStrat = 0;

 
// function countLetter (harf, word ) {
// for  (let i = 0 ; i < word.length; i++) {
//     if (word[i] === harf ) {
//         countStrat++;
//     }
// }
//   return countStrat;
// }

// console.log( countLetter("e", "elephant1"));
// console.log( countLetter("2", "elephant122233"));



/*   #################################.  */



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
                
//             setInterval(function () {
//                 callback (null, dreamMap[5]);      //   SETINTERVAL bilan ishlash
//             },2000)



//             setTimeout(function() {
//                 callback (null, dreamMap[6]);    // callback SETTIMOUT kutib otirmedi va keingi console.log ga otib ketadi    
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

/*   #################################.  */





/* ASYNHCHRONOUS darslik vazifasi */


// const market = [
//     "ADIDAS",                 // 0. 10-20 yoshlar uchun
//     "NIKE",                  // 1.  20-30 yoshlar uchun
//     "NEW BALANCE",          // 2.   30-40 yoshlar uchun
//     "K2",                  // 3.    40-50 yoshlar uchun
//     "JEEP",               // 4.     50-60 yoshlar uchun
//     "WE HAVE NOT"        // 5.      not
// ];


// async function option (a){
//     if (typeof a !== "number") throw  new Error("Insert number", null);
//         else if (a <20 ) return market[0]
//         else if (a > 20 && a <=30) return market[0];
//         else if (a > 30 && a <=40) return market[1];
//         else if (a > 40 && a <=50) return market[2];
//         else if (a > 50 && a <=60) return market[3];
//         else if (a > 60 && a <=70 ) return market[4];
//         else {
//             return new Promise ((resolve, rejected) => 
//             setTimeout(() => {
//                 resolve (market[5])
//             }, 3000))
//         }

// };

// console.log("passed here1")



  
// /* .then() - RESOLVE  qiladi.   .catch() - REJECTE qiladi */

// option(21)
// .then((data) => {
//     console.log("Ordered:", data);
// })

// .catch((err) => {
//     console.log("Javob", err);
// });

// console.log("passed here 2")





// /* ASYNC / AWAIT  */
// async function run() {
//     let javob = await option(20);
//     console.log(javob);
//     javob = await option(41);
//     console.log(javob);
//     javob = await option(87);
//     console.log(javob);
// }

// run();





/*   #################################.  */