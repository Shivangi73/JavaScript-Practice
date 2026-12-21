//immediately invoked function expressions
//application start hote hi database ka connection chle
//named iife
(function chai(){
    console.log(`db connected`);
    
})();//this is execution parentheses//use semicolon to end execution here
//global scope ke pollution s problm hoti h jo usme variables h polution ko htane kliy iife use


//use arrow fun
( (name)=>{
    console.log(`hjhj  ${name}`);
    
})(`poppo`)