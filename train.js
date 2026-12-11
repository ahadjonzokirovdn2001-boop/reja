// D TASK

const moment = require("moment");
const time = moment().format("HH:mm");
console.log();

class Shop {
  constructor(komputer, iphone, naushnik) {
    this.komputer = komputer;
    this.iphone = iphone;
    this.naushnik = naushnik;
  }

  qoldiq() {
    console.log(
      `Hozir ${time}da ${this.komputer}ta komputer, ${this.iphone}ta iphone, ${this.naushnik}ta naushnik qoldi`,
    );
  }
  sotish(amount, name) {
    if (this.komputer > amount) {
      this.komputer -= amount;
      console.log(`${amount}ta ${name}`);
    } else {
      console.log(
        "Yetarli emas",
        `Hozir ${time}da ${this.komputer}ta komputer, ${this.iphone}ta iphone, ${this.naushnik}ta naushnik qoldi`,
      );
    }
  }
  qabul() {}
}

const shop1 = new Shop(3, 7, 12);
shop1.qoldiq();

shop1.sotish();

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
