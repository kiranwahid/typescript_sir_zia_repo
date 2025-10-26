// ================ Topic: step09f_function_overloads ===================


// function multiply(a : number , b : number) : number;
// function multiply (a : string , b : number) : string;

// function multiply(a : any , b : any) : any {
//     if (typeof a === "number" && typeof b === "number") {
//         return a * b
//     }else{
//         return a.repeat(b);
//     }
// }

// console.log(multiply(4,5));
// console.log(multiply("two" , 5));



// function multiply(a : number , b : number) : number;
// function multiply (a: number[] , b ? : number) : number;
// function multiply(a : any , b : any) : any {
//     if (Array.isArray(a)) {
//         return a.reduce((acc, current) => acc + current , 0)
//     }else {
//         return a + b
//     }
    
// }

// console.log(multiply(4,4));
// console.log(multiply([1,2,4,3,]));



//its customary to order overloads from most specific to least specific
// function add(arg1: string, arg2: string): string;//option 1
// function add(arg1: number, arg2: number): number;//option 2
// function add(arg1: boolean, arg2: boolean): boolean;//option 3
// //this is not part of the overload list, 
// //so it has only three overloads
// function add(arg1: any, arg2: any): any {
//     return arg1 + arg2;
// }

// //Calling 'add' with any other parameter types would cause an error except for the three options
// console.log(add(1, 2));
// console.log(add("Hello", "World"));
// console.log(add(true, false));


















// //Note: All parameters are required

// //Named function
// function add(x: number, y: number): number {
//     return x+y;
// }

// //Anonymous function
// let myAdd1 = function(x: number, y: number): number { 
// 				return x+y; 
// };


// //Anonymous function with explict type
// let myAdd2: (x:number, y:number)=>number = 	function(x: number, y: number): number { 
// 												return x+y; 
// 											};

// //type names dont matter
// let myAdd3: (baseValue:number, increment:number)=>number = 	function(x: number, y: number): number { 
// 																return x+y; 
// 															};
// //Lambda functions															
// let myAdd4 = (a : number, b : number) => a + b;
// //output will be: var myAdd4 = function(a : number, b : number) {return a + b};

// type GreetFunction = (a: string) => void;




// for (let i = 0; i < 3; i++) {
//     for (let j = 0; j < 2 ; j++) {
//         console.log(`${i} Hello${j}`)
        
//     }
    
// }

// Write a TypeScript function greet(name: string): void that takes a name parameter and logs a personalized greeting message to the console.


// function greet (name : string):void {
// 	console.log(`Hello ${name}`);
	
// }


// greet("kiran")


// Define a function add(x: number, y: number): number that takes two numbers and returns their sum.


// function add(x : number , y : number) : number{
// 	return x + y
// }

// let sum = add(5,7)
// console.log(sum);


// Create a function sumNumbers(...nums: number[]): number that takes a variable number of numbers and returns their sum.

// function sumNumbers(...nums: number[]) : number{
//  return nums.reduce((acc , current) => acc + current,0)
// }

// console.log(sumNumbers(1,2,3,4,5));


// Write a function concatStrings(...strings: string[]): string that concatenates multiple strings into one.

// function concatStrings(...strings : string[]):string{
// 	return strings.join(' ')
// }

// console.log(concatStrings("kiran" , "wahid" ,"hussain"));


// Define a function getUserInfo(name: string, age?: number): void that takes a name parameter and an optional age parameter, and logs a message with the user's information.


// function getUserInfo(name : string ,age ? : number):void{
// 	let message = `Name : ${name}`
// 	if (age) {
// 		message +=  ` Age : ${age}`
// 	}
// 		console.log(message);
		
	
	
// }
// getUserInfo("kiran");
// getUserInfo("kanwal" , 24);


// Write a function calculateArea(length: number, width?: number): number that calculates the area of a rectangle, assuming a default width of 1 if not provided.




// function calculateArea(length : number , width : number = 1) : number{
// 		return length * width
// }

// 	console.log(calculateArea(5,6));
// 	console.log(calculateArea(8));
	
						
// Create a function formatDate(date: string, format: string = 'YYYY-MM-DD'): string that takes a date string and an optional format string, and returns the formatted date.
						


// function formatDate( date : string , format : string = 'YYYY-MM-DD'):string{
// 	const today = new Date();
// 	const getfullyear = today.getFullYear()
// 	const month = (`00${today.getMonth() + 1}`).slice(-2);
// 	const day = (`00${today.getDate}`).slice(-2)

// 	const dateFormate = {
// 		YYY : getfullyear,
// 		MM : month,
// 		DD : day
// 	}
// 	return format.replace(/(YYYY|MM|DD)/g, (match) => dateFormate[match]);
// 	// return format.replace(/(YYY|MM|DD))/g, (match) => dateFormate([matct]);
// }

// console.log(formatDate("7/8/2024"))


// Define a function sendNotification(message: string, urgency: 'low' | 'high' = 'low'): void that sends a notification with a default urgency level of 'low'.


// function sendNotification(message : string , urgency : 'low' | 'heigh' = 'low'):void{
// 	let notificationmessage = `Notification : ${message}`
// 	if (urgency === 'heigh'){
// 		message = `**Urgent** ${notificationmessage}`
// 	}
// 	console.log(notificationmessage);
	
// }
// sendNotification("hello world!")
// sendNotification("kiran" ,'heigh');


// Write a function formatValue(value: number): string that formats a number as a string, and overload it to also accept a string parameter formatValue(value: string): string.


// function formatValue(value : number):string
// {
// 	return value.toFixed(2).toString()
// }
// function formatValue(value : string) : string{
// 	return value.trim()
// }

// Define a function calculateDistance(x1: number, y1: number, x2: number, y2: number): number that calculates the distance between two points, and overload it to also accept two arrays of coordinates calculateDistance(coords1: [number, number], coords2: [number, number]): number.


// function calculateDistance(x1 : number , y1: number , x2 : number , y2: number): number
// function calculateDistance()












// const greeting = (message:string) => console.log(`Hello ${message}`);

// interface definitionInterface{
//     (message:string):void;
// }

// function sayHello(callback: definitionInterface) {
//   callback('World!')
// }
// sayHello(greeting);





// function myCallback(text:string){
//     console.log("inside mycallback" + text);
    
// }


// function callingFunction(initialText : string , callback: (text : string) => void) 
// {
//      callback(initialText)
// }



// callingFunction(" my Text ", myCallback);



// function myCallBack(text: string) {
//     console.log("inside myCallback " + text);
// }

// function callingFunction(initialText: string, callback: (text: string) => void)
// {
//     callback(initialText);
// }

// callingFunction("myText", myCallBack);









// let counter = 0;

// let timer = setInterval(function() {
//     console.log('hello');

//     counter += 1;

//     if (counter >= 2) {
//         clearInterval(timer);
//     }
// }, 1000);

// console.log('javascript');



setTimeout(function() {
    console.log('I am an asynchronous message');
}); // You can omit the 0

console.log('Test 1');

for (let i = 0; i < 10000; ++i) {
    doSomeStuff();
}

console.log('Test 2');

// The 'I am an asynchronous message' will be displayed when the main thread reach here

function doSomeStuff() {
    return 1 + 1;
}