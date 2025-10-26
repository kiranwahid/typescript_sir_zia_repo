"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// ============== Topic: Step03_Modules ================
var first_1 = require("./first");
var first_2 = require("./first");
// import { myName } from "./first";
// import { obj } from "./first";
// import a from './first';
// import {b,c as d} from './second'
// console.log(a + b + d);
console.log((0, first_1.default)(4, 6));
console.log(first_2.myName);
console.log(first_2.favouritFruits);
console.log(first_2.obj);
console.log(first_2.obj.name);
