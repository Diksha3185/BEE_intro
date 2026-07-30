// // falsy: null, undefined, "", 0, false, NaN

// let a="5"+6
// console.log(a)
// console.log(typeof(a))

// let b=8-"2"
// console.log(b)

// let c="4"*7
// console.log(c)

// let number=17
// let s=String(number)
// console.log(typeof(s))

// let z=true
// let ans=Boolean(z)
// console.log(typeof(z))

// //logical operators
// let a2=false
// let b2=0
// let c2=null
// let z2=a2||"vivek"||"rishi" //if all values are falsy then || will return **last falsy** value or **first truthy** value
// console.log(z2)

//for &&: if all true then return **last truthy** else **first falsy**

// let a="prachi"
// let b="vivek"
// let c="rishi"
// let z= a && b && c
// console.log(z) // use case: isAutheticated && isAdmin && showUI



// Nullish Coalescing Operator (??) is used to return the right-hand operand when the left-hand operand is null or undefined. Otherwise, it returns the left-hand operand.

let user = null;
console.log(user ?? "Guest") // Output: Guest
let user2=null
console.log(user2 ?? "user is not available")


let obj={
    "name":"diksha",
    "age":19,
    "address":"rohtak"
}
for(let key in obj){
    console.log(key)
    console.log(obj[key])
}
// console.log(key) //undefined


const subjects=["js","html","css"]
for(let subject of subjects){
    console.log(subject)
}