function sum (a,b)
{
    return a + b;
}

function sub (a,b)
{
    return a - b;
}

function mul (a,b)
{
    return a*b;
}

function cal(a,b,callback)
{
    return callback(a,b);
}

res=cal(10,5,mul);
console.log(res)