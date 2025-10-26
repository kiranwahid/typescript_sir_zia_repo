// =================== Topic: Function ======================

// function declaration 

// function sum(num1 : number , num2 : number) : number{
//  return num1 + num2
// }
// console.log(sum(9,1));
// console.log(sum(10,6));
// console.log(sum(20,20));


// default parameters...
// function greet(name : string = "kiran") {
//     return `Helli my name is ${name}`
// }

// console.log(greet());


// function greet(name : string  , age ? : number) {
//         return `Helli my name is ${name}
//         i am ${age ?? 20} years old`
//     }
    
//     console.log(greet("kirn" , 24));
    


// rest parameter....

// function introduction(name : string , age : number , ...info:unknown[]){
//     return  `Hello my name is ${name} and i am ${age} years old  and i love ${info.join(" ")}`
// }


// console.log(introduction("kiran" , 24 , "coding" , "reading" , "cooking"));





// ===================== Topic : Function and its type =========================

// 01. Function declaration


// console.log(`Function declaration hoisting: ${sum(7,1)}`);
// function sum(num1 : number , num2 : number) : number{
//     return num1 + num2
// }


// console.log(`Function declaration: ${sum(7,1)}`);


// // 02. Function expression

// let sub = function(num1 : number , num2 : number) : number{
//   return num1 - num2
// }

// console.log(`Function expression: ${sub(5,1)}`);



// value = "apple"
// console.log(value);

// var value



// arrow function

// let mul = (a : number , b : number) => a * b
// console.log(`Arrow function : ${mul(6,3)}`);



// anyonmous function

// IEFE(Immediately Invoked Function Expression)

// (
// (name : string) => `Hello ${name}`

// );console.log(("kiran"));


// callback function
// function sum(num1 : number , num2 : number  , showresult : () => void) : number{
//     let res = num1 + num2

//     return showresult(res)
// }


// console.log(sum(4,6) );
