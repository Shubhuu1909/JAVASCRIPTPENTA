let numbers = [1,4,9,16]
let total;
function callb (total,x){
    total=total+x
    return total;

}

//arrow also we can use => total+x,0



let res =numbers.reduce(callb)
console.log(res)