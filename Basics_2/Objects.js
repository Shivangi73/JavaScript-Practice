const { use } = require("react");

//construcor se singleton object bnega
Object.create//singleton
//literal ke trh declare krne pr object sigleton ni hoga
//object literals=
const user={
    name:"shivangi",
    age:18,
    location:"bhbh&dd@gh",
    lastLogin:["mon","tues"]
}
//to access obj
console.log(user.age);
console.log(user["name"]);


