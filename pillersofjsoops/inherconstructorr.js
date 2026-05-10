class a {
    constructor(name) {
        this.name = name.toUpperCase();
        console.log(this.name.toUpperCase());
    }
}
class B  extends a {
    constructor(name) {
        super(name);
        this.name = name;
    }
}
let b1 = new B("jony");
console.log(b1.name)
