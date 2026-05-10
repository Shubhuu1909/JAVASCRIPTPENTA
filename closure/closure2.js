function fun1()
{
    console.log("hiii heloo")
    let a =20
    {
        function fun2()
        {
            console.log("hiii heloo")
            console.log(a)
        }
        return fun2()


    }
}

res=fun1()
