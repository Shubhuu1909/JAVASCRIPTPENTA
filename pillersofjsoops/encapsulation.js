class employee {
    name;
    dep;
    #sal;
    constructor(name,dep,sal) {
        this.name = name;
        this.dep = dep;
        this.#sal = sal;

    }

    get salary (){
            return this.#sal;
    }

    set salary (newsalary)
    {
        this.#sal=newsalary;
    }

    work()
    {
        console.log("empolyee working very hard ok ...")
    }
}

let e1 = new employee("ankit","PFD",40000)
console.log(e1.salary); //console.log(e1.#sal); // ❌ SyntaxError
console.log(e1.dep);
e1.work()
e1.salary=10000
console.log(e1.salary);