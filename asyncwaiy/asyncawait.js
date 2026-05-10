function fun1(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("heloo tsk is pending.....")
        resolve();
        },3000)
    });
}

async function fun2(){

    await fun1()
    console.log("heloo tsk is done it mean promise is done okkk .....")
}

fun2()