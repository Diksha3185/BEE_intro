//function : block of code which need to be repeated multiple times

//greet() --> hoisting
function greet(){
    console.log("good morning")
}
greet()

function calcprod(a,b){
    console.log(a*b)
}
calcprod(7,8)

function calcsub(a,b){
    return a-b
}
//fetchapi function --------> return data

//function expressions: 
// console.log(x(2))
let x=function(a){
    return a**2
}
console.log(x(4))


// default parameter
let nationality=function(country){
    return `this person is ${country},,, Pakdooooooo`
}
let res=nationality("pakistani")
console.log(res)


//arrow function
let cubefn=(b)=>b**3;// no need of writing return here
console.log(cubefn(5))


//multiline function
let multiline=(a,b)=>{
    let c=90;
    let res=(a+b)-90
    return res
}
console.log(multiline(50,30)) 