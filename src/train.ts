/* Project Standards:
  - Logging standards
  - Naming standards:
      function, method, variable => CAMEL
      class => PASCAL
      folder => KEBAB
      css => SNAKE
  - Error handling

*/

console.log("hello world");

//  N-TASK

function palindromCheck(soz: string): boolean {
  let teskari = "";

  for (let i = soz.length - 1; i >= 0; i--) {
    teskari = teskari + soz[i];
  }

  if (soz === teskari) {
    return true;
  } else {
    return false;
  }
}

console.log(palindromCheck("dad")); // J: true
console.log(palindromCheck("son")); // J: false

// M-TASK

function kvadrat(numbers: number[]) {
  return numbers.map((num) => {
    return { number: num, square: num * num };
  });
}

console.log(kvadrat([1, 2, 3]));
