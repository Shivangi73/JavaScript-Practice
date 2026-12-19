//construcor se singleton object bnega
Object.create//singleton
//literal ke trh declare krne pr object sigleton ni hoga
//symbol declaration
const mysymbol=Symbol("key1")
//object literals=
const user={
    name:"shivangi",
    age:18,
    [mysymbol]: "satyam",
    location:"bhbh&dd@gh",
    lastLogin:["mon","tues"]
}
//to access obj
console.log(user.age);
console.log(user["name"]);
console.log(user[mysymbol]);
//to change the object
user.name="sattu"

//to freeze object that cant be changed
//Object.freeze(user)
user.name="djnjnd"
console.log(user);


//to add greetings in js user use functions

user.greeting=function(){
    console.log("hello shivangi gupta");
    
}

console.log(user.greeting());
