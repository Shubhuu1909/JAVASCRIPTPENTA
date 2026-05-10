const prm  = new Promise(function fun1(resolve, reject)
    {
        console.log("egg is boiling in water wwait  .....")
        setTimeout(()=>{
            console.log("eag is boiled .....")
            resolve()
        },3000)

    }
)
prm.then( ()=>{
    console.log("promise is successfully!  .....")
})
    .catch(()=>{
    console.log("promise is failed")
})
setTimeout(()=>{
    console.log(" successfully!  .....")
},4000)