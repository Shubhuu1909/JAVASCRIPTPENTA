//global scope
//let a;
/*a=100;
function b(){
    console.log(a)
}
b()*/

//block of scope

let a=3;
function c(){
    for (let i = 0; i < a; ++i)
    {

    }
    console.log(i)//when i trying to access i it will through error becuase let is support
    //for block of scope

}
c()
