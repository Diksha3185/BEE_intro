//higher order function: that take another function as an argument

//foreach, map, filter, reduce, sort

let arr=[2,4,6,7,8,9]

for(let i=0;i<arr.length;i++){
    console.log(arr[i])
}

arr.forEach((el)=>console.log(el))

//map method: return array in result

let ages=[20,30,40,50,60]

let result=ages.map((item)=>{
    let a=15
    return item+1
})
// let result=ages.map((item)=>item+1)
console.log(result)


let products=[
    {name:"straightener",price:900,qty:2},
    {name:"dryer",price:1100,qty:3},
    {name:"dyson airwrap",price:50000,qty:2}
]

let prices=products.map((el)=>el.price)
console.log(prices)


//filter method: 
let numbers=[3,5,6,7,8,9,10,11,12]

//even numbers
let evens=numbers.filter((el)=>{
    return el%2==0
})
console.log("even: ",evens)
let num=numbers.map((el)=>el%2==0)
console.log(num)



//reduce: will return single value by doing some mathematical operation on the whole array
//accumulator= starting value
let age=[10,20,30,40]
let res=age.reduce((acc,el)=>{
    return acc+el
},0)
console.log(res)



//sort
let no=[2,1,30,4,50,1,43] //only compares ones digit
no.sort()
console.log(no)

//for double and more digits: 
no.sort((a,b)=>a-b)
console.log(no)


//node js: running environment for javascript outside of browser
