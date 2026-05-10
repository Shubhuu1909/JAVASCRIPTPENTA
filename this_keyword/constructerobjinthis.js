function student (name, age) {
    this.name = name,
    this.age = age

    this.study =function (){
        console.log(this.name)
    }
}
const s1 = new student("shubham ", 23)
s1.study()
console.log(s1.name)
console.log(s1.age)