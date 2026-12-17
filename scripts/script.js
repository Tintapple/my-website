// This is a single comment and is ignored by the browser

/*
This is a 
multi-line comment and is also ignored by the browser
*/

// console.log('Hello, World!'); // Same as the print() function in Python. It prints to the console, which is useful for debugging.
// console.warn('be careful')
// console.error('this is an error')

// console.log('Tin Thai, I am 16 years old')
// console.warn('Tin Thai has to leave school at 2:30 pm on september 18, 2026')
// console.error('Tin Thai has to get a vaccine shot')

//strings
// console.log("10")
// console.log("portland High school")

// Numbers
// console.log(10)
// console.log(3.14)

// Booleans
// console.log(true)
// console.log(false)

// checking data types using "typeof" operator
// console.log(typeof 10)
// console.log(typeof "hello")
// console.log(typeof true)

// Variables are used to store values for later use
// must choose "let"(the val may change) or 
// "const"(the val will not change)

// const schoolName="portland High School"
// let middleSchool="King Middle School"

// console.log(schoolName)
// console.log(middleSchool)

// schoolName="Deering High School"
// middleSchool="Lincoln Middle School"

// console.log(schoolName)
// console.log(middleSchool)

// Interactive User Input

// alert(message)

// Arithmetic Operators
// Basic Operators: +, -, *, /
//Modulus Operator: % (Remainder after dividing A by B)
//Exponents: a ** b (a raised to the power of b)
//Increment: (++) & Decrement (--): Quick +1 or -1 operations.
//Concatenation and Template Literals:
    // Concatenation: a method for combining strings by adding them
// const userName='Sam';
// const userAge=16;
// const favSubject='Math';

// //Method 1: Concatenation
// const message= "Hello, my name is " +userName+ " and I am " +userAge+ " years old. My favorite subject is " +favSubject+ ".";
// console.log(message);

// //Method 2: Template Literals
// const message2=`Hello, my name is ${userName} and I am ${userAge} years old. My favorite subject is ${favSubject}.`;
// console.log(message2);

// // multi line string without \n
// const bio=`
// === USER PROFILE ===
//     name: ${userName}
//     age: ${userAge}`
// console.log(bio);

//Prompt
//Bill and Tip Calculator
// const bill=Number(prompt("Enter the bill amount: "));
// const tip=Number(prompt("Enter the tip percentage: "));
// tipAmount=(bill*tip)/100;
// totalAmount=bill+tipAmount
// console.log(totalAmount)

// JavaScript functions//
// Standard Functions


// Temp Converter
// const temp_converter = (tempf)=>{
//     const math=(tempf-32)*(5/9)
//     return math}

// const convert_temp1=temp_converter(212)
// const convert_temp2=temp_converter(68)
// console.log('The converted temperature is: '+convert_temp1+'°C')
// console.log('The converted temperature is: '+convert_temp2+'°C')

// // Distance Convertor
// const milesToKm = (miles) => {
//     const math=miles*1.609
//     return math
// }
// const fiveMilesToKm=milesToKm(5)
// const twentySixPointTwoMilesToKm=milesToKm(26.2)
// console.log('5 miles is equal to: '+fiveMilesToKm+' km')
// console.log('26.2 miles is equal to: '+twentySixPointTwoMilesToKm+' km')

// // Shipping calc
// function calculateTotalCost(itemCost, shippingCost, taxRate){
//     const tax=itemCost*taxRate
//     const totalCost=itemCost+shippingCost+tax
//     return totalCost
// }

// const totalCost1=calculateTotalCost(50, 8, 0.06)
// console.log('The total cost is: $' + totalCost1.toFixed(2))

// Arrays=lists in python
// To get the last index do length-1
// // .push=append
// myPlaylist=['song1','song2','song3','song4']
// console.log(myPlaylist)
// console.log(myPlaylist.length)
// console.log(myPlaylist[0])
// console.log(myPlaylist[2])
// console.log(myPlaylist[myPlaylist.length-1])
// myPlaylist.push('song5')
// myPlaylist.unshift('song0')
// console.log(myPlaylist)
// console.log(myPlaylist.length)
// removed=myPlaylist.pop()
// console.log(removed)
// myPlaylist[1]='new song'
// console.log(myPlaylist)

// Standard for loop
const test_scores=[88,94,76,100,82,91]
for (let i = 0; i<test_scores.length; i++){
    console.log("Scores:", test_scores[i], '%')}
let total_scores=0
let avg_score=0
for (let i=0; i<test_scores.length; i++){
    total_scores+=(test_scores[i])
}
avg_score+=(total_scores/test_scores.length)

console.log('total_scores:',total_scores,'%',
    'Avg Scores:', avg_score,'%'
)
let highestScore=0
for (let i = 0; i<test_scores.length; i++)
    {if (test_scores[i]>highestScore) highestScore=test_scores[i]}
console.log('Highest Score:',highestScore,"%")