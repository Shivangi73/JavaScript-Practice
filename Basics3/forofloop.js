let a=[1,6,6,8,9,0]
for (const b of a) {
    console.log(b);
    
}

let name="Shivangi Gupta"
for (const identity of name) {
    console.log(`My name is ${identity}`);
    
}

//Maps=only unique values
const map=new Map()
map.set('IN','INDIA')
console.log(map);
for (const [key,value] of map) {

    console.log(key , value);
    }

    //for objects for of loop doesnot works we use for in loop

    const myobject={
        js:"javascript",
        c:"c language"
    }
    for (const key in myobject) {
        console.log(key);
        
    }

    //for each loop
const studentname=["gffg","vgg","tftf"]
//higher order fun
studentname.forEach( function (item) {
    console.log(item);
    
})

//other variation as arrow fun
studentname.forEach((val)=>{
    console.log(val);
    
})
studentname.forEach((val,index,arr)=>{
    console.log(val,index,arr);
    
})
