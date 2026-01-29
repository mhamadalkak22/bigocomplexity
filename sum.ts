// simple loop
// Time complexity: O(n)
// Space complexity: O(1)
function sum_to_n_a(n: number): number {
  if (n <= 0) return 0;
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}

// formula

// Time complexity: O(1)
// Space complexity: O(1)

function sum_to_n_b(n: number): number {
  if (n <= 0) return 0;
  return (n * (n + 1)) / 2;
}

//  recursion

// Time complexity: O(n)
// Space complexity: O(n)
function sum_to_n_c(n: number): number {
  if (n <= 0) return 0;
  return n + sum_to_n_c(n - 1);
}



const n = 5;

console.log(sum_to_n_a(n));
console.log(sum_to_n_b(n));
console.log(sum_to_n_c(n));
