// ================= Topic: acync , callback hell , function overload ==================

// 01. callback hell => pyramide of doom

// let arr = [1,2,3,4,5];

// arr.forEach((num) => {
//     console.log(num);

// })

// Eid prepration..
// function eidPrepration(): void {
//   setTimeout(() => {
//     console.log("Weak up eraly");
//     setTimeout(() => {
//       console.log(" Take a shower");
//       setTimeout(() => {
//         console.log("Wear clean cloth");
//         setTimeout(() => {
//           console.log("Go for eid prayer");
//           setTimeout(() => {
//             console.log("Say eid mubarak");
//             setTimeout(() => {
//               console.log("Eid sweets");
//               setTimeout(() => {
//                 console.log("Distribute Eidi");
//                 setTimeout(() => {
//                   console.log("Sleep");
//                 }, 1000);
//               }, 1000);
//             }, 1000);
//           }, 1000);
//         }, 1000);
//       }, 1000);
//     }, 1000);
//   });
// }

// eidPrepration();

// 02. async and await

// let prepareforeid = async () => {
//     let delay = (time : number) => {
//        return new Promise(resolve => {
//          return setTimeout(resolve , time)
//        })
// }

// }

// let prepareforeid = async () => {
//   let delay = (time: number) =>
//     new Promise((resolve) => setTimeout(resolve, time));
//   delay(1000);
//   console.log("Weak up eraly");
//   await delay(1000);
//   console.log(" Take a shower");
//   await delay(1000);
//   console.log("Wear clean cloth");
//   await delay(1000);
//   console.log("Go for eid prayer");
//   await delay(1000);
//   console.log("Say eid mubarak");
//   await delay(1000);
//   console.log("Eid sweets");
//   await delay(1000);
//   console.log("Distribute Eidi");
//   await delay(1000);
//   console.log("Sleep");
// };
// prepareforeid();



// 03. function overload

// function sum(a : number , b : number) : number;
// function sum(a : string , b : string) : string;
// function sum(a : boolean , b : boolean) :boolean;

// function sum(a : any , b : any) : any{
//     return a + b
// }

// console.log(sum(5,6));
// console.log(sum("kiran" , "wahid"));
// console.log(sum(true, true));



function greet( param1 : string , param2 : string) : string | number
function greet( param1 : number , param2 : string) : string | number
function greet( param1 :  number , param2 : boolean) : boolean | number
function greet( param1 : string , param2 : number , param3 ?: boolean) :| string | boolean;

function greet(param1 : unknown , param2 : unknown , param3 ?: unknown) : number | string | boolean{
    return `${param1} ${param2} ${param3 ?? 0}`
}



console.log(greet(1 , "hello"));
console.log(greet("kanwal" , 2));
console.log(greet(4,true));
