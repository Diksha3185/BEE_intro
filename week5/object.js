// let person={
//     name:"aman",
//     age:28,
//     address:"shimla"
// }
// console.log(person)
// console.log(person.address) //accessing values by dot method
// console.log(person['age']) //accessing values by square brackets


// //by using object constructor
// let subject=new Object() //empty object: {}
// subject.sub_name="BEE"
// subject.credits=4
// subject.duration="6 months"
// console.log(subject)

// delete subject['duration']
// console.log(subject)

// //checking existing properties
// let obj={model:"tesla"}
// console.log("color" in obj) //false
// console.log(obj.hasOwnProperty("model")) //true

// //iterating through object
// let obj1={name:"sourav",age:23}
// for(let key in obj1){
//     console.log(key+": "+obj1[key])
// }

// console.log(Object.keys(obj1))
// console.log(Object.values(obj1))
// console.log(Object.keys(obj1).length)

// let student = {
//     name: "Rahul",
//     age: 21,
//     address: {
//         city: "Delhi",
//         state: "Delhi",
//         pincode: 110001
//     }
// };
// console.log(student.address.pincode)

// // Object Destructuring 

// let student = {
//     name: "Rahul",
//     age: 21,
//     city: "Delhi"
// };
// let {name, age, city} = student
// console.log(name)
// console.log(age)

//nested objects
let student={
    name:"raman",
    age:20,
    city:"Delhi",
    id:{
        aadhar:"3690 4606 9901",
        pan:"JPLXXXXXX901"
    }
}
let {name:Username,age,city,id:{aadhar,pan}}=student
console.log(name)
console.log(age)
console.log(Username)
console.log(pan)