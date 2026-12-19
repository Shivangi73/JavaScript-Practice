//DATES
let myDate = new Date()
console.log(myDate);

console.log(myDate.toString());
console.log(myDate.toDateString());
console.log(myDate.toISOString());
console.log(typeof myDate);

let mycreateddate=new Date("01-14-3000")
console.log(mycreateddate.toLocaleDateString());

let myTimeStamp=Date.now()
console.log(myTimeStamp);
console.log(mycreateddate.getTime());//milliseconds value

console.log(Math.floor(Date.now()/1000));//for seconds

console.log(myDate.getHours);//many methods available

myDate.toLocaleDateString('default',{
    weekday:"long",
    timeZone:''
})







