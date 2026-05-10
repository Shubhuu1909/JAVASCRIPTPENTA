function  createcounter()
{
    let counter=0;
    function fun()
    {
        counter+=1;
        console.log(counter)

    }
    return fun;
}

res=createcounter();
res()
res()
res()