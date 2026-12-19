//array is resizable
//can contain any datatypes
//zero based indexing
const myAI=[1,3,4,"hdhus","dsgc"]
const myarray=new Array(1,2,3,4)
console.log(myAI);
console.log(myarray);

//array  methods
myarray.push(2)
console.log(myarray);

myarray.pop(3)
console.log(myarray);


myarray.unshift(8)
console.log(myarray);

myarray.shift()

console.log(myarray);

console.log(myarray.includes(7));
console.log(myarray.indexOf(0));

const newarray=myarray.join()
console.log(newarray);
console.log(typeof newarray);

//slice and splice
console.log("A ",myarray);

const new1=myarray.slice(1,3)

console.log(new1);
console.log("B ",myarray);

const new2=myarray.splice(1,3)
console.log(new2);









