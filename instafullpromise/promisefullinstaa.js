function login(username,password)
{

    console.log("log in attemped")
      return  new  Promise((resolve, reject)=>{
        setTimeout(()=>{
            if (username == "shubhu1909" && password == "s1234")
            {
                console.log("log in sucess",username);
                resolve({
                    userid: 100,
                    username: "username",
                    tokenn: "nsta201"
                });
            }
            else
            {
                reject(" invalid user name ,..log in failed...")
            }

        },2000)
    })
}

function profilefetch(userid)
{
    console.log("fetching profile  details ...", userid)
     return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            if (userid)
            {
                console.log("profilefetch succfully")
                resolve({
                    bio:"king is not king",
                    profile_dp :"",
                    followers : 10000,
                    following:200


                }
               )

            }
            else
            {
                reject("sorry its not correct")

            }},2000)

    })
}
function fun3(bio){
    console.log(bio)

}


/*console.log("instagram app loading....")
login("shubhu1909", "s1234")
    .then(profilefetch)
    .then(fun3)
    .then(( ) => {console.log("promise is done ...")})


    .catch(( reject ) => {console.log(reject)})*/


async function run()
{

    try
    {



        const user = await login("shubhu1909", "s1234")

        const a = await profilefetch(user)
        await profilefetch(user.userid)
        await fun3(a.bio)


        console.log("promise done  succfully")
    }

    catch (error)
    {
        console.error(error)
    }

}
run()


