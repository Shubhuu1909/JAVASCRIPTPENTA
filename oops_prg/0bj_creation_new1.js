let car;
car={
    name:"toyta",
    color:"green" ,
    cost: 1000,

    start:function()
    {
        console.log("car is started....");

    },
    stop:function()
    {
        console.log("car is stopped....");
    }

}

console.log(car)
car.start();
console.log(car.start());