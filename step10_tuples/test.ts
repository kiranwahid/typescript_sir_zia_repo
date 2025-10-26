// question no 1

// let person : [string , number , boolean];
// person = ["kiran" , 24 , true];
// console.log(person);


// question no 2


// let coordinates : [number , number ,string];
// coordinates = [45 , 76  , ' number '];



// question no 3

// let student : [string , number , string[]];
// student = ["kiran" , 80 , ["html" , "css" , "javascript"]];
// console.log(student);



// question no 4


// let Product : [string , number , boolean] = ["cokies" , 50 , true];
// console.log(Product);



// question no 5

// const address : [string , number , string , string] = ["labour square" , 338 , "karachi" , "pak"];
// console.log(address);



// question no 6



// function printTuple(number : [number , number]) : number{
//     return number[0] + number[1]
// }
// console.log( printTuple([5,6]));


// question no 7

// function getTuple(myTuple : [string , number]): [string , number] {
//     return [myTuple[0].toUpperCase() , myTuple[1] * 2]
// }


// question no 8

// let rectangle :[number , number , string] = [5 , 6 , "blue"]

// function area(rec : [number , number , string]) : number {
//     return rec[0] * rec[1]
// }

// console.log(area(rectangle));


// console.log(getTuple(["kiran" , 6]));




// question no 9

let personData : [string , number , string[]] = ["abc" , 20 , ["coding" , "cooking" , "reading"]]

function getPersonInfo(person : [string , number , string[]]) :string{
    return person[2].join(",")
}


console.log(getPersonInfo(personData));



// question no 10

let book : [string , string , number] = ["jannat kay patty" , "nimrah ahmed" , 100];

function summary(novel : [string , string , number]) : string {
    return ` novel : ${novel[0]} auther : ${novel[1]} total page : ${novel[2]} `
}

console.log(summary(book));







// let leteralType : "kiran" | 200 | true