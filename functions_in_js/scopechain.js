city ="dubai"
function fun ()
{   //functional scope
    let temp =18
    if (temp<=20)
    {
        let age =20
        console.log(`${city} eed sweter ${temp}`)
        console.log(temp)

        //this is block scope
    }
    //.log(temp)
    //console.log(age)

}

//console.log(temp)
function fun1()
{
    console.log("hiii heloo")
    console.log(temp)
    //this is functional scope
}
fun()
fun1()
