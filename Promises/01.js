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
const promisethree=new Promise(function(){
    
})