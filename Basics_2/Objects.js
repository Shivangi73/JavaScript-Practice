//construcor se singleton object bnega
const nma=new Object()
Object.create//singleton

const hjsh={}//non singleton object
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


const students={}
students.id="12345"
students.name="sam"
students.pass=false
console.log(students);


const customer={
    email:"dhsdyg",
    fullname:{
        usersname:{
            //object ke andr object bana sakete hain
            firstn:"satyam",
            lastname:"singh"
}
    }
}
console.log(customer);

//to combine objects
const obj1={1: "b",2:"a"}
const obj2={2:"g",4:"j"}
const boj3=Object.assign({},obj1,obj2)//to copy from diffr target and source
//other method for combile
const obj3={...obj1,...obj2}
console.log(boj3);

//array in the form of objects
const b=[{
    id:1,
    email:"hsh@"
},
{
    id:2,
    email:"didj"
},{
    id:6,
    email:"bbdbj"
}
]
b[1].email
console.log();
//methods
console.log(Object.keys(b));
console.log(Object.values(b));

//DESTRUCTURING
const course = {
    name:"js",
    price: "99"
}
course.price
//other method to extract value
const {price}=course
console.log(price);


//for website in react it has props 
//const navbar=((company))=>{

//}
//navbar(company="shivangi")

