//if statements & case
const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
rl.question("enter temperature: ", (userInput) => {
    let temp = Number(userInput);
if 
    (temp < 0) {console.log("It's freezing!");} 
else if 
    (temp >= 0 && temp <= 15) {console.log("It's cold.");} 
else if 
    (temp >= 16 && temp <= 25) {console.log("It's mild.");} 
else if 
    (temp > 25) {console.log("It's warm.");}
    else if(isNaN(temp)) {console.log("Invalid temperature.");}
    rl.close();
});


switch (true) {
    case (temp < 0):
        console.log("It's freezing!");
        break;
    case (temp >= 0 && temp <= 15):
        console.log("It's cold.");
        break;
    case (temp >= 16 && temp <= 25):
        console.log("It's mild.");
        break;
    case (temp > 25):
        console.log("It's warm.");
        break;
    default:
        console.log("Invalid temperature.");
}

const readline = require('readline');
const rl2 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
rl2.question("Enter number: ", (userInput) => {

let Num =  Number(userInput);;
if 
    (Num % 2 === 0 && Num % 3 === 0) {console.log("Divisible by both.");} 
else if 
    (Num % 2 === 0) {console.log("Divisible by 2.");}
else if 
    (Num % 3 === 0) {console.log("Divisible by 3.");}
 else 
    {console.log("Not divisible by 2 or 3.");}
    rl.close();
});

switch (true) {
    case (Num % 2 === 0 && Num % 3 === 0):
        console.log("Divisible by both.");
        break;
    case (Num % 2 === 0):
        console.log("Divisible by 2.");
        break;
    case (Num % 3 === 0):
        console.log("Divisible by 3.");
        break;
    default:
        console.log("Not divisible by 2 or 3.");
}


//For loops
let forCount = "";
for (let i = 1; i <= 10; i++) 
    {
      forCount += i + " ";
    }
        console.log("Numbers 1 - 10:", forCount);

let forEvens = "";
for (let i = 2; i <= 20; i += 2) 
    {
      forEvens += i + " ";
    }
        console.log("Evens 1 - 20:", forEvens);

let forSum = 0;
for (let i = 1; i <= 100; i++) 
    {
        forSum += i;
    }
        console.log("Sum 1 - 100:", forSum);

const numbers1 = [1, 2, 3, 4, 5];
for (let i = 0; i < numbers1.length; i++) 
    {
     console.log(numbers1[i]);
    }

const numbers2 = [3, 7, 2, 5, 10, 6];
let max = numbers2[4];
for (let i = 1; i < numbers2.length; i++) 
    {
     if (numbers2[i] > max) 
        {
        max = numbers2[i];
        }
    }
console.log("Largest number in array:", max);


//While loops
let wCount = "";
let wI = 1;
while (wI <= 10) 
    {
    wCount += wI + " ";
    wI++;
    }
console.log("Numbers 1 - 10:", wCount);

let evnNum = "";
let wJ = 2;
while (wJ <= 20) 
    {
    evnNum += wJ + " ";
    wJ += 2;
}
console.log("Evens 1 - 20:", evnNum);


let wSum = 0;
let wK = 1;
while (wK <= 100) {
    wSum += wK;
    wK++;
}
console.log("Sum 1 - 100:", wSum);

let wMults = "";
let wM = 5;
while (wM < 50) {
    if (wM % 5 === 0) {
        wMults += wM + " ";
    }
    wM++;
}
console.log("Multiples of 5 below 50:", wMults);


//Do While loops
const readline = require('readline/promises');
const { stdin: input, stdout: output } = require('process');
const rl3 = readline.createInterface({ input, output });

async function runExercises() 
{
    let count = 1;
    let numbersOutput = "";
    do 
    {
        numbersOutput += count + " ";
        count++;
    } 
    while (count <= 10);
    console.log(numbersOutput);

    let currentNum = 1;
    let totalSum = 0;
    do 
    {
        totalSum += currentNum;
        currentNum++;
    } 
    while (currentNum <= 100);
    console.log("The total sum is:", totalSum);

let userInput;
    do 
    {
        let answer = await rl.question("Please enter a number greater than 10: ");
        userInput = Number(answer);
        
    if (isNaN(userInput) || userInput <= 10) 
        {
            console.log("Try again.");
        }
    } 
    while (isNaN(userInput) || userInput <= 10);
    console.log("Great! valid number:", userInput);

    const trgtNum = 8;
    let userGuess;
    do 
    {
        let answer = await rl.question("Guess number between 1 and 10: ");
        userGuess = Number(answer);
        if (userGuess !== trgtNum) {
            console.log("try again!");
        }
    } 
    while (userGuess !== trgtNum); 
    console.log("Correct guess!.");
    rl3.close();
}
runExercises();