// let a = 20;

// export default a;

export default add;
function add(num1 : number, num2 : number) : number {
    return num1 + num2
};

// export let favouritFruits :string[] = ['banana','apple','mango','orange']
// export let myName = 'kiran';


// export let obj = {
//     name : 'kiran',
//     age : 24,
// }

// expot default can be only one:-

// Normal export // multi export

// export we can import our variable with second name using as keyword


 let favouritFruits :string[] = ['banana','apple','mango','orange']
 let myName = 'kiran';


 let obj = {
    name : 'kiran',
    age : 24,
}


export{favouritFruits,myName,obj}