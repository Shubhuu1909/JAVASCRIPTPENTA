let ages = [32,15,19,12]
console.log(ages)
function check(x)
 {
         if (x>18){
             return true
         }


 }
 let res=ages.filter(check)


console.log(res)


/*let res =ages.filter((x)=>
{
    if (x>18){
        return true
    }


})*/
