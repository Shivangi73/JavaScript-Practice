function sayMyname(){
    console.log("S");
    console.log("H");
    console.log("I");
    console.log("V");
    console.log("A");
    console.log("N");
    console.log("G");
    console.log("I");
    
    
}
sayMyname()

function addNo(num1,num2){//parameters pass in function
console.log(num1+num2);
}
addNo(5,7)//arguments while calling

//other way of output
function subnum(num3,num5){
    let result=num3-num5
    return result
}
 const result=subnum(7,2)
console.log(result);
//return ke bad kuch b print nhin hoga



function loginUserMesg(username="sam"){//provide miinimum name so if user dont enter any name it takes default name
    if(username===undefined){//(!username)
        console.log("plz enter ur name");
        }
    return `${username} Just Logged In`
}
console.log(loginUserMesg("Shivangi"));//jab koi name pass ni kroge to undefined ayga op me use if else to avoid this

//when multiple orders come we use rest or spread operator (...) representaion
function calculatecartprice(...num1){//rest operator
    return num1
}
console.log(calculatecartprice(200,300,455));//any number of paramenter can be passed here


//object passing in function

const user={
    name:"sbhb",
    age:8
}
function handleobject(anyobject){
    console.log(`name is ${anyobject.name} and age is ${anyobject.age}`);
    //use typescript
}
handleobject(user)

//for arrays
const mynewarray=[2,3,4,5,6]
function returnsecondvalue(getArray){
return getArray[4]
}
console.log(returnsecondvalue(mynewarray));

