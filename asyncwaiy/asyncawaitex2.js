function fun1 (){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("task is pending ")
            resolve()
            reject("task is faileed ...../")
        resolve()
        },2000)
    })
}

async function fun2 (){
    try{
        await fun1()
        console.log("task is done.. it mean promise is done ...><?< ")
    }
    catch(error)
    {
        console.log(error)
    }
}
fun2()