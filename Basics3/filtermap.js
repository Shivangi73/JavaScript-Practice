const num=[2,4,7,8,0]
const newnum=num.filter((no)=>no<7)//condition
console.log(newnum);

//other way
const NOnew=[]
num.forEach( (n)=>{
    if(n>4){
        NOnew.push(n)
    }
})
console.log(NOnew);

