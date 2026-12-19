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

//part 2
const marvelHeros=["Thor","IronMan","HULK"]
const dc=["Flash","Batman","flash"]

//marvelHeros.push(dc)
//console.log(marvelHeros);

const allhero=marvelHeros.concat(dc)
console.log(allhero);

//spread method
const newhero=[...marvelHeros,...dc]
console.log(newhero);

const mcu=[1,2,3,[4,5,6],7,[8,0,[4]]]
const realmcu=mcu.flat(Infinity)
console.log(realmcu);

console.log(Array.isArray("fggghyghju"))
console.log(Array.from("gvhhn"));
//for interviews
console.log(Array.from({name: "ghjuhh"}));//returns empty array


let scores=100
let scores2=200
let scores3=667
console.log(Array.of(scores,scores2,scores3));//array bna dega











