let arr =[

    [50,40],

    [60,70]

]

console.log(arr)

let arr1=[...arr] //shallow copy

console.log(arr1)
arr[0].push(99)
console.log(arr1)
console.log(arr)
//in shallow copy if wee change in one array then its affectted on others also because
// they are pointing to the same address


//and  shallow copy also created using slice function ok

let arr3= arr.slice()
console.log(arr3)
arr3[0].push(100)
console.log(arr3)
console.log(arr1)
console.log(arr)