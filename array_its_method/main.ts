// ================== Topic: Array and its method ==================
// //string array
// let fruits:string[] = ["apple" , "orange" , "mango" , "grapes"]
// console.log(fruits);

// //number array
// let num:number[] = [1,2,3,4,5];
// console.log(num);

// // boolean array
// let bool : boolean[] = [true , false];
// console.log(bool);

// //  nested array
// // multi dimentional array
// let nested_arr1:number[][]  = [[1,2,3], [4,5] , [6,7,8] , [9,10]];
// console.log(nested_arr1[2][2]);

// // nested mix array
// let nested_arr2:(number[] | string[] | boolean[])[] = [[1,2] ,["apple" ,"banana"] , [true , false]];
// console.log(nested_arr2[2][0]);

// // mixed array
// let mix_arr  = ["kiran" , 24 , true];
// console.log(mix_arr);
// console.log(typeof mix_arr);


// storing object in array

// let objArray = [
//   {
//     name: "kiran",
//     age: 24,
//   },
//   {
//     name: "muskan",
//     age: 23,
//   },
// ];

// console.log(objArray[0]);
// console.log(objArray[0].name);


//  let fruits:string[] = ["apple" , "orange" , "mango" , "grapes"]

//  let array : string[] = ["kiwi" , "watermelon" , "leechy"]

//  console.log(...fruits , ...array);
 
//  console.log(fruits.concat(array));
 


// let fruits:string[] = ["apple" , "orange" , "mango" , "grapes"]
// fruits.forEach((value:string) =>{
//     console.log(value);
    
// } )


// let fruits:string[] = ["apple" , "orange" , "mango" , "grapes" , "kiwi"]
// let filter = fruits.filter((value) => value.length === 4);
// console.log(filter);




//  let fruits:(string | number | boolean) []= ["apple" , "orange" , 1,2,3 ,true , false ,  "mango" , "grapes"];

//  let filter = fruits.filter((value) => {
//     return typeof value === "boolean" 
//  })

//  console.log(filter);


// let fruits : string[] = ["🍎" , "🍌" , "🍇 " , " 🍍 " , " 🍉"];

// // console.log(fruits);
// let join = fruits.join(" * ");
// console.log(join);


// =============== push method() ==================

 let fruits : string[] = ["🍎" , "🍌" , "🍇 " , " 🍍 " ];

console.log("\n");


 console.log("Bfore: " , fruits);
 

//  fruits.push( " 🍉")
//  console.log("\n");
 

//  console.log("After: " , fruits);
 
// // ===================== pop method() ======================

// let fruits : string[] = ["Apple 🍎" , " Banana 🍌" , " Grapes 🍇 " , "  Pinapple 🍍 " ];

// console.log("\n");

//  console.log("Bfore: " , fruits);

//  let remove = fruits.pop( )
//  console.log("\n");
 
//  console.log("After: " , fruits);

//  console.log("\n");
//  console.log("Removed value: " , remove );
 
 



// ===================== pop method() ======================

// let fruits : string[] = ["Apple 🍎" , " Banana 🍌" , " Grapes 🍇 " , "  Pinapple 🍍 " ];

// console.log("\n");

//  console.log("Bfore: " , fruits);

//  let remove = fruits.reverse()
//  console.log("\n");
 
//  console.log("After: " , fruits);


// let fruits :any[][] = [["Apple" ,"Banana"] , [1 , 2] , [true , false]];

// // fruits[0][0] = "grapes"
// fruits[1].push(10)
// console.log(fruits);

 
 

// let num:number[] = [10,9,8,7,6,5,4,3,2,1];
// let mix:(string | number)[] = [1,4,7,9,2,10,6 , "a" , "d ", "e" , "b ", "c"]

// console.log("Before sort: " , mix);

// let sort = mix.sort()

// console.log("After sort: " , sort);

// let $_num: number[] = [4 , 2, 5 , 1 , 3 , 6 , 10 ,9 ,7 ,8]

// let sort = $_num.sort((a,b) => (b - a))
// console.log(sort);


// let $_num: number[] = [4 , 2, 5 , 1 , 3 , 6 , 10 ,9 ,7 ,8]

// let sort = $_num.sort((a,b) => (a - b))
// console.log(sort);

// b - a reverse sort use one return staement at a time
// a - b // return sort

// // ============== sfift method() =================


// let num:number[] = [0,1,2,3,4,5];

// console.log("Before unshift: " , num);

// let sort = num.shift()

// console.log("After shift: " , sort);





// // ============== map method() =================


//  let num1:number[] = [1,2,3,4,5];
//  console.log(num1);
// let square : number [] = num1.map((sqr) => sqr * sqr )
// console.log(square);

// let num1:string[] = ["kiran" , " muskan" , "mehak" , "kanwal"];
// let greeting = num1.map(name => ` Hello  , ${name}`)
// console.log(greeting);


// ================ reduce method() ==============

let num:number[] = [1,2,3,4,5];
let reduce = num.reduce((accumulated , current) => accumulated + current)
console.log(reduce);











// ============== unsfift method() =================


// let num:number[] = [0,1,2,3,4,5];

// console.log("Before unshift: " , num);

// let unshift = num.unshift(10)

// console.log("After shift: " , num);

// console.log(unshift);



// let a = "p";
// a = 19

// var a = 5;
// a = 9;
// console.log(a);

// let myType = {
//     name : "zia",
//     id : 1
// };
// myType = {id : 2  , name : "tom"};
// myType = {id : 3  , name : "mike" , gender : false};

// let array : Array<number> = [1,2,3]
// let array1 : number[] = []

// let array3 = new Array[number]
 


//  let myType : any = {name : "zia",id : 1};
// myType = {id : 2  , name : "tom"};
// myType = {id : 3  , name : "mike" , gender : false};
// myType = {id : 4 , gender : false};


// enum Color {Red = 1 , Green , Blue}
// var colorName : string = Color[2]
// console.log(colorName);



// function buildName(firstName: string, ...restOfName: string[]) {//Named function with Rest parameters
// 	return firstName + " " + restOfName.join(" ");
// }

// var employeeName = buildName("Joseph", "Samuel", "Lucas", "MacKinzie");




//anonymous function type with Rest parameters
// var buildNameFun: ( ...rest: string[],  fname: string)=>string =
// function ( ...restOfName: string[] , firstName: string) {
// 	return firstName + " " + restOfName.join(" ");
// }
// console.log(buildName("khan" , "zia" ,"u"));


// var x : any = "tom";
// if (typeof x ==="string") {
//     console.log(x.length);
    
// }
// x.unknown()

// function addWithUnion(arg1 : string | number | boolean) : string | number | boolean {
//     if (typeof arg1 === "string") {
//         return arg1
//     }


// }


// var a :{foo : number} ;
// var a1 = {foo:1 , baz:2}
// a = a1

// let x:{id :number ,[name1 : string]}

// let c = ((a,b) => ++a)(1,2)
// console.log(c);


// type CallbackWithString = (string) => void
// function usingCallback(f:CallbackWithString) {
//     f("this is a string")
// }

// console.log(usingCallback());

// interface Animal {
//     name : string;
// }


// interface Cat extends Animal{
//     meow()
// }

// function isCat(a : Animal):a isCat{
//     return true
// }
// var x : Animal;
// if(isCat(x)){
//     x.meow()
// }










// if (true) {
// 	let a = 4;
// 	//use z
// }
// else {
// 	let a = "string";
// 	//use z
// }
// console.log(a)













