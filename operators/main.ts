// ================= Topic : Operators ===================

// 01. Logical
// 02. Comparision
// 03. Unary
// 04. Airthmetic
// 05. Ternery



// 01. Airthmetic
// console.log("Addition: ",5 + 5);
// console.log("Subtraction : ", 10 - 5);
// console.log("Multiplcation: " ,5 * 4);
// console.log("Division " , 8 / 4);
// console.log("Remainder " , 5 % 2);

// let a = 0;
// console.log(a++); // post increment
// console.log(++a); // pre increment
// console.log(a);


// 02. Comparision





// 03. Logical
 // and(&) operator



//  // 04. Ternery
//  false || true && false || true ? console.log("ok") : console.log("not ok");
 
 
// Eid wishing Project

// for (let count = 0; count <= 10; count++) {
//     if (count % 2 === 0) {
//         console.log(`${count} "Eid Mubarak"`);
        
//     }else{
//         console.log(`${count} "Khair Mubarak"`);
        
//     }
    
// }


// for (let count = 0; count <= 10; count++) {
//      count % 2 === 0 ? console.log(`${count} "EID MUBARAK! "`) : console.log(`${count} "KHAIR MUBARAK"`);
       
// }






// greeting with time project


// 1 
// 2
//  3
//4
///5
// 6
// 7
// 8
// 9
// 10
// 11
// 12 AM



// 13 = 1 PM
// 14 = 2
// 15 = 3
// 16 = 4
// 17 = 5
// 18 = 6
// 19 = 7
// 20 = 8
// 21 = 9
// 22 = 10
// 23 = 11
// 24 = 12 PM



// let time : number = 13;

// if (time >= 22 && time <= 4) {
//     console.log("GOOD NIGHT");
    
// }else if(time >=5 && time <= 11){
//     console.log("GOOD MORNING");
    
// }else if(time >= 12 && time <= 17){
//     console.log("GOOD AFTERNOON");
    
// }else if(time >= 18  && time <= 21){
//     console.log("GOOD EVENING");
    
// }else {
//     console.log("Assalam-o-alaikum");
    
// }



import inquirer from "inquirer";



// // let time : number = 13;
// while (true) {
//     let time = await inquirer.prompt(
//         {
//             name : "timing",
//             type : "number",
//             message : "Enter your current time to recive greetings:",
    
//         }
//     );
    
// const {timing} = time
    
// if (timing >= 22 || timing <= 4) {
//     console.log("GOOD NIGHT");
    
// }else if(timing >=5 && timing <= 11){
//     console.log("GOOD MORNING");
    
// }else if(timing >= 12 && timing <= 17){
//     console.log("GOOD AFTERNOON");
    
// }else if(timing >= 18  && timing <= 21){
//     console.log("GOOD EVENING");
    
// }else {
//     console.log("Invalid time formate");
    
// }
// let {confirm} = await inquirer.prompt(
//     {
//         name : "confirm",
//         type : "confirm",
//         message : "Do you want to enter more time?"
//     }
// )
// if (!confirm) {
    
// console.log(`\nTIME IS PRECIOUS!`);

// console.log('\n THANKS FOR USING THIS APPLICATION');
//     break;
    
// }
// }


// ====================== Project 03 ========================

// temerature convertor
// celsius to fahrenheit
// fahrenheit to celsius


while (true) {
    

    let {choice} = await inquirer.prompt({
        name : "choice",
        type : "list",
        message : "Enter your prefered temerature conversion",
        choices : ["Celsius to Fahrenheit" , "Fahrenheit to Celsius" ]
    });

    if (choice === "Celsius to Fahrenheit") {

        let {celsius} = await inquirer.prompt({
            name : "celsius",
            type : "number",
            message : "Enter your temerature in celsius:"
        });

        function CelsiustoFahrenheit(Celsius : number) {
        // formula :- C = (F - 32) * 5/9
              
        let fahrenheit = Celsius * 9/5 + 32
        return fahrenheit.toFixed(2)

        }
        console.log(CelsiustoFahrenheit(celsius));
        

    }else{


        
        let {fahrenheit} = await inquirer.prompt({
            name : "fahrenheit",
            type : "number",
            message :"Enter your temerature in fahrenheit:"
        });


        function FahrenheittoCelsius(Fahrenheit : number) {
            // formula :- C = (F - 32) * 5/9
                  
            let celsius = (Fahrenheit - 32) * 5/9
            return celsius.toFixed(2)
    
            }
            console.log(FahrenheittoCelsius(fahrenheit));
            

    }


    let {confirm} = await inquirer.prompt(
            {
                name : "confirm",
                type : "confirm",
                message : "Do you want to convert more>?"
            }
        )
        if (!confirm) {
        
        console.log('\n THANKS FOR USING OUR TEMPERATUR CONVERTER!');
            break;
            
        }


}








