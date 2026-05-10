let c1;
let c2;
c1={
    name:"bmww",
    cost:85,
    color:"gray"
}
console.log(c1);
console.log(c1.name);

c2=c1;
console.log(c2)
console.log(c2.color)
console.log(typeof c2);


//modification
c2.name= "tarzan";
console.log(c1.name)
console.log(c2.name)
console.log(c1)