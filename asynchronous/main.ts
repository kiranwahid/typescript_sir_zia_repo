// ========================= Topic:Name =========================

// import { time } from "console"
// import { resolve } from "path/posix";

// 01. Asynchronous
// 02. asycn await
// 03. callbacks
// 04. setTimeout
// 05. promises
// 06. resolve
// 07. reject
// 08. then
// 09. catch
// 10. try catch

// ==================  01. Asynchronous ====================

// 01. Asynchronous :- line by line code nai chalta

// setTimeout(() => {
//     console.log(1);

// },1000); // 1 second

//     console.log(2);
//     console.log(3);
//     console.log(4);

// setTimeout (() => {
//     setTimeout(() => {
//     console.log(1);

//     }, 2000);

//     console.log(2);

// }, 1000) // 2 sec

//     console.log(3);
//     console.log(4);

// function run(){}
// let sub = function(){}

// let sum = () => {

// }

// let array = [1,2,3];
// array.forEach((value , index) => console.log(value,index))

// async function return promise and Promise resolves and rejects:
// promise are pending
// promise is resolved
// promise is rejected

// import { rejects } from "assert";
// import { error } from "console";
// import { promises } from "dns";
// import inquirer from "inquirer";
// import { resolve } from "path";

// let usr_pin = 12345;

// let atm = await inquirer.prompt(
//     {
//         type: "number",
//         name: "pin",
//         message: "Enter your pin"
//     }
// );

// let promise = new Promise((resolve, reject) => {
//         if (usr_pin === atm.pin) {
//         resolve(console.log('correct pin'));
//     }
//     else {
//         reject(console.error('Invalid pin'))
// }

// });
// promise
// .then((resolve) =>{resolve})
// .catch((error) => {error})

// try{
//     console.log("hello");

// }catch(error){
//     console.error(`unexpected error: `)
// }



// Pyramid of doom or callback hell 

// function goPicnic(letsGo: () => void) {
//   setTimeout(() => {
//     console.log("lets prepare for picnic");

//     setTimeout(() => {
//       console.log("Cooking Food");

//       setTimeout(() => {
//         console.log("Food is ready");

//         setTimeout(() => {
//           console.log("Getting snacks");

//           setTimeout(() => {
//             console.log("Got snacks");

//             setTimeout(() => {
//               console.log("Paking bags");

//               setTimeout(() => {
//                 console.log("Bags packed");

//                 setTimeout(() => {
//                   console.log("Loading the car");

//                   letsGo();
//                 }, 1000);
//               }, 1000);
//             }, 1000);
//           }, 1000);
//         }, 1000);
//       }, 1000);
//     }, 1000);
//   });
// }

// goPicnic(() => {
//   console.log("Let's Go");
// });



// function add(num1 : number , num2 : () => number) {
//     return num1 + num2()
// }


// function num(){
//     return 8
// }

// console.log(add(4,num));



// this is simple callback
// function add(num1 : number , num2 : number) {
//     return num1 + num2
// }


// function number(num : number){
//     return num
// }

// console.log(add(4,number(7)));



// let preparePicnic = async function () {
//     let delay = (time: number) => new Promise((resolve) => setTimeout(resolve,time));
//     console.log("Lets prepare for picnic");
    
// await delay(1000); console.log("Cooking food");

// await delay(1000); console.log("Food is ready");

// await delay(1000); console.log("Getting snacks");

// await delay(1000); console.log("Got snacks");

// await delay(1000); console.log("Paking bags");

// await delay(1000); console.log("Bags packed");

// await delay(1000); console.log("Loading the car");

// await delay(1000); console.log("Let's go");

// };


// preparePicnic()


















// let preparePicnic = async function () {
    

// function delay(time : number){
//     return new Promise(resolve => setInterval(() =>{
//         resolve
//     }, time)
// );
// }

//     console.log("Lets prepare for picnic");
    
// await delay(1000); console.log("Cooking food");

// await delay(1000); console.log("Food is ready");

// await delay(1000); console.log("Getting snacks");

// await delay(1000); console.log("Got snacks");

// await delay(1000); console.log("Paking bags");

// await delay(1000); console.log("Bags packed");

// await delay(1000); console.log("Loading the car");

// await delay(1000); console.log("Let's go");

// };


// preparePicnic()


// class car {
//     name : string;
//     model : number;
//     brand : string;

//     constructor(name :string , model : number , brand : string){
//         this.name = name;
//         this.model = model;
//         this.brand =brand
//     }
// }





// let car1 = new car("Toyota", 2021, "Corrola");
// console.log(car1);


// let car2 = new car("Mehran", 2012, "Suzuki");
// console.log(car2);








// assignment time:
// console.log(`xxxxxxxxxxx Assignment by sir abdullah xxxxxxxxxxx`);

// create a interface for book details:
// interface book {
//     name: string,
//     author :{
//     name: string,
//     publisher: string,
//     }
//     price: number,
//     pages: number
// };

// create a object for book details:
// function mybook(book_details: book){
//     console.log(`Title: ${book_details.name} `);
//     console.log(`author: ${book_details.author.name} `);
//     console.log(`Published: ${book_details.author.publisher} `);
//     console.log(`page: ${book_details.pages}`);
//     console.log(`price: ${book_details.price}`);
// }
// let book_details: book = {
//     name: "Jannat Kay Pattey",
//     author: {
//         name: "Nimra Ahmed",
//         publisher: "2013",
//     },
//     pages: 864,
//     price: 2000,

// };
// mybook(book_details)





// // sync
// console.log(1);
// console.log(2);
// console.log(3);
// console.log(4);



// async

// setTimeout(() => {
//     console.log(1);
    
// }, 1000);
// console.log(2);
// console.log(3);
// console.log(4);



// function time(time : number) {
//     return time * 1000
// }



// setTimeout(() => {
//     console.log(1);
    
// }, time(4));
// console.log(2);
// console.log(3);
// console.log(4);




// let run = async  () =>{

//     await console.log(1);
//     await console.log(2);
//     await console.log(3);
//     await console.log(4);
    
// }


// run()
















