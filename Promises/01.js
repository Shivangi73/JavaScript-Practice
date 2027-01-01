//fetch is very important
const promise01=new Promise(function(resolve,reject){
//do an async task
//DB calls or cryptogarphy tasks or ntwerk calls
setTimeout(function(){
    console.log('Async task is complete');
    resolve()
},1000)
})//creating promise 
//libraries Q and Bluebird


//consuming promise
promise01.then(function(){
    console.log("Promise consumed");
    
})
//nother method for promises
new Promise(function(resolve,reject){
    setTimeout(function(){
        console.log("Async task 2");
        resolve()
        
    },1000)

}).then(function(){
    console.log("Async 2 resolved");
    
})

//making other promise
const promisethree=new Promise(function(resolve,reject){
    //resolve directly connected hai then se
    setTimeout(function(){
resolve({username:"Shivi",email:"guptashivangi0315@gmail.com"})
    },1000)
})
promisethree.then(function(user){
  console.log(user);
  
})
const promiseFour=new Promise(function(resolve,reject){
setTimeout(function(){
let error=false
if (!error) {
    resolve({username:"shivi",password:"123"})
    
}else{
    reject('ERROR:Something went wrong')
}
},2000)
})
//promiseFour.then().catch()
//then se values lelunga agr erroer ayga to catch se value
promiseFour
.then((user)=>{
    console.log(user);
    return user.username
    
})
.then((username)=>{//chaining upr wale then s value return hokr ayga 
console.log(username);

})
.catch(function(error){//catch for errors
    console.log(error);
    
}).finally(()=>console.log("The promise is either resolved or rejected")
)//finally x amount of time ke bad btao kam hogya


const promise5=new Promise(function(resolve,reject){
setTimeout(function(){
let error=false
if (!error) {
    resolve({username:"shivi",password:"123"})
    
}else{
    reject('ERROR it went wrong')
}

},1000)
})
//promise5.then()//we can also use asyncwait in place of then 
//async//thode der wait krega kam k hone ka fir result dega error or anything
async function consumepromise5(){
   try{
     const response=await promise5
    console.log(response);
   }catch(error){
    console.log(error);
    
   }
}
consumepromise5()//async wait directlt errors ko handle nhi krta to ise try catch me handle kro

async function getAllUsers(){
    try{
        const response=await fetch('https://jsonplaceholder.typicode.com/users')
const data=await response.json()
console.log(data);
    }catch(error){
        console.log("E:",error);
        
    }
}
getAllUsers()
//using fetch and then for this 
fetch('https://jsonplaceholder.typicode.com/users')
.then((response)=>{
    return response.json()
})
.then((data)=>{
    console.log(data);
    
})
.catch((error)=>console.log(error))
