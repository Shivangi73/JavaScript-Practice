let a=300
if(true){   //everything inside if is block scope
    let a=10
    const b=7
var c=2
console.log(a);

}//this brace is a scope
console.log(a);//it will be undefined in op as becz of the scope
//console.log(b);//it is undefined
console.log(c);//it is 2 in op as it is var

//multi fumctions
function one(){
    const name="shiv"
    function two(){
        const website="google"
        console.log(name);//child parent ke variables ko access krskta hai
        
    }
    //console.log(website);//error
    two()
}
one()
//if else
    if (true) {
        const use="yes"
        if (use==="yes") {
            const website="utub"
            console.log(use+website);
            
            
        }
        
    }
// console.log(use);

//*************************************************************
console.log(toffee(2))//no error
function toffee(num){
   return num+2
}

console.log(toffee(2));


//choco(2)=throws an error for this type of fun declaration also called hoisting as declarae se pehle use ni krtskte exectute
const choco=function(num){
    return num+2
}

console.log(choco(2));
