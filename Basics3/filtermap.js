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

//using filter in a real data
const books=[
    {title:'Book One', genre:'Fiction',published:1981},
    {title:'harry potter',genre:'love',published:5789},
    {title:'spiderman',genre:'adventure',published:7089},
    {title:'superman',genre:'heroes',published:2000}
];
let userbooks=books.filter( (bk)=>bk.genre==='love')
userbooks=books.filter( (bk)=>{
    return bk.published>=2000 && bk.genre==='love'})
console.log(userbooks);
