let s1 ="java"
let s2 ="java"
let s3 =new String("java")
let s4 =String("java")
console.log(s1===s3) // false because new referrs to he object

console.log(s1===s4) // true

console.log(typeof s3) //object
console.log(typeof s4) //string
