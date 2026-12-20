//this keyword =current context key bare me btata hain
const user={
    usrename:"Satyam",
    price:890,
    welcomeMessage:function(){
        console.log(`${this.usrename},Welcome to the website`);
        console.log(this);
        
    }
    } 
       user.welcomeMessage()
       user.usrename="sam"//Value Change
       user.welcomeMessage()
console.log(this);

//
function chai(){
    let usrename="shhis"
    console.log(this);
    console.log(this.usrename);//ye undefined hoga object ke andar function ke ander aise this no used
    }
chai()

//how can we deckare function as arrow fun
//Arrow function
const chips=()=>{
    let user="hshs"
    console.log(this);
    
}
chips()

///****************************** */
const add2=(num1,num2)=>{
    return num1+num2 //return keyword in expliict
}
console.log(add2(2,3));


//***implicit return method for arrow********** */
const sub=(n1,n2)=>(n1-n2)//no return keyword in implicit
console.log(sub(5,4));

//********to return object */
//wrap in the parenthesis
const mul=(o1,o2)=>({username:"hsha"})
console.log(mul(1,2));
