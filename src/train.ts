console.log("hello world");

// M-TASK

function kvadrat(numbers: number[]) {
  return numbers.map((num) => {
    return { number: num, square: num * num };
  });
}

console.log(kvadrat([1, 2, 3]));
