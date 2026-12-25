//call back fun
const mynum=[1,7,9,0,5]
const newnum=mynum.map( (n)=> { return n+7})
console.log(newnum);

//chaining=using 2 3 methods tpgether
const m=mynum
        .map((no)=>no*10)
        .map((no)=>no+1)
        .map((no)=>no-1)
        console.log(m);
        
