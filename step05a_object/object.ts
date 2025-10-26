// =================== object =================



type User = {
    name : string,
    age : number,
    isMarried : boolean,
    hobbies : string[],
    [key : string] : any
}

let user1 : User = {
    name : 'kiran',
    age : 24.7,
    isMarried : false,
    hobbies : ['coding','reading','cocking'],
    skill : ['driving','cricket'],
    
}
// user1.skill = ['driving','cricket']
// console.log(user1);


// console.log(user1.hobbies);
// console.log(Math.floor(user1.age)*2)

// user1.hobbies.forEach(hobby => console.log(hobby))


let user2  : User = {
    name : 'kanwal',
    age : 25,
    isMarried : true,
    hobbies : ['cocking','steaching']
}

let user3 = {
    name : 'muskan',
    age : 23,
    isMarried : false,
    hobbies : ['backing','reading','cocking']
}

let user4 = {
    name : 'muskan',
    age : 27,
    isMarried : true,
    hobbies : ['clothing','cocking']
}

