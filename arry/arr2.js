let arr = [10,20,30,40,50,60,70,60]
console.log(arr)
let reomve_lastelement=arr.pop()//hence last element get removed ok...
console.log(reomve_lastelement)
console.log((arr))

//adding element at end of array ok
let add_element_at_last_of_arr=arr.push(5)
console.log(add_element_at_last_of_arr)
console.log(arr)

//adding  element of first postion of the arry okk
arr.unshift(3)
console.log(arr)

let arr_lenght =arr.length
console.log(arr_lenght)

//removing  element of first postion of the arry okk
let removed_first=arr.shift()
console.log(removed_first)//5 is output for that linr ok
console.log(arr)

//splicing

let res =arr.splice(removed_first,1)//this line was littl bit tricky okkk
//because removed_first in that variable 5 value is store and opertion will be start from at 5 index okkk
console.log(res)

console.log(arr)

let res1=arr.splice(1,3)
console.log(res1)
console.log(arr)


//for that line 5 values is added at index  1
let res2=arr.splice(1,1,50) //
console.log(res2)
console.log(arr)

let res3=arr.splice(-1,5,10,20,30,40,50)
console.log(arr)
console.log(res3)

let ind=arr.indexOf(30)
console.log(arr)
console.log(ind)

let ind2 = arr.lastIndexOf(50)
console.log(ind2)
console.log(arr)

 let is1=arr.includes(30)
console.log(is1)
