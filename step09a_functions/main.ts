// =========================== Topic: Names =============================

// 01. function
// 02. function expression
// 03. function declaration
// 04. hoisting
// 05. arrow function
// 06. anonymous function
// 07. scope
// 08. global and local scope
// 09. parameters
// 10. return
// 11. lexical scope
// 12. rest parameters
// 13. optional perameters
// 14. async function

// ===================== 01: function =========================

// function is used to perform a multiple task | reuseable block of code | code readablity | clean code
//// 03. function declaration
// 09. parameters
// 10. return
// function sum(num1: number, num2: number) : number { 
//    return  num1 + num2

// }

// console.log(sum(7,7));



// // 13. optional perameters
// function sum(num1: number , num2 ? : number) : number { 
//     if (num2) {
//         return num1 + num2
//     }else{
//         return num1
//     }
 
//  }
 
// //  console.log(sum(7));

// console.log(sum(7,3));



// default parameters

// function greetUser(name : string = 'user') {
//     return `Hello ${name} welcome our website`
// }

// console.log(greetUser());
// // console.log(greetUser('kiran'));



// =================== rest parameters ====================

// function add(num1 : number, ...num2 : number[]) {
//     return num1  +  num2[3]
// }
// console.log(add(2,4,6,8,7));



// let myarray = [1,2,3,4,5];
// myarray.forEach((value,index,array) =>{
// console.log(`value: ${value} index: ${index} Array: ${array}`);

// })


// ================== expression function ==================


// let sub = function (a : number , b : number) : number {
    
//     return a - b
// }


// console.log(sub(7,3));


// ========================= hoisting ====================== 
// hoisting hum function declaration sy kar sekty h function expression k sath nai

// console.log(greetingUser('kiran'));
// function greetingUser(user : string) {
//     return `Hello ${user} hope! you did enjoy.`
// }




// ====================== Arrow Function ==========================

// const subtract = (num1 : number , num2 : number) => {
//     return num1 - num2
// };
// console.log(subtract(9,7));



// ================ Annonymous Function ======================

// let array : string[] = ['apple','banana','orange','mango','grapes']
// array.forEach(fruit => console.log(fruit))
// const sub = function(num1 :number , num2 : number){
//     return num1 - num2;
// }

// console.log(sub(10,7));
// (
    
// (num1 : number) => console.log(num1 * num1)
// )(6) // self invoking






// ================ Async Function ======================

// let myName = 'kiran'
// if (true) {
// //    console.log(myName);
    
// let myName = 'kiran' // Cannot find name 'myName'. Did you mean 'name'?
// }

// console.log(myName);





// local// global/lexical scope
// if (true) {
  
//     let myName = 'kiran';

//     if (true) {
        
//     // let myName = 'kiran';
        
//     console.log(myName);
//     }
//     // console.log(myName);
    
// }

// synchronous:= code run line by line;
// asynchronous code does not run line by line;



// const multiple = async function () {
    
// }


// function sum(a : number , b : number) : number {
    
//     let add = a + b;
//     return add

// }

// let check_result = sum(10,5);
// console.log(sum(8,2));
// console.log(sum(5,8));


// console.log(`\n Sum of a and b is = ${check_result}`);







// // function expression
// const subtract = function(num1 : number , num2 : number) : number{
//     return num1 - num2
// }

// console.log(subtract(30,5));




// // function hoisting with function expression
// // function bnanay sy pehly run kar diya
// // function expression k sath hoisting allow nai karta
// console.log(subtract(30,5)); // Block-scoped variable 'subtract' used before its declaration.ts(2448)
// // main.ts(201, 7): 'subtract' is declared here.
// const subtract = function(num1 : number , num2 : number) : number{
//     return num1 - num2
// }






// function hoisting with function declaration
// function bnanay sy pehly run kar diya

// console.log(mul(7,7));
//  function mul(num1 : number , num2 : number) : number{
//     return num1 * num2
// }


// arrow function 

// let div = (num1 : number , num2 : number) => num1 / num2;
// console.log(div(25,5));

// annonymous function

// let arr = ['a','b','c','d','e'];

// arr.forEach((print) => {
//     console.log(print)
// }
// )


// let myname = 'kiran';

// let myAge = 24;

// if (true) {
//     // let myname = 'kiran wahid';
//     myname = 'kiran wahid hussain';
//     let myHeight = 5;
// }

// console.log(myname);
// console.log(myHeight);// Cannot find name 'myHeight'





// async function..... line by line nai chalta

// synchronous code;// aly galine by line ch


// const sum = async function(num1 : number , num2 : number){
//     return num1 + num2
    
    
// }


// let sum = 0 
// let n = 5
// for (let i = 0; i < n; i++) {
//  sum += (i + 1)
    
// }

// console.log(i);

// console.log(sum(6,4));


// console.log(await sum(7,4));












//Note: All parameters are required

// //Named function
// function add(x: number, y: number): number {
//     return x+y;
// }

// //Anonymous function
// let myAdd1 = function(x: number, y: number): number {
// 				return x+y;
// };

// //Anonymous function with explict type
// let myAdd2: (x:number, y:number)=>number = 	function(x: number, y: number): number {
// 												return x+y;
// 											};

// //type names dont matter
// let myAdd3: (baseValue:number, increment:number)=>number = 	function(x: number, y: number): number {
// 																return x+y;
// 															};
// //Lambda functions
// let myAdd4 = (a : number, b : number) => a + b;
// //output will be: var myAdd4 = function(a : number, b : number) {return a + b};

// type GreetFunction = (a: string) => void;
// function greeter(fn: GreetFunction) {
// 	//....
// }
