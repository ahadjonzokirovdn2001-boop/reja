// Task K____________________________

function unliHarf(matn) {
  let son = 0;
  let unlilar = "aeiouAEIOU";

  for (let i = 0; i < matn.length; i++) {
    if (unlilar.includes(matn[i])) {
      son++;
    }
  }

  return son;
}

console.log(unliHarf("string"));
console.log(unliHarf("hello world"));

// Javob: (string)= 1
// Javob: (hello world)= 3

// // F TASK

// function TakroriyHariflar(text) {
//   for (let i = 0; i < text.length; i++) {
//     for (let j = i + 1; j < text.length; j++) {
//       if (text[i] === text[j]) {
//         return true;
//       }
//     }
//   }
//   return false;
// }

// console.log(TakroriyHariflar("hello"));
// console.log(TakroriyHariflar("world"));

// // E  task

// function teskari_sanoq(soz) {
//   let natija = "";

//   for (let harf of soz) {
//     natija = harf + natija;
//   }

//   return natija;
// }

// console.log(teskari_sanoq("malasia"));

// D TASK

// console.log("MITASK D");

// const moment = require("moment");

// class Shop {
//   constructor(nok, ruchka, krasovka) {
//     this.nok = nok;
//     this.ruchka = ruchka;
//     this.krasovka = krasovka;
//   }

//   // necta mahsulot qolgan
//   qoldiq() {
//     const time = moment().format("HH:mm");
//     return `hozir ${time}da ${this.nok}ta nok, ${this.ruchka}ta ruchka va ${this.krasovka}ta krasovka mavjud!`;
//   }

//   // 2) sotish
//   sotish(mahsulot, soni) {
//     const time = moment().format("HH:mm");

//     if (mahsulot === "nok") {
//       this.nok = this.nok - soni;
//     } else if (mahsulot === "ruchka") {
//       this.ruchka = this.ruchka - soni;
//     } else if (mahsulot === "krasovka") {
//       this.krasovka = this.krasovka - soni;
//     }

//     console.log(`${time}da ${soni}ta ${mahsulot} sotildi`);
//   }

//   // 3) qabul qilish
//   qabul(mahsulot, soni) {
//     const time = moment().format("HH:mm");

//     if (mahsulot === "nok") {
//       this.nok = this.nok + soni;
//     } else if (mahsulot === "ruchka") {
//       this.ruchka = this.ruchka + soni;
//     } else if (mahsulot === "krasovka") {
//       this.krasovka = this.krasovka + soni;
//     }

//     console.log(`${time}da ${soni}ta ${mahsulot} qabul qilindi`);
//   }
// }

// const shop = new Shop(4, 5, 2);

// console.log(shop.qoldiq());

// shop.sotish("nok", 3);
// shop.qabul("krasovka", 4);

// console.log(shop.qoldiq());

//*************************************************************** */

// function maslahatBering(a, callback) {
//   if (typeof a !== "number") callback("insert a number", null);
//   else if (a <= 20) callback(null, list[0]);
//   else if (a > 20 && a <= 30) callback(null, list[1]);
//   else if (a > 30 && a <= 40) callback(null, list[2]);
//   else if (a > 40 && a <= 50) callback(null, list[3]);
//   else if (a > 50 && a <= 60) callback(null, list[4]);
//   else if (a > 60) callback(null, list[5]);

//   setTimeout(function () {
//     callback(null, list[5]);
//   }, 5000);
// }

// maslahatBering(10, (err, data) => {
//   if (err) console.log("ERROR: ", err);
//   console.log("javob:", data);
// });

// maslahatBering(25, (err, data) => {
//   if (err) console.log("ERROR: ", err);
//   console.log("javob:", data);
// });

//2- korinsh

// async function maslahatBering(a) {
//   if (typeof a !== "number") throw new Error("insert a number");
//   else if (a <= 20) return list[0];
//   else if (a > 20 && a <= 30) return list[1];
//   else if (a > 30 && a <= 40) return list[2];
//   else if (a > 40 && a <= 50) return list[3];
//   else if (a > 50 && a <= 60) return list[4];

//   return list[5];

// }

// //then /cathch
// console.log("passed here 0");
// maslahatBering(25)
//   .then((data) => {
//     console.log("javob:", data);
//   })
//   .catch((err) => {
//     console.log("ERROR:", err);
//   });

// console.log("passed here 1");

//async / await

// async function run() {
//   let javob = await maslahatBering(25);
//   console.log(javob);
//   javob = await maslahatBering(31);
//   console.log(javob);
//   javob = await maslahatBering(44);
//   console.log(javob);
// }
// run();

//3- korinish set time

// async function maslahatBering(a) {
//   if (typeof a !== "number") throw new Error("insert a number");
//   else if (a <= 20) return list[0];
//   else if (a > 20 && a <= 30) return list[1];
//   else if (a > 30 && a <= 40) return list[2];
//   else if (a > 40 && a <= 50) return list[3];
//   else if (a > 50 && a <= 60) return list[4];
//   else {
//     return new Promise((resolve, reject) => {
//       setTimeout(() => {
//         resolve(list[5]);
//       }, 5000);
//     });
//   }
// }

// async function run() {
//   let javob = await maslahatBering(21);
//   console.log(javob);
//   javob = await maslahatBering(70);
//   console.log(javob);
//   javob = await maslahatBering(44);
//   console.log(javob);
// }
// run();

//5- korinish set interval callback

// function maslahatBering(a, callback) {
//   if (typeof a !== "number") callback("insert a number", null);
//   else if (a <= 20) callback(null, list[0]);
//   else if (a > 20 && a <= 30) callback(null, list[1]);
//   else if (a > 30 && a <= 40) callback(null, list[2]);
//   else if (a > 40 && a <= 50) callback(null, list[3]);
//   else if (a > 50 && a <= 60) callback(null, list[4]);
//   else {
//     setInterval(function () {
//       callback(null, list[5]);
//     }, 1000);
//   }
// }

// maslahatBering(10, (err, data) => {
//   if (err) console.log("ERROR: ", err);
//   console.log("javob:", data);
// });

// console.log("passed here 0");
// maslahatBering(70, (err, data) => {
//   if (err) console.log("ERROR:", err);
//   else {
//     console.log(data);
//   }
// });

// console.log("passed here 1");

// 4- korinish set interval

// async function maslahatBering(a) {
//   if (typeof a !== "number") throw new Error("insert a number");
//   else if (a <= 20) return list[0];
//   else if (a > 20 && a <= 30) return list[1];
//   else if (a > 30 && a <= 40) return list[2];
//   else if (a > 40 && a <= 50) return list[3];
//   else if (a > 50 && a <= 60) return list[4];
//   else {
//     return new Promise((resolve, reject) => {
//       setInterval(() => {
//         resolve(list[5]);
//       }, 1000);
//     });
//   }
// }

// async function run() {
//   let javob = await maslahatBering(21);
//   console.log(javob);
//   javob = await maslahatBering(70);
//   console.log(javob);
//   javob = await maslahatBering(44);
//   console.log(javob);
// }
// run();

// task 1

// function countLetter(letter, word) {
//   let count = 0;

//   for (let i = 0; i < word.length; i++) {
//     if (word[i] === letter) {
//       count++;
//     }
//   }

//   return count;
// }

// console.log(countLetter("e", "engineer"));

//task 2

// function countDigits(str) {
//   let count = 0;
//   let digits = "0123456789";

//   for (let i = 0; i < str.length; i++) {
//     if (digits.includes(str[i])) {
//       count++;
//     }
//   }

//   return count;
// }

// console.log(countDigits("ad2a54y79wet0sfgb9"));

// //javob 7 ciqadi

// //task 3

// function stringlar(a, b) {
//   if (a.length !== b.length) {
//     return false;
//   }

//   for (let i = 0; i < a.length; i++) {
//     const harf = a[i];

//     if (b.includes(harf)) {
//       b = b.replace(harf, "");
//     } else {
//       return false;
//     }
//   }

//   return true;
// }

// console.log(stringlar("alabert", "talabre")); // true
// console.log(stringlar("olma", "olama")); // false
