// ================ topic: step10_tuples ====================


// let myTuple : [string , number , boolean];

// myTuple = ["kiran" , 24 , true] // its fine


// // var tuple: [number, string] = [1, "bob"];
// // var secondElement = tuple[0]; 
// // console.log(secondElement);


// console.log(myTuple[1]);
// console.log(myTuple);

// myTuple = [24 , true , "abc"] // throw an error

// myTuple = ["kiran" , 24 , true];

// console.log( "orignal : " , myTuple);

// myTuple[0] = "kanwal";
// myTuple[1] = 26;
// myTuple[2] = false
// console.log("modified : " , myTuple);




// // define our tuple
// let myTuple: [number, boolean, string];
// // initialize correctly
// myTuple = [10 ,  true , "Ten" ]
// // We have no type safety in our tuple for indexes 3+
// myTuple.push("dus")
// console.log(myTuple);


// readonly....


// let myTuple: readonly [number, boolean, string];
// // initialize correctly
// myTuple = [10 ,  true , "Ten" ]

// myTuple.push("good") // Property 'push' does not exist on type 'readonly [number, boolean, string]'



// function getTuple() :[string , number ]{
//     return  [" Helllo" , 20]
// }

// function printTuple(tuple : [string , number]) {
//     console.log(`String Value : ${tuple[0]}`);
//     console.log(`Number Valu : ${tuple[1]}`);
     
// }

// let myTuple = getTuple();
// printTuple(myTuple)


// ============= Optional Parameters ===============

// let myTuple : [string , number?];
// myTuple = ["Kiran"];
// console.log(myTuple);

// myTuple = ["kiran" ,  10];
// console.log(myTuple);


 
// ============= Rest Element ===============

// let myTuple : [string , ...number[]];
// myTuple = ["kiran" , 1,2,3]
// console.log(myTuple[2]);




// const person = {fname:"John", lname:"Doe", age:25};
// let text = "";
// for (let x in person) {
//   text += person[x];
// }







// type studentDetail = {
//     name : string , age : number , isStudent : boolean
// }




// let personInfo : any = {
// name : "kiran",
// age : 23,
// isStudent : true
// }
// for (let keys in personInfo){
//     console.log(personInfo[keys]);
//     // console.log(`${keys} : ${personInfo[keys]}`);
    
// }














