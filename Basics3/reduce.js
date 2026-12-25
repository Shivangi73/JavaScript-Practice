const num=[5,8,2]
const newnum=num.reduce(function(accumulator,currval){
    console.log(`acc:${accumulator} and curr:${currval}`);
    return accumulator+currval
},1)//jo value dege acuum me ayga wo
console.log(newnum);


//as arrow function
const final=num.reduce( (acc,curr)=>acc+curr,0)
console.log(final);

const shopping =[
    {item:"tshirt",
        price:299
    },
    
    {item:"top",
        price:599
    },
    {item:"jeans",
        price:699
    },

]
const addall=shopping.reduce((acc,item)=>acc+item.price,0)
console.log(addall);
