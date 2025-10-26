// ================== Topic : Callback & Promise =========================


// let resultStatus = new Promise((resolve , rejects) => {

// function result(status : string) {
    

//     if (status === "Pass" || status === "fail") {
//         resolve(console.log("You are passed"));
        
//     }else{
// rejects(console.log("Student not found"))
//     }
// }


// })


// let resultStatus = new Promise((resolve , rejects) => {

//     function result(){

//         let roll : number = 12345
    
//         if (roll === 12345) {
//             setInterval(() => {
//                 resolve(console.log("resolve : data fount"));
//             },1000)

            
//         }else{
//     rejects(console.log("Error : data not found"))
//         }
//     }
    
//     result()
//     });
// resultStatus.then(resolve => console.log("celebrate or reject"));
// resultStatus.catch(reject => console.log("invalid roll number"))





// ====================== callback =====================

// function sum(num1 : number , num2:  number) {
//     return num1 + num2;
// }


// function externalNumber(num : number) {
//     return num
// }
// console.log(sum(6,externalNumber(12)));
try{
console.log(2 + 2);

}catch(error){
    console.error(`${error} an arror accoured`)
}