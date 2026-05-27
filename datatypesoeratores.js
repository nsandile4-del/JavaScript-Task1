let intNum = 15;
let fltNum = 2.5;
let add = intNum + fltNum;
let sub = intNum - fltNum;
let mult = intNum * fltNum;
let div = intNum / fltNum;
let mod = intNum % fltNum;
let exp = intNum ** fltNum;

console.log("Exercise 1: Numbers");
console.log("Integer:", intNum, "| Float=", fltNum);
console.log("Addition (intNum + fltNum)=", add);
console.log("Subtraction (intNum - fltNum)=", sub);
console.log("Multiplication (intNum * fltNum)=", mult);
console.log("Division (intNum / fltNum)=", div);
console.log("Modulus (intNum % fltNum)=", mod);
console.log("Exponentiation (intNum ** fltNum)=", exp);


let cmp = 10 > 5;
let x = 8;
let y = 12;

console.log("Is x > y?", x > y);
console.log("Is x <= y?", x <= y);
console.log("Is x == y?", x == y);
console.log("Is x != y?", x != y);

let a = true;
let b = false;

console.log("a AND b:", a && b);
console.log("a OR b:", a || b);
console.log("NOT a:", !a);

let p = 10;

console.log("\n--- Assignment Operators ---");
// a. +=
p += 5; 
console.log("After += 5:", p);

// b. -=
p -= 3; 
console.log("After -= 3:", p);

// c. *=
p *= 2; 
console.log("After *= 2:", p);

// d. /=
p /= 4; 
console.log("After /= 4:", p);

// e. %=
p %= 3; 
console.log("After %= 3:", p);