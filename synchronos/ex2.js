let prm = new Promise(function(resolve, reject){
    console.log("execute function")
    reject("erro eroor r")
    resolve("no error")


})
prm.catch((reject)=>{
    console.log(reject)}).then(( resolve)=>{
    console.log(resolve)})