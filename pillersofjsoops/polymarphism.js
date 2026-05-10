class Animal {
    sound() {
        console.log("Animal makes sound");
    }
}

class Dog extends Animal {
    sound() {
        console.log("Dog barks");
    }
}

class Cat extends Animal {
    sound() {
        console.log("Cat meows");
    }
}

let a1 = new Animal();
let d1 = new Dog();
let c1 = new Cat();

a1.sound(); // Animal makes sound
d1.sound(); // Dog barks
c1.sound(); // Cat meows