const name="Shivangi";
const repoCount=10;
console.log(name+repoCount+" Value");//old method to concate the strings
// new method is placeholder use ${variable name}
console.log(`Hello My name is ${name} and my repoCount is ${repoCount}`);
//other way to define string
const gamename=new String("polo_hgdg_gwgy")
console.log(gamename[2]);
console.log(gamename.length);
console.log(gamename.charAt(2));
console.log(gamename.indexOf('o'));

const newstring=gamename.substring(0,3);
console.log(newstring);

const anotherstring=gamename.slice(0,1);
console.log(anotherstring);

const newman ="  shivi  "
console.log(newman);
console.log(newman.trim());

const url="https://hdhdhjd"
console.log(url.replace('hd','L'));
console.log(url.includes('sundar'));

console.log(gamename.split('_'));//use separater in brackets









