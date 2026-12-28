const clock=document.getElementById('clock')

//koi bhi method do and then hr time set k bad chalega
setInterval(function(){
let date=new Date()
//console.log(date.toLocaleTimeString());
clock.innerHTML=date.toLocaleTimeString();
},1000)


