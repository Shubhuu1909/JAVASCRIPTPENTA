let arr =[

    [50,40],

    [60,70]

]

console.log(arr)

let arr1=structuredClone(arr)

arr[0].push(99)
arr1[1].push(200)
console.log(arr)
console.log(arr1)
