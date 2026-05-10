class Parent {
    constructor() {
        console.log("Parent constructor");
    }

    work() {
        console.log("Working...");
    }
}

class Child extends Parent {
}

let c1 = new Child();
c1.work(); // inherited