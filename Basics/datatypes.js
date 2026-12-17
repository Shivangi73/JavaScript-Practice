"use strict";//treat all JS code as a newer versions
//alert(3+#) we are using nodejs, not browser
let name="Shivangi"
let age=19
let islogged=true
//Primitive datatypes
//number=> 2 to power 53
//bigInt
//String=>" "
//boolean=> true/false
//null=> StandAlone value
// Undefined=> variable declared value not asssigned
//symbol=> used for react when making components to identify them for the uniqueness

//2 types of datatypes - Primitive and Non primitive
// primitive=7- String, Boolean,BigInt,Symbol,number,null, Undefined
//non primite or reference Type- Arrays,Objects,Functions


//javaScript is Dynamically Typed language

//OBJECTS
console.log(typeof age);
console.log(typeof null);//objects

//arrays
const heros=["spiderman","ironman","hulk"]
//objects
let myoBJ={
   name:"shivi",
   age:22,
}

//functions
const myfunction=function(){
console.log("hello");
}





//Conversion of datatyoes
let score=undefined // put different scores false trues string int null
console.log(typeof score);
console.log(typeof(score));
let valueInNumber=Number(score)
console.log(typeof valueInNumber);
console.log(valueInNumber);
// conversion based output "33"=>33
//"33abc"=>NaN not a number
//True=>1; False=>0

let isloggedIn= 0
let booleanisloggedIn= Boolean(isloggedIn);
console.log(booleanisloggedIn);
//1=> true ; 0=>false
//""=>false    
//"shiv"=>true

let sum=33
let stringsum=String(sum)
console.log(stringsum);
console.log(typeof stringsum);
//***********OPERATIONS*********************** */
let value=3
let negValue=-value
console.log(negValue);

console.log(2+2);
console.log(2^2);

console.log(2%2);

console.log(2-2);

console.log(2/2);

let str1="Hello"
let str2="Shivi"
let str3=str1 + str2
console.log(str1+" " +str2);
console.log(1+"2");//op = 12
console.log("1"+2);//op=12
console.log("1"+"2");//12
console.log("1"+2+2);//122
console.log(1+2+"3");//33
console.log(+true);
let num1,num2,num3
num1 = num2 = num3 = 2 + 2//code readibility not good
let gameCounter=100
gameCounter++
console.log(gameCounter);

//****************Memory Working of JavaScript**************** */
//Stack(Primitive) var declared ka copy milta ha and Heap(non premitive) we get reference of original value
let myname="Shivangi";
let hhhsxh=myname;
console.log(hhhsxh);

let userone={
   email:"guptasjjj",
   phone:28329833,
} 
let usertwo=userone
usertwo.email="sgxyshdu";
console.log(usertwo.email);












