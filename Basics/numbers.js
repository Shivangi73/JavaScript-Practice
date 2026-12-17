const score=400
console.log(score);

const balance=new Number(100)
console.log(balance);//it also defines the type in output

console.log(balance.toString().length);
console.log(balance.toFixed(2));

const othernum=23.47465478
console.log(othernum.toPrecision(3));

const hund=1000000
console.log(hund.toLocaleString());
console.log(hund.toLocaleString('en-IN'));

 //***********MATHS**************************************

 console.log(Math);//Object
 console.log(Math.abs(-4));
console.log(Math.round(3.45));
console.log(Math.ceil(3.44));//top value roundoff incr
console.log(Math.floor(37.34));
console.log(Math.min(3,5,0));
//max
console.log(Math.random());//for random values it is between 0 and 1
console.log((Math.random()*10)+1);
console.log(Math.floor(Math.random()*10)+1);

const min =10
const max=20
console.log(Math.floor(Math.random()*(max-min+1))+min);







 
 






