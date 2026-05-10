let a=3;

function c(){
    var i;
    var kk;
    kk=120
    console.log(kk)
    for (i = 0; i < a; ++i)
    {
        console.log(i)
        var aa;
        aa=100
    }
    console.log(i)//when i trying to access i it will through error becuase let is support
    //for block of scope
    console.log(aa)


}
c()


