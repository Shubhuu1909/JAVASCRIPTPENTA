class a {
    work(){
        console.log("work a ");

    }

}

class b extends a {
    work(){
        super.work();
        console.log("work b  ");
        super.work();
    }
}
let b1 = new b()
console.log(b1)
b1.work();