function fun1(fun)
{
    fun(2,2)
    console.log("hello this is higher order function")
    fun(8,2)
}

function fun2(a,b)
{
    console.log(a+b)
    console.log("hiii")
    console.log("hello this is call back function")

}

fun1(fun2)

console.log(fun2.name)
console.log(fun2.length)