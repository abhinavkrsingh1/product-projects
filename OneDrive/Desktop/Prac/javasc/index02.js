// let num = new Array(34,25,28,38,45)
let num = [34,29,20,59]
// slice 
// console.log(num.slice(1,3))
// splice

num.splice(2,1)
console.log(num)
let result =num.find(num=>num>30)
console.log(result)

let users = [
    {name: "Abhinav", age: 25},
    {name: "Akash", age: 22},
    {name: "Santosh pagal", age: 30}
];

// let user = users.find(person => person.age > 25);
for(let person of users){
    console.log(`Name: ${person.name},Age : ${person.age}`);
}

// console.log(user);