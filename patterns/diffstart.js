let i;
let j;
let res;
let n = 11
res="";
for (i = 0; i<n; i++)
{
    res="";
    for (j = 0; j<n; j++)
    {
        if (i == 0 || i == n-1|| j == 0 || j == n-1 || j== Math.floor(n/2) ||  i== Math.floor(n/2)
            ||i==j || i+j==n-1 || i+j==Math.floor(n/2) ||j-i==Math.floor(n/2) || i-j==Math.floor(n/2)
            || j+i==15)
            res = res + "*";
        else
            res = res + " ";
    }

    console.log(res)
}


