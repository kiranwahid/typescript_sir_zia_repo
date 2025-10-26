import inquirer from "inquirer";
import chalk from "chalk";
import { resolve } from "path";
import { rejects } from "assert";
import { error, time } from "console";

// console.log(chalk.greenBright("\n Initializing NASA Hacking Protocol...."));

// setTimeout(() => {
//   console.log(
//     chalk.greenBright`Establishing secure connection to the satellite... Done.`
//   );

//   setTimeout(() => {
//     console.log(`Bypassing the mainframe security layer... Done.`);

//     setTimeout(() => {
//       console.log(`Decrypting the payload data... Done.`);

//       setTimeout(() => {
//         console.log(`Accessing the control system... Done.`);

//         setTimeout(() => {
//           console.log(`Uploading the custom algorithm... Done.`);

//           setTimeout(() => {
//             console.log(`Overriding the command module... Done.`);

//             setTimeout(() => {
//               console.log(`Initiating the countdown for data acquisition...`);

//               setTimeout(() => {
//                 console.log(
//                   `3...2...1... Hack successful! Welcome to NASA's database.`
//                 );
//               }, 1000);
//             }, 1000);
//           }, 1000);
//         }, 1000);
//       }, 1000);
//     }, 1000);
//   }, 1000);
// }, 1000);




// callback function....
// function add(num1 : number , num2 : number) {
//     return num1 + num2
// }

// function number(num : number) {
//     return num
// }



// console.log(add(6,number(6)));

// console.log('Welcome to your hacking protocol');

// let {confirm} = await inquirer.prompt(
//     {
//         name : "confirm",
//         type : "confirm",
//         message : "Do you want to proceed to the Nasa haking protocol"
//     });
//     if (!confirm) {
//         console.log(chalk.redBright("Exiting Hacking Protocol"));
        
//     }else{

    
// let dataRetreivalProcess =Math.floor( Math.random()*10) === 0 ? false : true
//         function dataRetrevial() {
//             let retreiveData = new Promise((resolve,rejects) =>{
//         if (dataRetreivalProcess) {
            
//             resolve("Successfully retreived Data");
            
//         }else{
//             rejects("assess Data")
//             dataRetrevial()
//         }
//             })
//             retreiveData.then((resolve) => resolve);
//             retreiveData.catch(error => console.log(error))
           
//         }


// let hack_NASA = async() => {

//     let delay = (time : number) => new Promise((resolve,rejectse) => setTimeout(() => {
//         if (resolve) {
//             resolve
//             console.log(resolve);
            
//         }else{
//             rejects
//             console.log(rejects);
//             console.log("try again");
            
            
            
//         }
//     })) 
//     console.log(' Initializing NASA Hacking Protocol....');
   
//    await delay(1000)
//     console.log(chalk.greenBright`Establishing secure connection to the satellite... Done.`);

//     await delay(1000)
//  console.log('Bypassing the mainframe security layer... Done.');
 
 
//  await delay(1000)
//  console.log('Decrypting the payload data... Done.');
 
//  await delay(1000)
//  console.log('Accessing the control system... Done.');
 
//  await delay(1000)
//  console.log('Uploading the custom algorithm... Done.');


//  await delay(1000)
//  console.log('Overriding the command module... Done.');
 
//  await delay(1000)
//  console.log('Initiating the countdown for data acquisition...');
 
//  await delay(1000)
//  console.log('3...2...1... Hack successful! Welcome to NASAs database.');

// }
// hack_NASA()
//     }


// async


// function greeting(name : string) {
//     console.log("Good Afternoon" , name);
    
// }

// greeting("kiran")








// let greeting = await inquirer.prompt(
//     {
//         name : "name" ,
//         type : "input",
//         message : "Enter your name for reciving greeting:"
//     }
// )


// console.log(`Goog Afternoon ${greeting.name}! I hope your are doing well...` );


// function userInfo(name : string , timing : string | number , courseName : string) {
//     return  `Name : ${name} 
// Timing:  ${timing} 
// CourseName:  ${courseName}`
// }


// let result = userInfo("kiran" , "2-5" , "GIAIC");
// console.log(result);







// function userInfo(name : string ,  courseName : string = "GIAIC") {
//  console.log(name , courseName);
 
// }


// userInfo("kiran");
// userInfo("kanwal" , "Computer")



// let wallet = (color: string, ...rest : string[]) => {
// console.log(color , rest);

// }

// wallet("Brown" , "Cash" , "NIC" , "Pic")




let wallet = (color: string, ...rest : string[]) => {
    console.log(color , ...rest);
    
    }
    
    wallet("Brown" , "Cash" , "NIC" , "Pic")




