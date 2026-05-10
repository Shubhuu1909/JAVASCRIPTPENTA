const mynew = Symbol("key1")

const myobj = {
    name:"shubham",
    age:65,
    email:"shubhu54651@gmail.com",
    isright : false,
    [mynew] : "shubham4",
    "fullname" : "shubhamjadhav",
    mynew : "kingkaran"

}
//console.log(myobj)
/*console.log(typeof myobj.emailb );
console.log(typeof age)
console.log(typeof myobj);
console.log(typeof myobj["email"]);
console.log( typeof myobj["mynew"]);
console.log(myobj["mynew"]);//

 */
console.log(Object.keys(myobj))
console.log(Object.values(myobj))

