"use strict";
// ================= Topic: step05a_objects ==================
Object.defineProperty(exports, "__esModule", { value: true });
var module1_1 = require("./module1");
// object :-
// interface 
// type alias
// type alias
// type User = {
//     name : string,
//     id : number,
//     age : number,
//     hobies : string[],
//     adress : any,
//     sayHello : string,
// }
// object can store alot of data types;
// let user : User = {
//     name : 'kanwal', // string
//     age: 24, // number
//     id : 2468, // number
//     isStudent : true, // boolean
//      hobbies : ['cricket','coding','reading'],
//      address: {
//         country : 'Pakistan',
//         city : 'Karachi',
//         street : 9
//      },
//      sayHello : function(name : string ) {
//          return ` Hello ${name}`
//         //return ` Hello ${this.name}`
//      }
// }
// // console.log(user.sayHello('kiran'));
// user.name = 'kiran wahid'
// console.log(user);
// console.log(user.sayHello('muhammad'));
// console.log(user["address"]);
// console.log(user.name);
// type PersonInfo1 = {
//     name : string,
//     age : number,
//     maritalStatus ?: boolean,
// }
// type PersonInfo3 = {
//     name : string,
//     age : number,
//     maritalStatus : boolean,
// }
// type PersonInfo2 = {
//     rollNo : number,
//     class : number,
//     hobbies : string[],
// }
// let person1 : PersonInfo1  & PersonInfo2 = {
//     name : 'kiran',
//     age : 24,
//     maritalStatus : false,
//     rollNo : 24,
//     class : 12,
//     hobbies : ['cricket','coding','reading']
// }
// type PersonInfo1 = {
//     name : string,
//     age : number,
//     maritalStatus ?: boolean,
//      [key : string] : any
// }
// let person1 : PersonInfo1 = {
//     name : 'kiran',
//     age : 24,
//     id : 2468,
//     isStudent : true
// }
// type shelf  = [string,number,boolean]
// let array : shelf = ['kiran',24,true]
// type num =  number | string
// let number : num = 67;
// number = '98'
// interface Person2 {
//     name : string,
//     age : number,
//     id : number ,
//     [key : string] : any
// }
// interface Person1 extends Person2 {
// favouritColor : string,
// isStudent : boolean,
// }
// let person1 : Person2 = {
//     name : 'kanwal',
//     age : 25,
//     id : 1,
//     hobbies : ['coding','reading'],
//     favouritColor : 'blue',
//     isStudent : true
// }
var sum = module1_1.num1 + module1_1.num2;
console.log(sum);
console.log((0, module1_1.add)(20, 30));
// let subtract =  async function (num1 : number , num2 : number) {
//     return num1 - num2
// }
// await subtract(20,5)
