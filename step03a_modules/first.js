"use strict";
// let a = 20;
Object.defineProperty(exports, "__esModule", { value: true });
exports.obj = exports.myName = exports.favouritFruits = void 0;
// export default a;
exports.default = add;
function add(num1, num2) {
    return num1 + num2;
}
;
// export let favouritFruits :string[] = ['banana','apple','mango','orange']
// export let myName = 'kiran';
// export let obj = {
//     name : 'kiran',
//     age : 24,
// }
// expot default can be only one:-
// Normal export // multi export
// export we can import our variable with second name using as keyword
var favouritFruits = ['banana', 'apple', 'mango', 'orange'];
exports.favouritFruits = favouritFruits;
var myName = 'kiran';
exports.myName = myName;
var obj = {
    name: 'kiran',
    age: 24,
};
exports.obj = obj;
