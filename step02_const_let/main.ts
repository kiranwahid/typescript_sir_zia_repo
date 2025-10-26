// ============== Topic: Step02_Const_Let ===============


// --------------- Const ---------------

//use const where variable values do not change
const a = 5;
const b : number = 33;
const c ="best";
console.log(a);
console.log(b);
console.log(c);


// ================== Let ==================~

//I suggest use let instead of var everywhere, 
//becuase let has blocked scope
// if (true) {
// 	let z = 4;
// 	//use z
// }
// else {
// 	let z = "string";
// 	//use z
// }
// console.log("let: " + z);// Error: z is not defined in this scope



// let and const => block scoped variabls:

// global scoped variables:

// let myName = 'kiran'
// {
//   let myName = 'kiran'
// }


// let sayHello = function (name : string) {
//     return  ` Hello ${name}`

// }
// console.log(sayHello('kiran'));



// function runTask() {
    
// let myName = 'kiran';
// const myAge = 24;
// var hobbies = 'coding'; // variabls declared with vae can not be
//                         // accessed out side of functional block.

// }
// myName 
// myAge
// hobbies


// if (true) {
    
// let myName = 'kiran';
// const myAge = 24;
// var hobbies = 'coding'  // variabls declared with vae can be accessed out side of if blocks.
// }


// myName 
// myAge
// hobbies


let myHobbies : string[] = ['coding','cocking','reading']; // global scope
{
    // local scope
  let myColor :string = 'blue'
  myHobbies
  console.log(myColor);
  console.log(myHobbies);
  
  
}






