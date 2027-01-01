/* Project Standards:
  - Logging standards
  - Naming standards:
      function, method, variable => CAMEL
      class => PASCAL
      folder => KEBAB
      css => SNAKE
  - Error handling

*/

// //**Q-TASK

// Shunday function yozing, u 2 ta parametrgga ega bolib birinchisi object, ikkinchisi string. Agar string parametr objectni propertysi bolsa true bolmasa false qaytarsin. MASALAN: hasProperty({name: "BMW", model: "M3"}, "model") return true; hasProperty({name: "BMW", model: "M3"}, "year") return false.

function hasProperty(obj: object, key: string): boolean {
  for (let property in obj) {
    if (property === key) {
      return true;
    }
  }
  return false;
}

console.log(hasProperty({ name: "BMW", model: "M3" }, "model")); // javoblar: true
console.log(hasProperty({ name: "BMW", model: "M3" }, "year")); // javoblar: false

//*************************************************************** */
// //**   P- TASK */

// function objectToArray(obj: any) {
//   let result: any[] = [];

//   for (let key in obj) {
//     result.push([key, obj[key]]);
//   }

//   return result;
// }

// console.log(objectToArray({ a: 10, b: 20 }));

// O-TASK

// Shunday function yozing, u har xil valuelardan iborat array qabul qilsin va array ichidagi sonlar yigindisini hisoblab chiqqan javobni qaytarsin. MASALAN: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]) return 45.

// function calculateSumOfNumbers(arr: any[]): number {
//   let sum = 0;

//   for (let i = 0; i < arr.length; i++) {
//     if (typeof arr[i] === "number") {
//       sum = sum + arr[i];
//     }
//   }

//   return sum;
// }

// console.log(calculateSumOfNumbers([10, "10", { son: 10 }, true, 35])); // 45

//  N-TASK

// function palindromCheck(soz: string): boolean {
//   let teskari = "";

//   for (let i = soz.length - 1; i >= 0; i--) {
//     teskari = teskari + soz[i];
//   }

//   if (soz === teskari) {
//     return true;
//   } else {
//     return false;
//   }
// }

// console.log(palindromCheck("dad")); // J: true
// console.log(palindromCheck("son")); // J: false

// // M-TASK

// function kvadrat(numbers: number[]) {
//   return numbers.map((num) => {
//     return { number: num, square: num * num };
//   });
// }

// console.log(kvadrat([1, 2, 3]));
