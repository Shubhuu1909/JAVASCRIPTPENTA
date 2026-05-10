let userrull ="admine"

switch(userrull) // here strict ==== comparision will bo done  ok 
{

    case "admine":
        console.log("admin  for you admine rull is granted")
        break;
    case "users":
        console.log("its is user and for you user rull is granted ")
        break;
    case "editor":
        console.log("editor  for you editore rull is granted")
        break;
    default:
        console.log("invalid user please try again")
}

//so in this code what happend it mean if give user rull is admine then its print all rull with defaults
//that way we need to use the break key after one case to get proper expected output ok