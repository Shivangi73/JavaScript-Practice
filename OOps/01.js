//# JS and Classes
//#oo[s
//-collection of properties and methods
//##Object
//-toLowercase

//##why use Oop
//##parts of Oop
//-object literal
//-constructor function-prototypes
//-classes
//-Instances(new,this)

//4 pillars=Abstraction, Encapsulation, Inheritance, Polymorphism

const user={
    username:'shivangi',
    loginCount:7,
    signedIn:true,
    getUserDetails: function(){
      // console.log("got user details from the db")
        console.log(`username: ${this.username}`);
        
        
    }
}
console.log(user.username);
console.log(user.getUserDetails());
//constructor function =new
//const promiseOne=new Promise()
//const date=new Date()

//constructor
function User(username,loginCount,issignedIn){
  this.username=username
  this.loginCount=loginCount
  this.issignedIn=issignedIn
  
  return this//iske bina bhi return hoga
  //write verbose code
}
const userOne=new User("shivi",12,true)
const user2=new User("chai",11,false)//it will override the userone

console.log(userOne);
console.log(user2);
//new keyword use krne k bad=sbse phle empty object create hota h jisko instance bolte h =new obj cretae hota h fir
//fir constructor fun cll hota h new keyword k wjhse yeh jitne argumnts h pack krk deta h
//now this keyword m sare arguments inject hojte h 
//fir sare fun m milte h



