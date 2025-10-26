// ============== Topic: step03c_import_inquirer_ECMAScript_module =================
import inquirer from "inquirer";
import chalk from 'chalk';
// let user = await inquirer.prompt([
//     {
//         name: 'name',
//         type: 'input',
//         message: chalk.green('\n Enter your name'),
//     },

//     {
//     name: 'age',
//     type: 'number',
//     message: chalk.green('\nEnter your age'),
// },
// ])

// console.log(chalk.magenta(`\nIn Sha Allah  ${user.name} in ${ 60 -user.age} years you will be 60 years old`));


let answer = await inquirer.prompt([
    {
        type : 'input',
        name : 'name',
        message : chalk.green.bold('\n Enter your name:'),
    },
    {
        type : 'number',
        name : 'age',
        message : chalk.green.bold('\n Enter your age:'),
    }
])
console.log(chalk.red.bold.italic.underline(` \n Hello my name is ${answer.name} and my age is ${answer.age} `));
