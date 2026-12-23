const email="huh"
if(email){
    console.log("you are eligible");
    
}else{
    console.log("not eligible");
    
}
//Falsy Values
//false,0,-0, BigInt 0n,null,undefined,NaN,""


//truthy values
//[],"0",'false', " ",{},function(){}
const emptyobj={}
if(Object.keys(emptyobj).length===0){
    console.log("ghhj");
    
}

//Nullish Coalescing Operator (??):null , undefined
let val1;
//val1=5??10
//val1=null??2
val1=undefined??7
console.log(val1);

//ternary operator
//condition?true:false
const milk=90
milk>=80?console.log("hgh"):console.log("gfrdrdesxc");

