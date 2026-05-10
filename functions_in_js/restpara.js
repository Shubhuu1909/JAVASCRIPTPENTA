let sum = 0
function add(...nums)
{
    for(a of nums)
    {

        sum = sum+a
        console.log(sum) // diff okk it means single value will print because of log ok stmt
    }

}
res=add(1,2,3,40)
console.log(res)// all calculation