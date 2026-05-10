let score = [85,72,90,67]
console.log(score)

function check(x){
    if (89<x){
        return true;
    }
}





let res =score.some(check)//imp
console.log(res)
let res1 =score.every(check)//imp
console.log(res1)

let res3 =score.find(check)
console.log(res3) // max val max only one output ok

let res4 =score.findIndex(check)
console.log(res4)//85 val index ok

let res5 =score.sort()
console.log(res5)