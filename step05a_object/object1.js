// =================== Topic: Object =====================
// type alias;
// union type;
// index signature;
// optional properties
// nested object
// type personDetails = {
//     name : string,
//     age : number,
//     hobbies : string[],
//     school ?:{
//         name : string,
//         class : number,
//         location : string[]
//     },
//      [property:string] : any,
// };
// // we can store function number , boolean, string , object , arrays , inside object
// const person1 : personDetails = {
//     name : 'kiran',
//     age : 24,
//     hobbies : ['reading','coding','books'],
//    school:{
//     name:'faqaleet education system',
//     class : 10,
//     location : ['karachi','rasheedabad'],
//    },
//    skill : ['speaking english','art'],
//    id : 21,
//    isMarried : false,
// }
// console.log(person1);
// methods := 
// const person2  = {
//     name : 'muskan',
//     age : 23,
//     hobbies : ['reading','backing','stiching'],
//   greet : function () {
//     return ` Hello ${this.name}`
//   }
// };
// console.log(person2,person2.greet());
// interface is only for object
// type alias is for arrays, variables and objects;
// type alias {
// type forAll = string | number | boolean | string[]
// let car : forAll = 'toyota';
// let fruits : forAll = ['apple','mango','banana']
//}
// interface
// interface student {
//     name : string;
//     age : number;
//     hobbies : string[];
//     greet ? : any;
//     skill : string[]
//     [key : string] : any;
// }
// interface student {
//     name : string;
//     age : number;
//     hobbies : string[];
//     greet ? : any;
//     [key : number] : any;
// }
// const person2 : student = {
//     name : 'muskan',
//     age : 23,
//     hobbies : ['reading','backing','stiching'],
//     skill : ['english','urdu'],
//     greet : function(){
//         return `Hello ${this.name}`
//     }
// }
// difference between interface and type alias
// interface can merge
// type alias can not merge
// we can apply two types on a singal object weith intersection "&"
// we can extend interface
// type info1 = {
//     name : string;
//     id : number,
// }
// type info2 = {
//  age : number
// }
// let person : info1  & info2= {
//     name : 'kiran',
//     id : 1234,
//     age :24,
// }
// interface Student1 {
//         name : string;
//         age : number;
//         hobbies : string[];
//         greet ? : any;
//         skill : string[]
//         [key : number] : any;
//     }
//     interface Student2 extends Student1 {
//         name : string,
//         age : number,
//     }
//     const person2 : Student1 = {
//     name : 'muskan',
//     age : 23,
//     hobbies : ['reading','backing','stiching'],
//     skill : ['english','urdu'],
//     greet : function(){
//         return `Hello ${this.name}`
//     }
// }
// =============== enum ===============
var TraficLightColor;
(function (TraficLightColor) {
    TraficLightColor["red"] = "Red";
    TraficLightColor["green"] = "Green";
    TraficLightColor["yellow"] = "Yellow";
})(TraficLightColor || (TraficLightColor = {}));
//TraficLightColor.green = "" // Error:= Cannot assign to 'green' because it is a read-only property.
// console.log(TraficLightColor.green);
console.log(TraficLightColor["yellow"]);
