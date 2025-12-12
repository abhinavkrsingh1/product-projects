
function getAverage(num1,num2){
    let average=(num1 +num2)/2
    console.log(average)
}
getAverage(4,4)

let fruits= ["banana","apple" ,"orange"]
fruits.push("grape")
console.log(fruits)
// fruits.forEach((item)=>{
//     console.log(item)
// })
// for(let item in fruits){
//     console.log(fruits[item])
// }
// for(let item of fruits){
//     console.log(fruits)
// }
console.log(fruits.length);
console.log(fruits.shift("banana"));
console.log(fruits.unshift("kiwi"));
console.log(fruits)
fruits.map((item)=>{
    console.log(item)
})
fruits.filter((item)=>{
    console.log(item)
})
fruits.slice(1,3)
console.log(fruits)