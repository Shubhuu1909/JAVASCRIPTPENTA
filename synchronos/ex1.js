function fun1()
{
    console.log("fetching data.....")
}
let  a=setInterval(fun1,2000)
//clearInterval(a)


setTimeout(()=>clearInterval(a),2000)