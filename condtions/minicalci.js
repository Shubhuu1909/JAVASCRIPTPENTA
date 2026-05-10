const scan = require("prompt-sync")();
let  num1 = Number(scan("enter num1 :"))
let num2 = Number(scan("enter num2 :"))
let operator = scan("enter operator:")

switch(operator)
{
    case "+" :
    console.log(num1+num2);
    break;

    case "-" :
    console.log(num1-num2);
    break;
     default:
         console.log("invalid user please try again")

}
console.log(`${num1}  "this are numer " ${num2}`);