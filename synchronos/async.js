function fun1(){
    console.log("this is fun1")

}
function fun2(){
    console.log("this is fun2 execution in underproccs")
    let start = Date.now()
    console.log(start)
    let delay = 5000
    let end = start + delay
    while(Date.now() <= end)
    {


    }
    console.log("fun2 excution  is done ")

}
function fun3(){
    console.log("hello this is fun3")
}
fun1()
setTimeout(fun2,2000)
//n2()//settimeout
fun3()