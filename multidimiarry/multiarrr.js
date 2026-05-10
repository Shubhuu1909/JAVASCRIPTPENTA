let arr =[
    [
        [50,60],
        [70,80]

    ],
    [

        [50,40],
        [30,50]
    ]

]

console.log(arr)

for (let i = 0; i <arr.length; i++)
{
    for (let j = 0; j < arr[i].length; j++)
    {
        for (let k = 0; k < arr[i][j].length; k++)
        {
            console.log(arr[i][j][k]);
        }
    }
}